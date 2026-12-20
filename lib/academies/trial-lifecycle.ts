import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/brevo";
import {
  academyTrialReminderEmail,
  academyTrialEndedEmail,
  academyTrialInternalEmail,
} from "@/lib/email/templates/academy-trial";
import { PLAN_LABELS } from "@/lib/academies/create-academy";
import type { AcademyPlan } from "@/lib/supabase/types";

/**
 * Ciclo de fin de prueba de las academias (lo llama el cron diario).
 *
 * Regla de Omar (20-12-2026): dos semanas antes del final se pregunta a la
 * academia si quiere renovar; si no reacciona, al terminar el plazo se da de
 * baja.
 *
 *   1. Recordatorio: cuando quedan 14 días o menos. Si la prueba es corta
 *      (p. ej. 14 días), cuando queda la mitad, para no avisar el mismo día del alta.
 *   2. Último aviso: cuando quedan 3 días o menos.
 *   3. Baja: la prueba ha terminado → subscriptions.status = 'cancelled',
 *      academies.status = 'cancelled', email a la academia.
 *
 * Solo academias en prueba (status 'trialing'), con fecha de fin y sin
 * suscripción de pago. Cada paso se marca antes de enviar con una
 * actualización condicional, así una ejecución repetida no duplica.
 * A hola@acertlio.com le llega una copia de cada paso para hacer seguimiento.
 */

const DAY = 24 * 60 * 60 * 1000;
const FIRST_WINDOW_MS = 14 * DAY;
const LAST_WINDOW_MS = 3 * DAY;
const INTERNAL_EMAIL = "hola@acertlio.com";

type SubRow = {
  id: string;
  academy_id: string;
  plan: AcademyPlan;
  created_at: string;
  trial_ends_at: string;
  trial_reminder_sent_at: string | null;
  trial_last_reminder_sent_at: string | null;
  trial_expired_at: string | null;
};

export type AcademyTrialResult = {
  reminders: number;
  last_reminders: number;
  expired: number;
  failed: number;
};

export async function runAcademyTrialLifecycle(now = Date.now()): Promise<AcademyTrialResult> {
  const admin = createAdminClient();
  const result: AcademyTrialResult = { reminders: 0, last_reminders: 0, expired: 0, failed: 0 };

  const { data: rows, error } = await admin
    .from("subscriptions")
    .select(
      "id, academy_id, plan, created_at, trial_ends_at, trial_reminder_sent_at, trial_last_reminder_sent_at, trial_expired_at"
    )
    .not("academy_id", "is", null)
    .eq("status", "trialing")
    .is("stripe_subscription_id", null)
    .is("trial_expired_at", null)
    .not("trial_ends_at", "is", null)
    .lte("trial_ends_at", new Date(now + FIRST_WINDOW_MS).toISOString())
    .limit(200);

  if (error) {
    console.error("[academy-trial] consulta:", error.message);
    return result;
  }

  for (const sub of (rows ?? []) as SubRow[]) {
    const ends = new Date(sub.trial_ends_at).getTime();
    const started = new Date(sub.created_at).getTime();
    const left = ends - now;
    const firstWindow = Math.min(FIRST_WINDOW_MS, Math.max((ends - started) / 2, LAST_WINDOW_MS));

    let step: "reminder" | "last" | "ended" | null = null;
    if (left <= 0) step = "ended";
    else if (left <= LAST_WINDOW_MS && !sub.trial_last_reminder_sent_at) step = "last";
    else if (left <= firstWindow && !sub.trial_reminder_sent_at && !sub.trial_last_reminder_sent_at)
      step = "reminder";
    if (!step) continue;

    const column =
      step === "ended"
        ? "trial_expired_at"
        : step === "last"
          ? "trial_last_reminder_sent_at"
          : "trial_reminder_sent_at";

    // Marcar primero, de forma condicional
    const { data: claimed } = await admin
      .from("subscriptions")
      .update({ [column]: new Date(now).toISOString() })
      .eq("id", sub.id)
      .is(column, null)
      .eq("status", "trialing")
      .select("id");
    if (!claimed || claimed.length === 0) continue;

    // Datos para el email
    const [{ data: academy }, { data: admins }, { count: students }] = await Promise.all([
      admin.from("academies").select("name, email").eq("id", sub.academy_id).maybeSingle(),
      admin
        .from("profiles")
        .select("email, full_name")
        .eq("academy_id", sub.academy_id)
        .eq("role", "academy_admin")
        .eq("is_active", true)
        .limit(1),
      admin
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("academy_id", sub.academy_id)
        .eq("role", "student")
        .eq("is_active", true),
    ]);

    const to = (admins?.[0]?.email as string | undefined) ?? (academy?.email as string | undefined);
    const params = {
      adminName: (admins?.[0]?.full_name as string | undefined) ?? "",
      academyName: (academy?.name as string | undefined) ?? "tu academia",
      planName: PLAN_LABELS[sub.plan] ?? sub.plan,
      trialEndsAt: sub.trial_ends_at,
      studentCount: students ?? 0,
    };

    if (step === "ended") {
      await admin.from("subscriptions").update({ status: "cancelled" }).eq("id", sub.id);
      await admin.from("academies").update({ status: "cancelled" }).eq("id", sub.academy_id);
    }

    if (!to) {
      console.error(`[academy-trial] ${sub.academy_id} sin email de contacto`);
      if (step === "ended") result.expired++;
      continue;
    }

    const mail =
      step === "ended"
        ? academyTrialEndedEmail(params)
        : academyTrialReminderEmail({ ...params, last: step === "last" });

    const res = await sendEmail({
      to,
      toName: params.adminName || undefined,
      subject: mail.subject,
      htmlContent: mail.htmlContent,
      textContent: mail.textContent,
      replyTo: INTERNAL_EMAIL,
    });

    if (!res.success) {
      console.error(`[academy-trial] ${step} ${sub.academy_id}:`, res.error);
      // Los avisos se reintentan mañana; la baja se queda hecha.
      if (step !== "ended") {
        await admin.from("subscriptions").update({ [column]: null }).eq("id", sub.id);
      }
      result.failed++;
      if (step === "ended") result.expired++;
      continue;
    }

    if (step === "ended") result.expired++;
    else if (step === "last") result.last_reminders++;
    else result.reminders++;

    const internal = academyTrialInternalEmail({ ...params, event: step, adminEmail: to });
    await sendEmail({
      to: INTERNAL_EMAIL,
      subject: internal.subject,
      htmlContent: internal.htmlContent,
      textContent: internal.textContent,
    }).catch(() => undefined);
  }

  return result;
}
