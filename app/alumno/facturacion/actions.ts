"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/supabase/user";
import { createAdminClient } from "@/lib/supabase/admin";

const LEVELS = ["A2", "B1", "B2", "C1", "C2"] as const;
type Level = (typeof LEVELS)[number];

/**
 * Cambia el nivel Cambridge de un alumno individual. El precio es el mismo
 * para todos los niveles, así que no hace falta tocar la suscripción de Stripe:
 * solo el nivel del perfil (que decide qué simulacros ve) y el de la ficha
 * de suscripción.
 */
export async function changeLevelAction(level: string): Promise<{ ok: boolean; error?: string }> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Sesión caducada. Vuelve a entrar." };
  const profile = user.profile as unknown as Record<string, unknown>;
  if (profile.role !== "student" || !profile.is_individual) {
    return { ok: false, error: "Tu nivel lo gestiona tu academia." };
  }
  if (!LEVELS.includes(level as Level)) return { ok: false, error: "Nivel no válido." };

  const admin = createAdminClient();
  const { error } = await admin.from("profiles").update({ current_level: level }).eq("id", user.profile.id);
  if (error) return { ok: false, error: "No se ha podido guardar. Inténtalo de nuevo." };

  await admin
    .from("subscriptions")
    .update({ target_level: level })
    .eq("student_id", user.profile.id)
    .eq("plan_type", "individual");

  revalidatePath("/alumno", "layout");
  return { ok: true };
}
