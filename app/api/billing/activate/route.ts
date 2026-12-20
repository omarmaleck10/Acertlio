/**
 * POST /api/billing/activate
 *
 * El alumno individual (ya registrado, en trial sin tarjeta) añade su
 * tarjeta. Crea una Stripe Checkout Session que conserva los días de
 * trial que le queden: no se cobra nada hasta que termine.
 *
 * El webhook (app/api/stripe/webhook) recibe subscription_db_id en la
 * metadata y actualiza la MISMA fila de subscriptions (no crea otra).
 */

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { stripe, ivaTaxRates } from "@/lib/stripe/client";
import { INDIVIDUAL_PLAN, type BillingInterval } from "@/lib/stripe/plans";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Stripe exige que trial_end esté al menos 48 h en el futuro.
const MIN_TRIAL_SECONDS = 48 * 60 * 60;

export async function POST() {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ ok: false, error: "No autenticado" }, { status: 401 });
    }

    const admin = createAdminClient();
    const { data: sub } = await admin
      .from("subscriptions")
      .select("id, status, billing_interval, trial_ends_at, stripe_subscription_id, target_level")
      .eq("student_id", user.id)
      .eq("plan_type", "individual")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!sub) {
      return NextResponse.json(
        { ok: false, error: "No encontramos tu suscripción. Escríbenos a hola@acertlio.com." },
        { status: 404 }
      );
    }
    // Con suscripción de Stripe viva no se crea otra (se gestiona en el portal).
    // Si la canceló, puede volver a activarla y se reutiliza la misma fila.
    if (sub.stripe_subscription_id && sub.status !== "cancelled") {
      return NextResponse.json(
        { ok: false, error: "Tu tarjeta ya está añadida. Usa «Gestionar suscripción»." },
        { status: 400 }
      );
    }

    const interval: BillingInterval = sub.billing_interval === "yearly" ? "yearly" : "monthly";
    const priceId = INDIVIDUAL_PLAN[interval].priceId;
    if (!priceId) {
      console.error(`[billing/activate] Falta el price ID individual (${interval}) en las variables de entorno`);
      return NextResponse.json(
        { ok: false, error: "El pago no está disponible ahora mismo. Escríbenos a hola@acertlio.com." },
        { status: 500 }
      );
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const trialEndSec = sub.trial_ends_at
      ? Math.floor(new Date(sub.trial_ends_at).getTime() / 1000)
      : 0;
    const keepTrial = trialEndSec - nowSec >= MIN_TRIAL_SECONDS;

    const metadata = {
      plan_type: "individual",
      plan: "individual",
      billing_interval: interval,
      student_id: user.id,
      subscription_db_id: sub.id,
      target_level: sub.target_level ?? "",
    };

    // Si ya fue cliente (p. ej. canceló y vuelve), se reutiliza su customer
    const { data: profile } = await admin
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .maybeSingle();
    const customerId = (profile?.stripe_customer_id as string | null | undefined) ?? null;

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      ...(customerId ? { customer: customerId } : { customer_email: user.email ?? undefined }),
      client_reference_id: user.id,
      line_items: [{ price: priceId, quantity: 1 }],
      subscription_data: {
        ...(keepTrial ? { trial_end: trialEndSec } : {}),
        metadata,
        default_tax_rates: ivaTaxRates(),
      },
      metadata,
      allow_promotion_codes: true,
      success_url: `${siteConfig.url}/alumno/facturacion?activated=1`,
      cancel_url: `${siteConfig.url}/alumno/facturacion?cancelled=1`,
    });

    return NextResponse.json({ ok: true, url: session.url });
  } catch (e) {
    console.error("[billing/activate]", e);
    return NextResponse.json(
      { ok: false, error: "No se pudo abrir el pago. Inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
