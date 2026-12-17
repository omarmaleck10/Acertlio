import { createAdminClient } from "@/lib/supabase/admin";
import { getIndividualStatus } from "@/lib/individual/trial";
import { FREE_PRACTICE_LIMIT } from "./parts";

export interface PracticeAccess {
  unlimited: boolean;
  used: number;           // ejercicios distintos abiertos
  limit: number;
  remaining: number | null; // null = ilimitado
  reason: "paid" | "test" | "academy" | "staff" | "free";
}

type ProfileLike = {
  id: string;
  role: string;
  is_individual?: boolean | null;
  is_test_account?: boolean | null;
  trial_ends_at?: string | null;
  current_level?: string | null;
};

/**
 * Plan de pago (o cuenta de prueba, o alumno de academia): ilimitado.
 * Plan gratis (prueba o sin suscripción): hasta 20 ejercicios distintos.
 */
export async function getPracticeAccess(profile: ProfileLike): Promise<PracticeAccess> {
  const admin = createAdminClient();
  const { count } = await admin
    .from("practice_progress")
    .select("exercise_id", { count: "exact", head: true })
    .eq("user_id", profile.id);
  const used = count ?? 0;

  const unlimited = (reason: PracticeAccess["reason"]): PracticeAccess => ({
    unlimited: true, used, limit: FREE_PRACTICE_LIMIT, remaining: null, reason,
  });

  if (profile.role !== "student") return unlimited("staff");
  if (profile.is_test_account) return unlimited("test");
  if (!profile.is_individual) return unlimited("academy");

  const status = await getIndividualStatus({
    id: profile.id,
    is_individual: true,
    trial_ends_at: profile.trial_ends_at ?? null,
    current_level: profile.current_level ?? null,
  });
  if (status.status === "active") return unlimited("paid");

  return {
    unlimited: false,
    used,
    limit: FREE_PRACTICE_LIMIT,
    remaining: Math.max(0, FREE_PRACTICE_LIMIT - used),
    reason: "free",
  };
}
