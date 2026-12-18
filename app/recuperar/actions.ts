"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { sendEmail } from "@/lib/email/brevo";
import { emailLayout } from "@/lib/email/templates/layout";
import { siteConfig } from "@/lib/site-config";

export type RecoverState = { sent: boolean; error: string | null };

/**
 * Paso 1: el usuario pide recuperar la contraseña.
 * Generamos un enlace de recuperación con Supabase (sin que Supabase envíe
 * su email) y lo mandamos nosotros por Brevo con la plantilla de marca.
 * Respuesta siempre genérica: no revelamos si el email tiene cuenta.
 */
export async function requestPasswordResetAction(
  _prev: RecoverState,
  formData: FormData,
): Promise<RecoverState> {
  if (String(formData.get("website") ?? "")) return { sent: true, error: null }; // bots
  const parsed = z.string().trim().toLowerCase().email().max(200).safeParse(formData.get("email"));
  if (!parsed.success) return { sent: false, error: "Escribe un email válido." };
  const email = parsed.data;

  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.generateLink({ type: "recovery", email });

  if (!error && data?.properties?.hashed_token) {
    const url =
      `${siteConfig.url}/recuperar/nueva?token_hash=${encodeURIComponent(data.properties.hashed_token)}` +
      `&type=recovery`;
    const html = emailLayout({
      title: "Crea una contraseña nueva",
      previewText: "Enlace para cambiar tu contraseña de Acertlio",
      content: `
        <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#071F44;">Crea una contraseña nueva</h1>
        <p style="margin:0 0 12px;font-size:15px;line-height:1.6;">Hemos recibido una petición para cambiar la contraseña de tu cuenta de Acertlio.</p>
        <p style="margin:0;font-size:15px;line-height:1.6;">Pulsa el botón y elige una contraseña nueva. El enlace caduca en 1 hora y solo sirve una vez.</p>`,
      ctaLabel: "Crear contraseña nueva",
      ctaUrl: url,
      footerNote: "Si no has sido tú, ignora este email: tu contraseña no cambia.",
    });
    const res = await sendEmail({
      to: email,
      subject: "Crea una contraseña nueva para Acertlio",
      htmlContent: html,
      textContent: `Para crear una contraseña nueva entra en este enlace (caduca en 1 hora): ${url}\n\nSi no has sido tú, ignora este email.`,
    });
    if (!res.success) console.error("[recuperar] email no enviado:", res.error);
  } else if (error && !/not.*found|no user/i.test(error.message)) {
    console.error("[recuperar] generateLink:", error.message);
  }

  return { sent: true, error: null };
}

export type NewPasswordState = { error: string | null };

/**
 * Paso 2: el usuario llega con el enlace y escribe la nueva contraseña.
 * El token se canjea aquí (no al abrir el enlace), así que los antivirus del
 * correo que "visitan" el enlace no lo gastan.
 */
export async function setNewPasswordAction(
  _prev: NewPasswordState,
  formData: FormData,
): Promise<NewPasswordState> {
  const tokenHash = String(formData.get("token_hash") ?? "");
  const password = String(formData.get("password") ?? "");
  const password2 = String(formData.get("password2") ?? "");

  if (!tokenHash) return { error: "El enlace no es válido. Pide uno nuevo." };
  if (password.length < 8) return { error: "La contraseña debe tener al menos 8 caracteres." };
  if (password !== password2) return { error: "Las contraseñas no coinciden." };

  const supabase = createClient();
  const { error: verifyError } = await supabase.auth.verifyOtp({ type: "recovery", token_hash: tokenHash });
  if (verifyError) {
    return { error: "El enlace ha caducado o ya se ha usado. Pide uno nuevo desde «¿Olvidaste tu contraseña?»." };
  }
  const { error: updateError } = await supabase.auth.updateUser({ password });
  if (updateError) {
    const weak = /weak|pwned|leaked|compromised/i.test(updateError.message);
    return {
      error: weak
        ? "Esa contraseña aparece en filtraciones conocidas. Elige otra distinta."
        : "No se ha podido guardar la contraseña. Inténtalo de nuevo.",
    };
  }
  await supabase.auth.signOut();
  redirect("/login?reset=1");
}
