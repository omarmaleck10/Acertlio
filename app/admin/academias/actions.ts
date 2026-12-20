"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Acciones del superadmin sobre una academia, para cuando responden al aviso
 * de fin de prueba:
 *   - "extend": alarga la prueba 30 días desde hoy (y reinicia los avisos)
 *   - "active": la deja activa como cliente (pago acordado fuera de Stripe)
 *   - "cancel": la da de baja ya
 */

async function isSuperAdmin(): Promise<boolean> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", user.id)
    .maybeSingle();
  return Boolean(profile && profile.role === "super_admin" && profile.is_active);
}

export async function setAcademyAccessAction(formData: FormData): Promise<void> {
  if (!(await isSuperAdmin())) return;

  const id = String(formData.get("academy_id") ?? "");
  const mode = String(formData.get("mode") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(id) || !["extend", "active", "cancel"].includes(mode)) return;

  const admin = createAdminClient();

  if (mode === "cancel") {
    await admin.from("subscriptions").update({ status: "cancelled" }).eq("academy_id", id);
    await admin.from("academies").update({ status: "cancelled" }).eq("id", id);
  } else {
    const resetMarks = {
      trial_reminder_sent_at: null,
      trial_last_reminder_sent_at: null,
      trial_expired_at: null,
    };
    const update =
      mode === "extend"
        ? {
            status: "trialing",
            trial_ends_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            ...resetMarks,
          }
        : { status: "active", ...resetMarks };

    const { data: existing } = await admin
      .from("subscriptions")
      .select("id, plan")
      .eq("academy_id", id)
      .maybeSingle();

    if (existing) {
      await admin.from("subscriptions").update(update).eq("id", existing.id);
    } else {
      const { data: academy } = await admin.from("academies").select("plan").eq("id", id).maybeSingle();
      await admin
        .from("subscriptions")
        .insert({ academy_id: id, plan: academy?.plan ?? "starter", ...update });
    }
    await admin.from("academies").update({ status: "active" }).eq("id", id);
  }

  revalidatePath("/admin/academias");
}
