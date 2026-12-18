import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/brevo";
import { welcomeAcademyEmail } from "@/lib/email/templates";
import type { AcademyPlan } from "@/lib/supabase/types";

/**
 * Alta de una academia + su primer academy_admin, compartida por el registro
 * público (/empezar/academia) y por las invitaciones privadas (/invitacion).
 *
 * Todo en el servidor con el cliente admin:
 *  1. Validar entradas
 *  2. Crear auth.users (email confirmado)
 *  3. Crear academia, perfil academy_admin, licencias y suscripción en prueba
 *     con fecha de fin (trial_ends_at)
 *  4. Email de bienvenida (sin bloquear el alta si falla)
 *
 * Si algo falla a mitad, borra el usuario creado para dejarlo todo como estaba.
 * No inicia sesión ni redirige: eso lo hace la server action que la llama.
 */

export const SEATS_BY_PLAN: Record<AcademyPlan, number> = {
  starter: 20,
  pro: 50,
  business: 100,
  enterprise: 250,
};

export const PLAN_LABELS: Record<AcademyPlan, string> = {
  starter: "Starter",
  pro: "Pro",
  business: "Business",
  enterprise: "Enterprise",
};

export type AcademySignupInput = {
  academyName: string;
  cif: string | null;
  adminName: string;
  email: string;
  password: string;
  passwordConfirm: string;
  plan: string;
  acceptedTerms: boolean;
  trialDays: number;
  /** Datos extra que se guardan en academies.settings (p. ej. la invitación). */
  settings?: Record<string, unknown>;
};

export type AcademySignupResult =
  | { ok: true; academyId: string; email: string; trialEndsAt: string }
  | { ok: false; error: string };

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function validateAcademySignup(input: AcademySignupInput): string | null {
  if (!input.academyName || input.academyName.length < 3) {
    return "El nombre de la academia es obligatorio (mín. 3 caracteres).";
  }
  if (input.academyName.length > 120) return "El nombre de la academia es demasiado largo.";
  if (!input.adminName || input.adminName.length < 3) return "Tu nombre es obligatorio.";
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    return "Introduce un email válido.";
  }
  if (input.password.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
  if (input.password !== input.passwordConfirm) return "Las contraseñas no coinciden.";
  if (!input.acceptedTerms) return "Tienes que aceptar los términos y la política de privacidad.";
  return null;
}

export async function createAcademyAccount(
  input: AcademySignupInput
): Promise<AcademySignupResult> {
  const invalid = validateAcademySignup(input);
  if (invalid) return { ok: false, error: invalid };

  const plan = (["starter", "pro", "business"].includes(input.plan)
    ? input.plan
    : "starter") as AcademyPlan;
  const totalSeats = SEATS_BY_PLAN[plan];
  const trialEndsAt = new Date(Date.now() + input.trialDays * 24 * 60 * 60 * 1000).toISOString();

  const admin = createAdminClient();

  const { data: authData, error: authError } = await admin.auth.admin.createUser({
    email: input.email,
    password: input.password,
    email_confirm: true,
    user_metadata: { full_name: input.adminName },
  });

  if (authError || !authData.user) {
    if (authError?.message.toLowerCase().includes("already")) {
      return {
        ok: false,
        error: "Ya existe una cuenta con ese email. Inicia sesión o recupera tu contraseña.",
      };
    }
    return {
      ok: false,
      error: "No se ha podido crear tu cuenta. Revisa el email y vuelve a intentarlo.",
    };
  }

  const userId = authData.user.id;

  try {
    let slug = slugify(input.academyName);
    if (!slug) slug = "academia-" + Math.random().toString(36).slice(2, 8);
    const { data: existing } = await admin
      .from("academies")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (existing) slug = `${slug}-${Math.random().toString(36).slice(2, 6)}`;

    const { data: academy, error: academyError } = await admin
      .from("academies")
      .insert({
        name: input.academyName,
        slug,
        cif: input.cif,
        email: input.email,
        plan,
        total_seats: totalSeats,
        status: "active",
        ...(input.settings ? { settings: input.settings } : {}),
      })
      .select()
      .single();
    if (academyError || !academy) {
      throw new Error(academyError?.message || "Fallo creando la academia.");
    }

    const { error: profileError } = await admin.from("profiles").insert({
      id: userId,
      academy_id: academy.id,
      role: "academy_admin",
      email: input.email,
      full_name: input.adminName,
      is_active: true,
    });
    if (profileError) throw new Error(profileError.message);

    const licenseRows = Array.from({ length: totalSeats }, () => ({
      academy_id: academy.id,
      is_active: true,
    }));
    const { error: licensesError } = await admin.from("licenses").insert(licenseRows);
    if (licensesError) throw new Error(licensesError.message);

    const { error: subError } = await admin.from("subscriptions").insert({
      academy_id: academy.id,
      plan,
      status: "trialing",
      trial_ends_at: trialEndsAt,
    });
    if (subError) throw new Error(subError.message);

    const emailPayload = welcomeAcademyEmail({
      academyName: input.academyName,
      adminName: input.adminName,
      planName: PLAN_LABELS[plan],
      totalSeats,
      trialEndsAt,
    });
    try {
      const emailResult = await sendEmail({
        to: input.email,
        toName: input.adminName,
        subject: emailPayload.subject,
        htmlContent: emailPayload.htmlContent,
        textContent: emailPayload.textContent,
      });
      if (!emailResult.success) {
        console.error(`[signup] Email de bienvenida falló para ${input.email}: ${emailResult.error}`);
      }
    } catch (err) {
      console.error("[signup] Excepción enviando email de bienvenida:", err);
    }

    return { ok: true, academyId: academy.id, email: input.email, trialEndsAt };
  } catch (err) {
    await admin.auth.admin.deleteUser(userId).catch(() => {});
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Error al crear la academia: ${err.message}`
          : "Error inesperado al crear la academia.",
    };
  }
}
