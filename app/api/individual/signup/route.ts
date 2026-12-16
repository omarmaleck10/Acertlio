/**
 * POST /api/individual/signup
 *
 * Registro de alumno individual SIN tarjeta.
 *
 *   1. Valida datos
 *   2. Crea auth.users (email confirmado)
 *   3. Crea profile (student, is_individual, trial de 7 días)
 *   4. Crea subscription 'trialing' sin Stripe
 *
 * La tarjeta se añade después, cuando el alumno quiera, desde
 * /alumno/facturacion (endpoint /api/billing/activate).
 */

import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { TRIAL_DAYS_INDIVIDUAL } from "@/lib/stripe/plans";
import { sendEmail } from "@/lib/email/brevo";
import { welcomeIndividualEmail } from "@/lib/email/templates/trial";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Límite anti-abuso: registros por IP y hora
const MAX_SIGNUPS_PER_IP_PER_HOUR = 3;

function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

function hashIp(ip: string) {
  const salt = process.env.IP_HASH_SALT || "acertlio-signup";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

const BodySchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(8).max(100),
  level: z.enum(["A2", "B1", "B2", "C1", "C2"]),
  billing_interval: z.enum(["monthly", "yearly"]).default("monthly"),
  source: z.string().max(40).optional(),
  // Campo trampa: invisible para personas, los bots lo rellenan
  website: z.string().max(200).optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Petición inválida" }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Revisa los datos del formulario." },
      { status: 400 }
    );
  }
  const { full_name, email, password, level, billing_interval, source, website } = parsed.data;

  // Bot que ha rellenado el campo trampa: respuesta genérica, sin crear nada
  if (website) {
    return NextResponse.json(
      { ok: false, error: "No se pudo crear la cuenta. Inténtalo de nuevo en un momento." },
      { status: 400 }
    );
  }

  const admin = createAdminClient();

  // ─── Límite por IP ─────────────────────────────────────────────
  const ipHash = hashIp(clientIp(req));
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count: recent } = await admin
    .from("signup_attempts")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", hourAgo);
  if ((recent ?? 0) >= MAX_SIGNUPS_PER_IP_PER_HOUR) {
    return NextResponse.json(
      { ok: false, error: "Demasiados registros desde esta conexión. Inténtalo dentro de una hora." },
      { status: 429 }
    );
  }
  await admin.from("signup_attempts").insert({ ip_hash: ipHash });
  // Limpieza: no guardamos intentos de más de un día
  await admin
    .from("signup_attempts")
    .delete()
    .lt("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());

  // ─── ¿Ya existe un perfil con ese email? ───────────────────────
  const { data: existing } = await admin
    .from("profiles")
    .select("id")
    .eq("email", email)
    .maybeSingle();
  if (existing) {
    return NextResponse.json(
      { ok: false, error: "Ya existe una cuenta con ese email. Inicia sesión o usa otro email." },
      { status: 400 }
    );
  }

  // ─── 1 · Usuario auth ──────────────────────────────────────────
  const { data: created, error: authErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  });
  if (authErr || !created?.user) {
    const raw = authErr?.message?.toLowerCase() ?? "";
    const msg =
      raw.includes("already") || raw.includes("registered") || raw.includes("exists")
        ? "Ya existe una cuenta con ese email. Inicia sesión o usa otro email."
        : "No se pudo crear la cuenta. Inténtalo de nuevo en un momento.";
    if (!msg.startsWith("Ya existe")) console.error("[signup] createUser:", authErr?.message);
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
  const userId = created.user.id;

  const now = new Date();
  const trialEnd = new Date(now.getTime() + TRIAL_DAYS_INDIVIDUAL * 24 * 60 * 60 * 1000);

  // ─── 2 · Profile ──────────────────────────────────────────────
  const { error: profErr } = await admin.from("profiles").insert({
    id: userId,
    email,
    full_name,
    role: "student",
    is_individual: true,
    current_level: level,
    referral_source: source ?? null,
    trial_ends_at: trialEnd.toISOString(),
    trial_mocks_used: 0,
  });
  if (profErr) {
    console.error("[signup] profile insert:", profErr.message);
    await admin.auth.admin.deleteUser(userId);
    return NextResponse.json(
      { ok: false, error: "No se pudo crear tu perfil. Inténtalo de nuevo." },
      { status: 500 }
    );
  }

  // ─── 3 · Suscripción en trial, sin Stripe ─────────────────────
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
  });
  if (subErr) {
    console.error("[signup] subscription insert:", subErr.message);
    // No bloqueamos: el profile ya tiene trial_ends_at y el trial funciona.
  }

  // ─── 4 · Email de bienvenida (si falla, el registro sigue) ─────
  const welcome = welcomeIndividualEmail({
    fullName: full_name,
    level,
    trialEndsAt: trialEnd.toISOString(),
  });
  const mail = await sendEmail({
    to: email,
    toName: full_name,
    subject: welcome.subject,
    htmlContent: welcome.htmlContent,
    textContent: welcome.textContent,
    replyTo: "hola@acertlio.com",
  });
  if (!mail.success) console.error("[signup] welcome email:", mail.error);

  return NextResponse.json({
    ok: true,
    trial_ends_at: trialEnd.toISOString(),
  });
}
