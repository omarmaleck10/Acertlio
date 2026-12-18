"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { sendEmail } from "@/lib/email/brevo";
import { escapeHtml } from "@/lib/email/templates/layout";

export type ContactState = { ok: boolean; error: string | null };

export const CONTACT_TOPICS = {
  demo: "Quiero una demo para mi academia",
  enterprise: "Plan Enterprise (más de 100 alumnos)",
  alumno: "Soy alumno y tengo una duda",
  otro: "Otra consulta",
} as const;

const Schema = z.object({
  topic: z.enum(Object.keys(CONTACT_TOPICS) as [keyof typeof CONTACT_TOPICS, ...(keyof typeof CONTACT_TOPICS)[]]),
  name: z.string().trim().min(2, "Escribe tu nombre.").max(120),
  academy: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().toLowerCase().email("Escribe un email válido.").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  size: z.string().trim().max(40).optional().default(""),
  message: z.string().trim().max(4000).optional().default(""),
});

// Límite sencillo en memoria por IP (por instancia): 5 envíos / 10 min.
const hits = new Map<string, number[]>();

export async function sendContactAction(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (String(formData.get("website") ?? "")) return { ok: true, error: null }; // bots

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return { ok: false, error: "Has enviado varios mensajes seguidos. Prueba en unos minutos." };
  hits.set(ip, [...recent, now]);

  const parsed = Schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Revisa los datos." };
  const d = parsed.data;

  const rows: [string, string][] = [
    ["Asunto", CONTACT_TOPICS[d.topic]],
    ["Nombre", d.name],
    ["Academia", d.academy],
    ["Email", d.email],
    ["Teléfono / WhatsApp", d.phone],
    ["Alumnos Cambridge al año", d.size],
  ].filter(([, v]) => v) as [string, string][];

  const html =
    `<h2 style="font-family:Arial,sans-serif;color:#071F44;">Nuevo mensaje desde acertlio.com/contacto</h2>` +
    `<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse;">` +
    rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5B6B82;">${k}</td><td style="padding:4px 0;"><strong>${escapeHtml(v)}</strong></td></tr>`).join("") +
    `</table>` +
    (d.message ? `<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;margin-top:16px;">${escapeHtml(d.message)}</p>` : "");

  const res = await sendEmail({
    to: "hola@acertlio.com",
    toName: "Acertlio",
    subject: `[Contacto] ${CONTACT_TOPICS[d.topic]} — ${d.name}${d.academy ? ` (${d.academy})` : ""}`,
    htmlContent: html,
    textContent: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (d.message ? `\n\n${d.message}` : ""),
    replyTo: d.email,
  });
  if (!res.success) {
    console.error("[contacto] no enviado:", res.error);
    return { ok: false, error: "No hemos podido enviar el mensaje. Escríbenos a hola@acertlio.com." };
  }
  return { ok: true, error: null };
}
