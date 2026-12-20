import { createAdminClient } from "@/lib/supabase/admin";

/**
 * ¿Puede la gente de esta academia (director, profesores, alumnos) usar
 * Acertlio ahora mismo?
 *
 * Se bloquea cuando:
 *   - la academia está dada de baja (academies.status = 'cancelled' o 'paused'), o
 *   - su prueba gratis ha terminado (trial_ends_at en el pasado) y no tiene
 *     suscripción de pago (sin stripe_subscription_id). Así el acceso se corta
 *     a la hora exacta, aunque el cron diario aún no haya pasado.
 *
 * Las academias antiguas sin fecha de fin de prueba (trial_ends_at null) no se
 * bloquean.
 */
export type AcademyAccess = {
  blocked: boolean;
  academyName: string | null;
  trialEndsAt: string | null;
};

export async function getAcademyAccess(academyId: string | null | undefined): Promise<AcademyAccess> {
  if (!academyId) return { blocked: false, academyName: null, trialEndsAt: null };

  const admin = createAdminClient();
  const [{ data: academy }, { data: sub }] = await Promise.all([
    admin.from("academies").select("name, status").eq("id", academyId).maybeSingle(),
    admin
      .from("subscriptions")
      .select("status, trial_ends_at, stripe_subscription_id")
      .eq("academy_id", academyId)
      .maybeSingle(),
  ]);

  const academyName = (academy?.name as string | undefined) ?? null;
  const trialEndsAt = (sub?.trial_ends_at as string | null | undefined) ?? null;

  if (academy && (academy.status === "cancelled" || academy.status === "paused")) {
    return { blocked: true, academyName, trialEndsAt };
  }

  const trialOver =
    sub?.status === "trialing" &&
    !sub.stripe_subscription_id &&
    trialEndsAt !== null &&
    new Date(trialEndsAt).getTime() <= Date.now();

  return { blocked: trialOver, academyName, trialEndsAt };
}
