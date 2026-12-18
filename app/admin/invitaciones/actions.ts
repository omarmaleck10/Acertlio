"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateInviteCode, inviteUrl } from "@/lib/invites";

export type CreateInviteResult = {
  error: string | null;
  code?: string;
  link?: string;
  academyName?: string;
  contactName?: string | null;
  trialDays?: number;
};

/** Solo el superadmin gestiona invitaciones. Devuelve su id o un error. */
async function requireSuperAdmin(): Promise<{ id: string } | { error: string }> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "No autenticado." };
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile || profile.role !== "super_admin" || !profile.is_active) {
    return { error: "Solo el superadmin puede gestionar invitaciones." };
  }
  return { id: user.id };
}

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => (v === "" ? null : v));

const schema = z.object({
  academy_name: z.string().trim().min(2, "Pon el nombre de la academia.").max(120),
  contact_name: optionalText(80),
  contact_email: z
    .string()
    .trim()
    .toLowerCase()
    .max(160)
    .refine((v) => v === "" || z.email().safeParse(v).success, "El email no es válido.")
    .transform((v) => (v === "" ? null : v)),
  personal_message: optionalText(600),
  plan: z.enum(["starter", "pro", "business"]),
  trial_days: z.coerce.number().int().min(1, "Mínimo 1 día.").max(365, "Máximo 365 días."),
  expires_in_days: z.coerce.number().int().min(0).max(365),
});

export async function createInviteAction(
  _prev: CreateInviteResult,
  formData: FormData
): Promise<CreateInviteResult> {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return { error: auth.error };

  const parsed = schema.safeParse({
    academy_name: formData.get("academy_name") ?? "",
    contact_name: formData.get("contact_name") ?? "",
    contact_email: formData.get("contact_email") ?? "",
    personal_message: formData.get("personal_message") ?? "",
    plan: formData.get("plan") ?? "pro",
    trial_days: formData.get("trial_days") ?? 60,
    expires_in_days: formData.get("expires_in_days") ?? 60,
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Datos no válidos." };
  const v = parsed.data;

  const expiresAt =
    v.expires_in_days > 0
      ? new Date(Date.now() + v.expires_in_days * 24 * 60 * 60 * 1000).toISOString()
      : null;

  const admin = createAdminClient();
  for (let attempt = 0; attempt < 3; attempt++) {
    const code = generateInviteCode();
    const { error } = await admin.from("academy_invites").insert({
      code,
      academy_name: v.academy_name,
      contact_name: v.contact_name,
      contact_email: v.contact_email,
      personal_message: v.personal_message,
      plan: v.plan,
      trial_days: v.trial_days,
      expires_at: expiresAt,
      created_by: auth.id,
    });
    if (!error) {
      revalidatePath("/admin/invitaciones");
      return {
        error: null,
        code,
        link: inviteUrl(code),
        academyName: v.academy_name,
        contactName: v.contact_name,
        trialDays: v.trial_days,
      };
    }
    if (!error.message.toLowerCase().includes("duplicate")) {
      return { error: `No se pudo crear la invitación: ${error.message}` };
    }
  }
  return { error: "No se pudo generar un código único. Inténtalo de nuevo." };
}

export async function revokeInviteAction(formData: FormData): Promise<void> {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return;
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(id)) return;
  const admin = createAdminClient();
  await admin
    .from("academy_invites")
    .update({ revoked_at: new Date().toISOString() })
    .eq("id", id)
    .is("used_at", null);
  revalidatePath("/admin/invitaciones");
}
