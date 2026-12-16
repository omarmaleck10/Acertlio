/**
 * POST /api/billing/activate
 *
 * Crea una Stripe Checkout Session para que el alumno individual añada su
 * tarjeta cuando quiera. El alumno YA tiene cuenta y suscripción en BD.
 *
 * Usa @supabase/ssr (versión que el resto del proyecto usa, no la deprecated
 * @supabase/auth-helpers-nextjs).
 */

import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import Stripe from "stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(_req: Request) {
  try {
    const cookieStore = cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: any) {
            try {
              cookieStore.set({ name, value, ...options });
            } catch {
              /* called from Server Component */
            }
          },
          remove(name: string, options: any) {
            try {
              cookieStore.set({ name, value: "", ...options });
            } catch {
              /* called from Server Component */
            }
          },
        },
      }
    );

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
      .select(
        "id, plan, billing_interval, trial_ends_at, stripe_subscription_id, stripe_customer_id, target_level"
      )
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
        {
          ok: false,
          error:
            "Tu suscripción ya está vinculada a Stripe. Usa el Portal del Cliente.",
        },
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
      subscription_data:
        remainingSeconds > 0
          ? {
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
