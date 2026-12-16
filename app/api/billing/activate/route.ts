/**
 * POST /api/billing/activate
 *
 * Crea una Stripe Checkout Session para que el alumno individual añada su
 * tarjeta cuando quiera (durante el trial o al terminar).
 *
 * Diferencia clave con el flujo antiguo: el usuario YA tiene cuenta y
 * suscripción en BD. Esto solo vincula la tarjeta y migra la suscripción
 * de 'trialing' manual a 'trialing' gestionada por Stripe (o a 'active'
 * si el trial ya terminó).
 */

import { NextResponse } from "next/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import Stripe from "stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "No autenticado" },
        { status: 401 }
      );
    }

    // Lee la suscripción actual del alumno
    const { data: sub, error: subErr } = await supabase
      .from("subscriptions")
      .select("id, plan, billing_interval, trial_ends_at, stripe_subscription_id, stripe_customer_id, target_level")
      .eq("student_id", user.id)
      .eq("plan_type", "individual")
      .maybeSingle();
    if (subErr || !sub) {
      return NextResponse.json(
        { ok: false, error: "No tienes una suscripción individual activa" },
        { status: 404 }
      );
    }
    if (sub.stripe_subscription_id) {
      return NextResponse.json(
        { ok: false, error: "Tu suscripción ya está vinculada a Stripe. Usa el Portal del Cliente." },
        { status: 400 }
      );
    }

    const interval = (sub.billing_interval || "monthly") as "monthly" | "yearly";
    const priceId =
      interval === "yearly"
        ? process.env.STRIPE_PRICE_PLAN_INDIVIDUAL_YEARLY
        : process.env.STRIPE_PRICE_PLAN_INDIVIDUAL_MONTHLY;
    if (!priceId) {
      return NextResponse.json(
        { ok: false, error: "Precio no configurado" },
        { status: 500 }
      );
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2024-06-20",
    });

    // Calcular el trial restante: si queda tiempo, lo preservamos.
    const now = Date.now();
    const trialEndMs = sub.trial_ends_at
      ? new Date(sub.trial_ends_at).getTime()
      : 0;
    const remainingSeconds = Math.max(0, Math.floor((trialEndMs - now) / 1000));

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://acertlio.com";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: user.email || undefined,
      line_items: [{ price: priceId, quantity: 1 }],
      subscription_data: remainingSeconds > 0
        ? {
            // Conserva lo que le queda de trial sin cobrarle hoy
            trial_end: Math.floor((now + remainingSeconds * 1000) / 1000),
            metadata: {
              student_id: user.id,
              subscription_db_id: sub.id,
              target_level: sub.target_level || "",
            },
          }
        : {
            metadata: {
              student_id: user.id,
              subscription_db_id: sub.id,
              target_level: sub.target_level || "",
            },
          },
      allow_promotion_codes: true,
      success_url: `${baseUrl}/alumno/facturacion?activated=1`,
      cancel_url: `${baseUrl}/alumno/facturacion?cancelled=1`,
      client_reference_id: user.id,
    });

    return NextResponse.json({ ok: true, url: session.url });
  } catch (e: any) {
    console.error("[billing/activate]", e);
    return NextResponse.json(
      { ok: false, error: e?.message || "Error inesperado" },
      { status: 500 }
    );
  }
}
