import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripeKey = Deno.env.get("STRIPE_SECRET_KEY") || "";
const stripe = new Stripe(stripeKey);

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

const site = "https://taskivoo.be/";

const prices: Record<string, string> = {
  client_plus_annual: "price_1UgXOZAEUC4WGXdXL8X9fRtH",
  client_plus_quarterly: "price_1UgXMsAEUC4WGXdX4BbGqAst",
  pro_start: "price_1UgX6wAEUC4WGXdXdmr5juH3",
  pro_plus: "price_1UgXGmAEUC4WGXdXFoJjjm8t",
  pro_premium: "price_1UgXJRAEUC4WGXdXVQfWpgDn"
};

const headers = {
  "Access-Control-Allow-Origin": "https://taskivoo.be",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers });
  }

  if (req.method !== "POST") {
    return reply({ error: "Method not allowed" }, 405);
  }

  // TASKIVOO: central launch switch; fail closed on missing settings or errors.
  try {
    const launchDb = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } },
    );
    const { data, error } = await launchDb
      .from("taskivoo_launch_settings")
      .select("prelaunch_enabled")
      .eq("id", 1)
      .single();
    if (error || data?.prelaunch_enabled !== false) {
      return reply({ error: "TASKIVOO : préinscriptions gratuites ouvertes.", code: "PRELAUNCH" }, 503);
    }
  } catch {
    return reply({ error: "TASKIVOO : ouverture indisponible.", code: "PRELAUNCH" }, 503);
  }

  try {
    if (!stripeKey.startsWith("sk_test_")) {
      return reply({ error: "Mode test obligatoire" }, 500);
    }

    const token = req.headers.get("Authorization");

    if (!token?.startsWith("Bearer ")) {
      return reply({ error: "Connexion obligatoire" }, 401);
    }

    const { data: { user }, error: authError } =
      await supabase.auth.getUser(token.slice(7));

    if (authError || !user) {
      return reply({ error: "Utilisateur non autorisé" }, 401);
    }

    const { plan_code } = await req.json();

    if (typeof plan_code !== "string" ||
        !Object.hasOwn(prices, plan_code)) {
      return reply({ error: "Abonnement invalide" }, 400);
    }

    const { data: profile, error: profileError } =
      await supabase
        .from("profiles")
        .select("account_type, provider_type")
        .eq("id", user.id)
        .single();

    if (profileError || !profile) {
      return reply({ error: "Profil introuvable" }, 403);
    }

    const allowed = plan_code.startsWith("client_")
      ? profile.account_type === "client"
      : profile.account_type === "provider" &&
        profile.provider_type === "professionnel";

    if (!allowed) {
      return reply({ error: "Formule incompatible avec votre compte" }, 403);
    }

    const { data: existing, error: lookupError } =
      await supabase
        .from("stripe_customers")
        .select("stripe_customer_id")
        .eq("user_id", user.id)
        .maybeSingle();

    if (lookupError) throw lookupError;

    let customerId = existing?.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        metadata: { taskivoo_user_id: user.id }
      }, {
        idempotencyKey: `taskivoo-customer-${user.id}`
      });

      customerId = customer.id;

      const { error: saveError } = await supabase
        .from("stripe_customers")
        .upsert({
          user_id: user.id,
          stripe_customer_id: customerId
        }, { onConflict: "user_id" });

      if (saveError) throw saveError;
    }

    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "all",
      limit: 100
    });

    if (subscriptions.has_more ||
        subscriptions.data.some(s =>
          !["canceled", "incomplete_expired"].includes(s.status)
        )) {
      return reply({
        error: "Un abonnement existe déjà"
      }, 409);
    }

    const sessions = await stripe.checkout.sessions.list({
      customer: customerId,
      status: "open",
      limit: 1
    });

    if (sessions.data.length > 0) {
      return reply({
        error: "Une session de paiement est déjà ouverte"
      }, 409);
    }

    const { data: reserved, error: reserveError } = await supabase.rpc(
      "taskivoo_reserve_launch_promo", { p_user_id: user.id });
    if (reserveError) throw reserveError;
    if (!reserved) {
      const { data: promo, error: promoError } = await supabase
        .from("taskivoo_launch_promo")
        .select("redeemed_at,checkout_reserved_until,checkout_session_id")
        .eq("user_id", user.id).maybeSingle();
      if (promoError) throw promoError;
      if (promo && !promo.redeemed_at &&
          (promo.checkout_reserved_until || promo.checkout_session_id)) {
        return reply({ error: "Promotion en cours de traitement" }, 409);
      }
    }
    const session = await stripe.checkout.sessions.create({
      ...(reserved ? { discounts: [{ coupon: "TASKIVOO_LAUNCH_10" }],
        payment_method_types: ["card"] as Stripe.Checkout.SessionCreateParams.PaymentMethodType[] } : {}),
      mode: "subscription",
      customer: customerId,
      line_items: [{
        price: prices[plan_code],
        quantity: 1
      }],
      client_reference_id: user.id,
      metadata: {
        taskivoo_user_id: user.id,
        plan_code,
        launch_promo: reserved ? "yes" : "no"
      },
      subscription_data: {
        metadata: {
          taskivoo_user_id: user.id,
          plan_code
        }
      },
      success_url: site + "?payment=success",
      cancel_url: site + "?payment=cancelled"
    }, {
      idempotencyKey:
        `checkout-${user.id}-${plan_code}-${reserved ? "promo" : "normal"}-${Math.floor(Date.now() / 300000)}`
    });

    if (reserved) {
      const { data: linked, error: linkError } = await supabase
        .from("taskivoo_launch_promo")
        .update({ checkout_session_id: session.id })
        .eq("user_id", user.id).is("redeemed_at", null)
        .is("checkout_session_id", null).select("user_id").single();
      if (linkError || !linked) {
        await stripe.checkout.sessions.expire(session.id);
        throw new Error("Promotion link failed");
      }
    }
    return reply({ url: session.url });

  } catch (error) {
    console.error("TASKIVOO checkout error");
    return reply({
      error: "Impossible de créer le paiement"
    }, 500);
  }
});
