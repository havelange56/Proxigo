import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const origin = "https://havelange56.github.io";

const cors = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers":
    "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: cors,
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: cors });
  }

  if (req.method !== "POST") {
    return reply({ error: "Method not allowed" }, 405);
  }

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
      return reply({
        error: "TASKIVOO : préinscriptions gratuites ouvertes.",
        code: "PRELAUNCH",
      }, 503);
    }
  } catch {
    return reply({
      error: "TASKIVOO : ouverture indisponible.",
      code: "PRELAUNCH",
    }, 503);
  }

  try {
    const key = Deno.env.get("STRIPE_SECRET_KEY");

    if (!key || !key.startsWith("sk_test_")) {
      return reply({ error: "Mode test obligatoire" }, 503);
    }

    const db = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } }
    );

    const token = req.headers.get("Authorization");

    if (!token?.startsWith("Bearer ")) {
      return reply({ error: "Connexion obligatoire" }, 401);
    }

    const { data: { user }, error: authError } =
      await db.auth.getUser(token.slice(7));

    if (authError || !user) {
      return reply({ error: "Acces interdit" }, 401);
    }

    const { data: profile, error: profileError } =
      await db.from("profiles")
        .select("account_type")
        .eq("id", user.id)
        .single();

    if (profileError || profile?.account_type !== "client") {
      return reply({ error: "Compte client obligatoire" }, 403);
    }

    const body = await req.json();

    if (body.consent !== true) {
      return reply({ error: "Autorisation obligatoire" }, 400);
    }

    const stripe = new Stripe(key, {
      httpClient: Stripe.createFetchHttpClient(),
    });

    const { data: existing, error: readError } =
      await db.from("stripe_customers")
        .select("stripe_customer_id,stripe_livemode")
        .eq("user_id", user.id)
        .maybeSingle();

    if (readError) throw readError;

    let customerId: string;

    if (existing) {
      if (existing.stripe_livemode === true) {
        return reply({ error: "Compte reel interdit" }, 409);
      }

      const customer = await stripe.customers.retrieve(
        existing.stripe_customer_id
      );

      if (customer.deleted || customer.livemode) {
        return reply({ error: "Compte Stripe invalide" }, 409);
      }

      customerId = customer.id;
    } else {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { taskivoo_user_id: user.id },
      }, {
        idempotencyKey: `taskivoo-test-customer-${user.id}`,
      });

      customerId = customer.id;

      const { error: insertError } =
        await db.from("stripe_customers").insert({
          user_id: user.id,
          stripe_customer_id: customerId,
          stripe_livemode: false,
        });

      if (insertError) throw insertError;
    }

    const session = await stripe.checkout.sessions.create({
      mode: "setup",
      customer: customerId,
      payment_method_types: ["card"],
      currency: "eur",
      locale: body.language === "nl" ? "nl" : "fr",
      success_url:
        origin + "/Proxigo/?setup_payment=success",
      cancel_url:
        origin + "/Proxigo/?setup_payment=cancelled",
      metadata: {
        taskivoo_user_id: user.id,
        purpose: "service_payment_setup",
      },
      setup_intent_data: {
        metadata: {
          taskivoo_user_id: user.id,
          purpose: "service_payment_setup",
        },
      },
    });

    return reply({
      url: session.url,
      test_mode: true,
    });

  } catch {
    return reply({
      error: "Configuration Stripe impossible",
    }, 500);
  }
});
