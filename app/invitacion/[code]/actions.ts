"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  createAcademyAccount,
  validateAcademySignup,
  type AcademySignupInput,
} from "@/lib/academies/create-academy";
import { claimInvite, markInviteUsedBy, normalizeInviteCode, releaseInvite } from "@/lib/invites";

export type RedeemInviteResult = { error: string | null };

/**
 * Alta de una academia desde una invitación privada. El código se reserva de
 * forma atómica antes de crear la cuenta (un solo uso) y se libera si el alta
 * falla, para que la academia pueda reintentarlo.
 */
export async function redeemInviteAction(
  _prev: RedeemInviteResult,
  formData: FormData
): Promise<RedeemInviteResult> {
  const code = normalizeInviteCode(String(formData.get("code") ?? ""));
  if (!code) return { error: "La invitación no es válida." };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const base: Omit<AcademySignupInput, "trialDays"> = {
    academyName: String(formData.get("academyName") ?? "").trim(),
    cif: String(formData.get("cif") ?? "").trim() || null,
    adminName: String(formData.get("adminName") ?? "").trim(),
    email,
    password,
    passwordConfirm: String(formData.get("passwordConfirm") ?? ""),
    plan: String(formData.get("plan") ?? "pro"),
    acceptedTerms: formData.get("acceptTerms") === "on",
  };

  // Validar antes de gastar el código.
  const invalid = validateAcademySignup({ ...base, trialDays: 1 });
  if (invalid) return { error: invalid };

  const invite = await claimInvite(code);
  if (!invite) {
    return {
      error: "Esta invitación ya se ha usado o ha caducado. Escríbenos a hola@acertlio.com y lo vemos.",
    };
  }

  const result = await createAcademyAccount({
    ...base,
    trialDays: invite.trial_days,
    settings: { invite_code: invite.code, invited: true },
  });

  if (!result.ok) {
    await releaseInvite(invite.id);
    return { error: result.error };
  }

  await markInviteUsedBy(invite.id, result.academyId);

  const supabase = createClient();
  await supabase.auth.signInWithPassword({ email, password });

  revalidatePath("/", "layout");
  redirect("/academia");
}
