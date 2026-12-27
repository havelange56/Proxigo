import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";

function reply(message: string, status = 200) {
  return new Response(message, { status });
}

const cents = (value: number | string) =>
  Math.round(Number(value) * 100);

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return reply("Method not allowed", 405);
  }

  try {
    const rawKey = Deno.env.get("STRIPE_SECRET_KEY");
    const key = rawKey?.trim();
    const secret = Deno.env.get(
      "STRIPE_SERVICE_WEBHOOK_SECRET"
    );

    if (
      !key?.startsWith("sk_test_") ||
      !secret?.startsWith("whsec_")
    ) {
      console.error("TASKIVOO_TEST_CONFIG", JSON.stringify({
        stripe_key_present: Boolean(key),
        stripe_key_whitespace_removed: rawKey !== key,
        stripe_key_is_publishable: Boolean(key?.startsWith("pk_")),
        stripe_key_is_live: Boolean(key?.startsWith("sk_live_")),
        stripe_key_is_restricted: Boolean(key?.startsWith("rk_")),
        stripe_key_is_webhook: Boolean(key?.startsWith("whsec_")),
        stripe_key_is_name: key === "STRIPE_SECRET_KEY",
        stripe_key_is_masked: Boolean(key && /[•*…]/.test(key)),
        stripe_key_test_prefix: Boolean(key?.startsWith("sk_test_")),
        webhook_secret_present: Boolean(secret),
        webhook_secret_prefix_valid: Boolean(secret?.startsWith("whsec_"))
      }));
      return reply("Configuration unavailable", 503);
    }

    const stripe = new Stripe(key, {
      httpClient: Stripe.createFetchHttpClient(),
    });

    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return reply("Missing signature", 400);
    }

    let event: Stripe.Event;

    try {
      event = await stripe.webhooks.constructEventAsync(
        await req.text(),
        signature,
        secret,
        undefined,
        Stripe.createSubtleCryptoProvider()
      );
    } catch {
      return reply("Invalid signature", 400);
    }

    if (event.livemode || event.account) {
      return reply("Unsupported event", 400);
    }

    const supported = [
      "checkout.session.completed",
      "checkout.session.async_payment_succeeded",
      "payment_intent.succeeded",
      "charge.refunded",
      "refund.created",
      "refund.updated",
    ];

    if (!supported.includes(event.type)) {
      return reply("Ignored");
    }

    const db = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } }
    );

    let intentId: string | null = null;
    let sessionId: string | null = null;

    if (event.type.startsWith("checkout.session.")) {
      const session =
        event.data.object as Stripe.Checkout.Session;

      if (
        session.mode !== "payment" ||
        session.payment_status !== "paid"
      ) {
        return reply("Ignored");
      }

      sessionId = session.id;

      intentId = typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id ?? null;

    } else if (event.type === "refund.created" || event.type === "refund.updated") {
      const refund = event.data.object as Stripe.Refund;
      intentId = typeof refund.payment_intent === "string"
        ? refund.payment_intent : refund.payment_intent?.id ?? null;
    } else if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge;

      intentId = typeof charge.payment_intent === "string"
        ? charge.payment_intent
        : charge.payment_intent?.id ?? null;

    } else {
      intentId = (
        event.data.object as Stripe.PaymentIntent
      ).id;
    }

    if (!intentId) {
      return reply("Missing payment intent", 409);
    }

    const intent = await stripe.paymentIntents.retrieve(
      intentId,
      {
        expand: ["latest_charge.balance_transaction"],
      }
    );

    const paymentId = intent.metadata.taskivoo_payment_id;

    if (!paymentId) {
      return reply("Not a TASKIVOO service payment");
    }

    const { data: payment, error } = await db
      .from("service_payments")
      .select("*")
      .eq("id", paymentId)
      .single();

    if (error || !payment) {
      return reply("Payment record unavailable", 500);
    }

    const destination =
      typeof intent.transfer_data?.destination === "string"
        ? intent.transfer_data.destination
        : intent.transfer_data?.destination?.id;

    const bookingType = payment.direct_booking_id
      ? "direct"
      : "standard";

    const bookingId =
      payment.direct_booking_id ?? payment.booking_id;

    const legacy = payment.transfer_mode === "legacy_destination";
    const separate = payment.transfer_mode === "separate_transfer";
    const validTransfer = legacy
      ? intent.application_fee_amount === cents(payment.platform_total) &&
        destination === payment.stripe_destination_account
      : separate && !intent.transfer_data &&
        intent.application_fee_amount == null &&
        intent.transfer_group === `taskivoo-service-${payment.id}`;

    if (
      !validTransfer ||
      intent.livemode ||
      intent.status !== "succeeded" ||
      intent.currency !== "eur" ||
      intent.amount !== cents(payment.client_total) ||
      intent.amount_received !== cents(payment.client_total) ||
      intent.metadata.booking_id !== String(bookingId) ||
      intent.metadata.booking_type !== bookingType
    ) {
      return reply("Payment verification failed", 409);
    }

    if (
      payment.stripe_payment_intent_id &&
      payment.stripe_payment_intent_id !== intent.id
    ) {
      return reply("Payment conflict", 409);
    }

    if (!payment.stripe_checkout_session_id) {
      return reply("Awaiting checkout registration", 503);
    }

    if (
      sessionId &&
      sessionId !== payment.stripe_checkout_session_id
    ) {
      return reply("Checkout conflict", 409);
    }

    const session = await stripe.checkout.sessions.retrieve(
      payment.stripe_checkout_session_id
    );

    const sessionIntent =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id;

    if (sessionIntent !== intent.id) {
      return reply("Checkout verification failed", 409);
    }

    const charge = intent.latest_charge;

    if (
      !charge ||
      typeof charge === "string" ||
      !charge.paid ||
      charge.currency !== "eur"
    ) {
      return reply("Charge unavailable", 503);
    }

    const refunded = charge.amount_refunded;

    const transaction = charge.balance_transaction;

    const stripeFee =
      transaction && typeof transaction !== "string"
        ? transaction.fee / 100
        : null;

    const update = {
      stripe_payment_intent_id: intent.id,
      stripe_charge_id: charge.id,
      status: refunded >= intent.amount
        ? "refunded"
        : "paid",
      refunded_amount: refunded / 100,
      stripe_fee: stripeFee,
      platform_net:
        stripeFee !== null && refunded === 0
          ? Number(
              (Number(payment.platform_total) -
                stripeFee).toFixed(2)
            )
          : null,
      paid_at: payment.paid_at ??
        new Date(charge.created * 1000).toISOString(),
      updated_at: new Date().toISOString(),
      last_error: null,
    };

    const { data: saved, error: saveError } = await db
      .from("service_payments")
      .update(update)
      .eq("id", payment.id)
      .eq("status", payment.status)
      .eq("refunded_amount", payment.refunded_amount)
      .eq("updated_at", payment.updated_at)
      .lte("refunded_amount", refunded / 100)
      .select("id")
      .maybeSingle();

    if (saveError || !saved) {
      return reply("Retry payment synchronization", 503);
    }

    // Reconcile only confirmed Stripe refunds with their registered operation.
    if (refunded > 0) {
      const { data: operations, error: operationsError } = await db
        .from("taskivoo_refund_operations")
        .select("case_id,payment_id,amount,status,stripe_refund_id")
        .eq("payment_id", payment.id)
        .in("status", ["processing", "needs_reconciliation"]);
      if (operationsError) return reply("Retry refund lookup", 503);

      for (const operation of operations ?? []) {
        // The refund creation function may not have saved its reference yet.
        if (!operation.stripe_refund_id) {
          return reply("Awaiting refund registration", 503);
        }
        const refund = await stripe.refunds.retrieve(operation.stripe_refund_id);
        const refundCharge = typeof refund.charge === "string"
          ? refund.charge : refund.charge?.id;
        if (refundCharge !== charge.id || refund.currency !== "eur" ||
            refund.amount !== cents(operation.amount) ||
            refund.metadata?.taskivoo_case_id !== String(operation.case_id) ||
            refund.metadata?.taskivoo_payment_id !== String(payment.id)) {
          return reply("Refund verification failed", 409);
        }
        if (refund.status !== "succeeded") continue;
        if (refunded < refund.amount) return reply("Awaiting charge synchronization", 503);
        const { error: reconciliationError } = await db
          .from("taskivoo_refund_operations")
          .update({ status: "succeeded", updated_at: new Date().toISOString() })
          .eq("case_id", operation.case_id)
          .eq("payment_id", payment.id)
          .eq("stripe_refund_id", refund.id)
          .in("status", ["processing", "needs_reconciliation"]);
        if (reconciliationError) return reply("Retry refund reconciliation", 503);
      }
    }

    return reply("TASKIVOO payment synchronized");

  } catch (error) {
    console.error("TASKIVOO webhook error", error);
    return reply("Temporary webhook error", 500);
  }
});
