/**
 * POST /api/individual/signup
 *
 * Nuevo flujo: crea la cuenta directamente SIN pasar por Stripe.
 * Se registra una suscripción 'trialing' en BD sin stripe_subscription_id.
 * El cobro se activa manualmente desde /alumno/facturacion al día 7 (o antes).
 *
 * Reemplaza la ruta anterior que creaba una Stripe Checkout Session.
 */

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  full_name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  password: z.string().min(8).max(100),
  level: z.enum(["A2", "B1", "B2", "C1", "C2"]),
  billing_interval: z.enum(["monthly", "yearly"]).default("monthly"),
  source: z.string().max(40).optional(),
});

const TRIAL_DAYS = 7;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = BodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Datos inválidos", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { full_name, email, password, level, billing_interval, source } =
      parsed.data;

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const admin = createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // 1 · Crear usuario (con email confirmado automáticamente)
    const { data: created, error: authErr } = await admin.auth.admin.createUser(
      {
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name, signup_source: source || "direct" },
      }
    );
    if (authErr || !created?.user) {
      // Email ya registrado → mensaje amable
      const msg =
        authErr?.message?.toLowerCase().includes("already") ||
        authErr?.message?.toLowerCase().includes("registered")
          ? "Ya existe una cuenta con ese email. Inicia sesión o usa otro email."
          : authErr?.message || "No se pudo crear la cuenta";
      return NextResponse.json({ ok: false, error: msg }, { status: 400 });
    }
    const userId = created.user.id;

    // 2 · Crear profile (role=student, current_level)
    const { error: profErr } = await admin.from("profiles").insert({
      id: userId,
      email,
      full_name,
      role: "student",
      current_level: level,
      academy_id: null,
    });
    if (profErr) {
      // Rollback del user
      await admin.auth.admin.deleteUser(userId);
      return NextResponse.json(
        { ok: false, error: "No se pudo crear el perfil: " + profErr.message },
        { status: 500 }
      );
    }

    // 3 · Crear suscripción 'trialing' sin Stripe
    const now = new Date();
    const trialEnd = new Date(now.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
    const { error: subErr } = await admin.from("subscriptions").insert({
      student_id: userId,
      academy_id: null,
      plan: "individual",
      plan_type: "individual",
      status: "trialing",
      billing_interval,
      target_level: level,
      current_period_start: now.toISOString(),
      current_period_end: trialEnd.toISOString(),
      trial_ends_at: trialEnd.toISOString(),
      stripe_subscription_id: null,
      stripe_customer_id: null,
    });
    if (subErr) {
      // No rompemos: perfil ya existe. Loggeamos y devolvemos aviso.
      console.error("[signup] subscription insert failed:", subErr.message);
    }

    // 4 · Registrar fuente de conocimiento (opcional) en una tabla ligera si existiera.
    // No crítico — se ignora si falla.
    try {
      await admin.from("individual_registrations").insert({
        user_id: userId,
        source: source || null,
      });
    } catch {
      /* ignore */
    }

    return NextResponse.json({
      ok: true,
      user_id: userId,
      trial_ends_at: trialEnd.toISOString(),
      redirect_to: "/individual/gracias?welcome=1",
    });
  } catch (e: any) {
    console.error("[signup] unexpected:", e);
    return NextResponse.json(
      { ok: false, error: "Error inesperado: " + (e?.message || String(e)) },
      { status: 500 }
    );
  }
}
