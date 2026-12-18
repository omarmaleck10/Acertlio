"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAcademyAccount } from "@/lib/academies/create-academy";
import { TRIAL_DAYS_ACADEMY } from "@/lib/stripe/plans";

export type SignUpAcademyResult = {
  error: string | null;
};

/**
 * Registro público de una academia (/empezar/academia): prueba de
 * TRIAL_DAYS_ACADEMY días, sin tarjeta. La lógica de alta está en
 * lib/academies/create-academy.ts, compartida con las invitaciones.
 */
export async function signUpAcademyAction(
  _prev: SignUpAcademyResult,
  formData: FormData
): Promise<SignUpAcademyResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const result = await createAcademyAccount({
    academyName: String(formData.get("academyName") ?? "").trim(),
    cif: String(formData.get("cif") ?? "").trim() || null,
    adminName: String(formData.get("adminName") ?? "").trim(),
    email,
    password,
    passwordConfirm: String(formData.get("passwordConfirm") ?? ""),
    plan: String(formData.get("plan") ?? "starter"),
    acceptedTerms: formData.get("acceptTerms") === "on",
    trialDays: TRIAL_DAYS_ACADEMY,
  });
  if (!result.ok) return { error: result.error };

  const supabase = createClient();
  await supabase.auth.signInWithPassword({ email, password });

  revalidatePath("/", "layout");
  redirect("/academia");
}
