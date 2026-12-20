import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/brevo";
import { trialEndingEmail, trialEndedEmail } from "@/lib/email/templates/trial";
import { runAcademyTrialLifecycle } from "@/lib/academies/trial-lifecycle";

/**
 * Cron diario: avisos del periodo de prueba de alumnos individuales que
 * se registraron sin tarjeta.
 *
 *   - "Te quedan 2 días": la prueba acaba en las próximas 60 h
 *   - "Tu prueba ha terminado": acabó en los últimos 7 días
 *
 * Solo a quien NO ha añadido tarjeta (sin stripe_subscription_id).
 * Cada aviso se envía una sola vez: antes de enviar se marca la fecha en
 * profiles (trial_reminder_sent_at / trial_ended_email_sent_at) con una
 * actualización condicional, así una ejecución repetida no duplica.
 *
 * También lleva el fin de prueba de las academias (lib/academies/trial-lifecycle):
 * aviso dos semanas antes, último aviso y baja al terminar.
 *
 * Autenticación: Authorization: Bearer CRON_SECRET (Vercel Cron lo añade).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HOUR = 60 * 60 * 1000;
const REMINDER_WINDOW_MS = 60 * HOUR;
const ENDED_LOOKBACK_MS = 7 * 24 * HOUR;
const MAX_PER_RUN = 100;

type Candidate = {
  id: string;
  email: string;
  full_name: string | null;
  trial_ends_at: string;
};

export async function GET(request: NextRequest) {
  const expected = process.env.CRON_SECRET;
  if (!expected) {
    return NextResponse.json({ error: "CRON_SECRET no está configurada" }, { status: 500 });
  }
  if (request.headers.get("authorization") !== `Bearer ${expected}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const admin = createAdminClient();
  const now = Date.now();
  const nowIso = new Date(now).toISOString();

  const base = () =>
    admin
      .from("profiles")
      .select("id, email, full_name, trial_ends_at")
      .eq("is_individual", true)
      .eq("role", "student")
      .eq("is_active", true)
      .eq("is_test_account", false)
      .not("trial_ends_at", "is", null);

  const [{ data: ending }, { data: ended }] = await Promise.all([
    base()
      .is("trial_reminder_sent_at", null)
      .gt("trial_ends_at", nowIso)
      .lte("trial_ends_at", new Date(now + REMINDER_WINDOW_MS).toISOString())
      .limit(MAX_PER_RUN),
    base()
      .is("trial_ended_email_sent_at", null)
      .lte("trial_ends_at", nowIso)
      .gt("trial_ends_at", new Date(now - ENDED_LOOKBACK_MS).toISOString())
      .limit(MAX_PER_RUN),
  ]);

  const academies = await runAcademyTrialLifecycle(now);

  const all = [...(ending ?? []), ...(ended ?? [])] as Candidate[];
  if (all.length === 0) {
    return NextResponse.json({ reminders: 0, ended: 0, academies });
  }

  const ids = Array.from(new Set(all.map((c) => c.id)));

  // Quién ya tiene tarjeta (suscripción de Stripe): a esos no les avisamos
  const { data: subs } = await admin
    .from("subscriptions")
    .select("student_id, stripe_subscription_id")
    .in("student_id", ids)
    .not("stripe_subscription_id", "is", null);
  const withCard = new Set((subs ?? []).map((s) => s.student_id as string));

  // Simulacros distintos empezados por alumno (para personalizar)
  const { data: attempts } = await admin
    .from("attempts")
    .select("student_id, exam_id")
    .in("student_id", ids);
  const mocks = new Map<string, Set<string>>();
  for (const a of attempts ?? []) {
    const set = mocks.get(a.student_id) ?? new Set<string>();
    set.add(a.exam_id);
    mocks.set(a.student_id, set);
  }
  const mocksUsed = (id: string) => mocks.get(id)?.size ?? 0;

  const result = { reminders: 0, ended: 0, skipped_with_card: 0, failed: 0 };

  async function claimAndSend(
    c: Candidate,
    column: "trial_reminder_sent_at" | "trial_ended_email_sent_at",
    build: () => { subject: string; htmlContent: string; textContent: string }
  ) {
    // Marcar primero (condicional): si otra ejecución ya lo hizo, no enviamos
    const { data: claimed } = await admin
      .from("profiles")
      .update({ [column]: new Date().toISOString() })
      .eq("id", c.id)
      .is(column, null)
      .select("id");
    if (!claimed || claimed.length === 0) return false;

    const mail = build();
    const res = await sendEmail({
      to: c.email,
      toName: c.full_name ?? undefined,
      subject: mail.subject,
      htmlContent: mail.htmlContent,
      textContent: mail.textContent,
      replyTo: "hola@acertlio.com",
    });
    if (!res.success) {
      // Liberar la marca para reintentar mañana
      await admin.from("profiles").update({ [column]: null }).eq("id", c.id);
      console.error(`[cron/trial-emails] ${column} ${c.id}:`, res.error);
      result.failed++;
      return false;
    }
    return true;
  }

  for (const c of (ending ?? []) as Candidate[]) {
    if (withCard.has(c.id)) { result.skipped_with_card++; continue; }
    const ok = await claimAndSend(c, "trial_reminder_sent_at", () =>
      trialEndingEmail({
        fullName: c.full_name ?? "",
        trialEndsAt: c.trial_ends_at,
        mocksUsed: mocksUsed(c.id),
      })
    );
    if (ok) result.reminders++;
  }

  for (const c of (ended ?? []) as Candidate[]) {
    if (withCard.has(c.id)) { result.skipped_with_card++; continue; }
    const ok = await claimAndSend(c, "trial_ended_email_sent_at", () =>
      trialEndedEmail({ fullName: c.full_name ?? "", mocksUsed: mocksUsed(c.id) })
    );
    if (ok) result.ended++;
  }

  return NextResponse.json({ ...result, academies });
}
