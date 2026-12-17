"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/supabase/user";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Guarda el resultado de un ejercicio de práctica.
 * Solo se puede guardar en ejercicios que el alumno ya tiene desbloqueados
 * (la fila de practice_progress se crea al abrir el ejercicio).
 */
export async function savePracticeResultAction(
  exerciseId: string,
  score: number,
  total: number
): Promise<{ ok: boolean }> {
  const user = await getCurrentUser();
  if (!user) return { ok: false };
  if (!Number.isInteger(score) || !Number.isInteger(total) || total <= 0 || total > 100) return { ok: false };
  const safeScore = Math.max(0, Math.min(score, total));

  const admin = createAdminClient();
  const { data: row } = await admin
    .from("practice_progress")
    .select("best_score, attempts_count")
    .eq("user_id", user.id)
    .eq("exercise_id", exerciseId)
    .maybeSingle();
  if (!row) return { ok: false };

  await admin
    .from("practice_progress")
    .update({
      attempts_count: (row.attempts_count ?? 0) + 1,
      last_score: safeScore,
      best_score: Math.max(row.best_score ?? 0, safeScore),
      total,
      last_completed_at: new Date().toISOString(),
    })
    .eq("user_id", user.id)
    .eq("exercise_id", exerciseId);

  revalidatePath("/alumno/practica");
  return { ok: true };
}
