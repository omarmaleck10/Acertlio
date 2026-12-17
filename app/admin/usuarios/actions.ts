"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export type TestAccountResult = {
  error: string | null;
  success: string | null;
  credentials?: { email: string; password: string; level: string };
};

/** Solo el superadmin puede crear o marcar cuentas de prueba. */
async function assertSuperAdmin(): Promise<string | null> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return "No autenticado.";

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || profile.role !== "super_admin" || !profile.is_active) {
    return "Solo el superadmin puede gestionar cuentas de prueba.";
  }
  return null;
}

/** Contraseña legible y fuerte: Prueba-XXXX-XXXX-XXXX (sin caracteres confusos). */
function generatePassword(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(12);
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `Prueba-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

const schema = z.object({
  full_name: z.string().trim().min(2, "Pon un nombre (mínimo 2 letras).").max(80),
  email: z.string().trim().toLowerCase().email("El email no es válido."),
  level: z.enum(["A2", "B1", "B2", "C1", "C2"]),
  password: z
    .string()
    .trim()
    .max(72)
    .refine((v) => v === "" || v.length >= 8, "La contraseña debe tener al menos 8 caracteres.")
    .optional(),
});

/**
 * Crea una cuenta de alumno de prueba: acceso ilimitado a todos los mocks y
 * niveles, sin trial, sin límite de 3 mocks, sin facturación y sin emails de
 * prueba. No pasa por el registro público, así que no le afecta el límite de
 * 3 registros por hora.
 */
export async function createTestAccountAction(
  _prev: TestAccountResult,
  formData: FormData
): Promise<TestAccountResult> {
  const denied = await assertSuperAdmin();
  if (denied) return { error: denied, success: null };

  const parsed = schema.safeParse({
    full_name: formData.get("full_name") ?? "",
    email: formData.get("email") ?? "",
    level: formData.get("level") ?? "B2",
    password: formData.get("password") ?? "",
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos no válidos.", success: null };
  }
  const { full_name, email, level } = parsed.data;
  const password = parsed.data.password || generatePassword();

  const admin = createAdminClient();

  const { data: existing } = await admin
    .from("profiles")
    .select("id")
    .eq("email", email)
    .maybeSingle();
  if (existing) {
    return {
      error: "Ya existe una cuenta con ese email. Usa otro, o márcala como prueba en la tabla.",
      success: null,
    };
  }

  const { data: created, error: authErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name, test_account: true },
  });
  if (authErr || !created?.user) {
    const raw = authErr?.message?.toLowerCase() ?? "";
    return {
      error:
        raw.includes("already") || raw.includes("registered") || raw.includes("exists")
          ? "Ya existe un usuario con ese email."
          : "No se pudo crear el usuario. Inténtalo de nuevo.",
      success: null,
    };
  }

  const { error: profErr } = await admin.from("profiles").insert({
    id: created.user.id,
    email,
    full_name,
    role: "student",
    is_individual: true,
    is_test_account: true,
    current_level: level,
    referral_source: "cuenta_de_prueba",
    trial_ends_at: null,
    trial_mocks_used: 0,
  });
  if (profErr) {
    console.error("[admin] crear cuenta de prueba:", profErr.message);
    await admin.auth.admin.deleteUser(created.user.id);
    return { error: "No se pudo crear el perfil. Inténtalo de nuevo.", success: null };
  }

  revalidatePath("/admin/usuarios");
  return {
    error: null,
    success: `Cuenta de prueba creada para ${full_name}.`,
    credentials: { email, password, level },
  };
}

/** Marca o desmarca una cuenta existente (solo alumnos) como cuenta de prueba. */
export async function setTestAccountAction(
  profileId: string,
  value: boolean
): Promise<void> {
  const denied = await assertSuperAdmin();
  if (denied) return;

  const admin = createAdminClient();
  const { data: target } = await admin
    .from("profiles")
    .select("id, role")
    .eq("id", profileId)
    .maybeSingle();
  if (!target || target.role !== "student") return;

  await admin.from("profiles").update({ is_test_account: value }).eq("id", profileId);
  revalidatePath("/admin/usuarios");
}
