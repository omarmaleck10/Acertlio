import { randomBytes } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import type { AcademyPlan } from "@/lib/supabase/types";

/**
 * Invitaciones privadas para academias seleccionadas (tabla academy_invites).
 * Solo se leen y escriben desde el servidor con el cliente admin.
 */

export type AcademyInvite = {
  id: string;
  code: string;
  academy_name: string;
  contact_name: string | null;
  contact_email: string | null;
  personal_message: string | null;
  plan: AcademyPlan;
  trial_days: number;
  expires_at: string | null;
  created_at: string;
  used_at: string | null;
  used_by_academy_id: string | null;
  revoked_at: string | null;
};

export type InviteStatus = "valid" | "used" | "expired" | "revoked";

// Sin 0/O, 1/I/L para que se pueda dictar o copiar a mano sin errores.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/** ACERT-XXXX-XXXX: 8 caracteres de 31 símbolos (~40 bits), imposible de adivinar. */
export function generateInviteCode(): string {
  const bytes = randomBytes(8);
  const chars = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
  return `ACERT-${chars.slice(0, 4)}-${chars.slice(4, 8)}`;
}

/** Normaliza lo que llega por la URL: mayúsculas y solo el formato esperado. */
export function normalizeInviteCode(raw: string): string | null {
  const code = decodeURIComponent(raw).trim().toUpperCase();
  return /^ACERT-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code) ? code : null;
}

export function inviteStatus(invite: AcademyInvite, now = Date.now()): InviteStatus {
  if (invite.revoked_at) return "revoked";
  if (invite.used_at) return "used";
  if (invite.expires_at && new Date(invite.expires_at).getTime() <= now) return "expired";
  return "valid";
}

export async function getInviteByCode(code: string): Promise<AcademyInvite | null> {
  const admin = createAdminClient();
  const { data } = await admin
    .from("academy_invites")
    .select("*")
    .eq("code", code)
    .maybeSingle();
  return (data as AcademyInvite | null) ?? null;
}

/**
 * Reserva el código de forma atómica: solo una petición puede pasar used_at de
 * null a una fecha. Devuelve la invitación reservada o null si ya no se puede usar.
 */
export async function claimInvite(code: string): Promise<AcademyInvite | null> {
  const admin = createAdminClient();
  const nowIso = new Date().toISOString();
  const { data } = await admin
    .from("academy_invites")
    .update({ used_at: nowIso })
    .eq("code", code)
    .is("used_at", null)
    .is("revoked_at", null)
    .or(`expires_at.is.null,expires_at.gt.${nowIso}`)
    .select("*")
    .maybeSingle();
  return (data as AcademyInvite | null) ?? null;
}

/** Libera un código reservado si el alta ha fallado después de reservarlo. */
export async function releaseInvite(id: string): Promise<void> {
  const admin = createAdminClient();
  await admin
    .from("academy_invites")
    .update({ used_at: null })
    .eq("id", id)
    .is("used_by_academy_id", null);
}

export async function markInviteUsedBy(id: string, academyId: string): Promise<void> {
  const admin = createAdminClient();
  await admin.from("academy_invites").update({ used_by_academy_id: academyId }).eq("id", id);
}

export function inviteUrl(code: string, base = "https://acertlio.com"): string {
  return `${base}/invitacion/${code}`;
}
