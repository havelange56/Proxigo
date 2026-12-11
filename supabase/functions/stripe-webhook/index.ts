import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(
  Deno.env.get("STRIPE_SECRET_KEY") || ""
);

const cryptoProvider =
  Stripe.createSubtleCryptoProvider();

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

const plans: Record<string, string> = {
  price_1UgXOZAEUC4WGXdXL8X9fRtH: "client_plus_annual",
  price_1UgXMsAEUC4WGXdX4BbGqAst: "client_plus_quarterly",
  price_1UgX6wAEUC4WGXdXdmr5juH3: "pro_start",
  price_1UgXGmAEUC4WGXdXFoJjjm8t: "pro_plus",
  price_1UgXJRAEUC4WGXdXVQfWpgDn: "pro_premium"
};

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405
    });
  }

  const secret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  const signature = req.headers.get("stripe-signature");

  if (!secret) {
    return new Response("Missing secret", {
      status: 500
    });
  }

  if (!signature) {
    return new Response("Missing signature", {
      status: 400
    });
  }

  let event: Stripe.Event;

  try {
    event = await stripe.webhooks.constructEventAsync(
      await req.text(),
      signature,
      secret,
      undefined,
      cryptoProvider
    );
  } catch {
    return new Response("Invalid signature", {
      status: 400
    });
  }

  if (event.livemode) {
    return new Response("Test mode only", {
      status: 400
    });
  }

  try {
    if (event.type === "account.updated") {
      const accountId = event.data.object.id;
      const account = await stripe.accounts.retrieve(accountId);

      if (account.country !== "BE") {
        return Response.json({
          received: true,
          ignored: true
        });
      }

      const status =
        account.charges_enabled && account.payouts_enabled
          ? "active"
          : "onboarding";

      const { data, error } = await supabase
        .from("stripe_connect_accounts")
        .update({
          status,
          last_error_code: null,
          updated_at: new Date().toISOString()
        })
        .eq("stripe_account_id", accountId)
        .select("stripe_account_id");

      if (error) {
        throw new Error("Connect account save failed");
      }

      return Response.json({
        received: true,
        saved: Boolean(data?.length)
      });
    }

    if (event.type === "checkout.session.expired" ||
        event.type === "checkout.session.completed") {
      const session = event.data.object;
      if (session.mode === "subscription" && session.metadata?.launch_promo === "yes") {
        const userId = session.metadata.taskivoo_user_id;
        if (!userId || session.client_reference_id !== userId) {
          throw new Error("Invalid promotion metadata");
        }
        if (event.type === "checkout.session.expired") {
          const { error } = await supabase.rpc("taskivoo_release_launch_promo", {
            p_user_id: userId, p_session_id: session.id
          });
          if (error) throw error;
          return Response.json({ received: true });
        }
        if (session.payment_status === "paid") {
          const { error } = await supabase.from("taskivoo_launch_promo")
            .update({ redeemed_at: new Date(event.created * 1000).toISOString() })
            .eq("user_id", userId).eq("checkout_session_id", session.id)
            .is("redeemed_at", null);
          if (error) throw error;
        }
      }
    }
    let subscriptionId: string | undefined;

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;

        if (session.mode === "subscription") {
          subscriptionId =
            typeof session.subscription === "string"
              ? session.subscription
              : session.subscription?.id;
        }
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
        subscriptionId = event.data.object.id;
        break;

      case "invoice.paid":
      case "invoice.payment_failed": {
        const invoice = event.data.object as any;

        const sub = invoice.subscription ??
          invoice.parent?.subscription_details?.subscription;

        subscriptionId =
          typeof sub === "string" ? sub : sub?.id;
        break;
      }
    }

    if (!subscriptionId) {
      return Response.json({ received: true });
    }

    const sub = await stripe.subscriptions.retrieve(
      subscriptionId
    );

    const item = sub.items.data[0] as any;
    const planCode = plans[item?.price?.id];

    if (!planCode) {
      throw new Error("Unknown Stripe price");
    }

    const userId = sub.metadata.taskivoo_user_id;

    if (!userId || sub.metadata.plan_code !== planCode) {
      throw new Error("Invalid subscription metadata");
    }

    const { data: profile, error: profileError } =
      await supabase
        .from("profiles")
        .select("account_type, provider_type")
        .eq("id", userId)
        .single();

    if (profileError || !profile) {
      throw new Error("Profile not found");
    }

    const eligible = planCode.startsWith("client_")
      ? profile.account_type === "client"
      : profile.account_type === "provider" &&
        profile.provider_type === "professionnel";

    if (!eligible) {
      throw new Error("Incompatible account");
    }

    const start = item?.current_period_start ??
      sub.current_period_start;

    const end = item?.current_period_end ??
      sub.current_period_end;

    if (!start || !end || end <= start) {
      throw new Error("Invalid subscription period");
    }

    const { data: savedSubscription, error } = await supabase
      .from("subscriptions")
      .upsert({
        user_id: userId,
        plan_code: planCode,
        stripe_subscription_id: sub.id,
        status: sub.status,
        period_start: new Date(start * 1000).toISOString(),
        period_end: new Date(end * 1000).toISOString()
      }, {
        onConflict: "stripe_subscription_id"
      })
      .select("id")
      .single();

    if (error) {
      console.error("Database error:", error.code);
      throw new Error("Subscription save failed");
    }

    // Record confirmed test invoices only. Live events remain blocked above.
    if (event.type === "invoice.paid") {
      const invoice = await stripe.invoices.retrieve(event.data.object.id);
      const paid = invoice.amount_paid;
      if (paid > 0) {
        const ht = invoice.total_excluding_tax;
        const tax = invoice.total_tax_amounts?.reduce(
          (sum, line) => sum + line.amount, 0
        );
        const paidAt = invoice.status_transitions?.paid_at;
        // Fail closed on credits, partial payments or missing tax data.
        if (invoice.livemode !== false || invoice.status !== "paid" ||
            invoice.currency !== "eur" || !paidAt ||
            typeof ht !== "number" || typeof tax !== "number" ||
            !Number.isSafeInteger(ht) || !Number.isSafeInteger(tax) ||
            !Number.isSafeInteger(paid) || ht < 0 || tax < 0 ||
            ht + tax !== paid || invoice.total !== paid ||
            invoice.amount_due !== paid || invoice.amount_remaining !== 0 ||
            invoice.starting_balance !== 0 || invoice.ending_balance !== 0) {
          throw new Error("Invoice amounts require manual review");
        }
        if (!savedSubscription?.id) {
          throw new Error("Subscription ID missing");
        }
        const { error: paymentError } = await supabase
          .from("taskivoo_subscription_payments")
          .upsert({
            subscription_id: savedSubscription.id,
            stripe_invoice_id: invoice.id,
            stripe_livemode: false,
            amount_ht: ht / 100,
            vat_amount: tax / 100,
            amount_total: paid / 100,
            currency: "EUR",
            paid_at: new Date(paidAt * 1000).toISOString()
          }, { onConflict: "stripe_invoice_id", ignoreDuplicates: true });
        if (paymentError) {
          console.error("Invoice save error", paymentError.code);
          throw new Error("Subscription payment save failed");
        }
      }
    }

    console.log("TASKIVOO subscription saved", planCode);

    return Response.json({
      received: true,
      saved: true
    });

  } catch (error) {
    console.error("TASKIVOO webhook:", error.message);

    return new Response("Processing failed", {
      status: 500
    });
  }
});
