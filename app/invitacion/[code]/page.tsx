import type { Metadata } from "next";
import { InviteLanding, InviteUnavailable } from "@/components/invites/invite-landing";
import { getInviteByCode, inviteStatus, normalizeInviteCode } from "@/lib/invites";

// Página privada: solo se llega con el enlace que manda Omar. No se indexa,
// no se rastrea (robots.txt + X-Robots-Tag en next.config) y no está enlazada.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Tu invitación a Acertlio" },
  description: "Invitación personal para academias.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};

type Props = { params: Promise<{ code: string }> };

export default async function InvitacionPage({ params }: Props) {
  const { code: raw } = await params;
  const code = normalizeInviteCode(raw);
  const invite = code ? await getInviteByCode(code) : null;
  const status = invite ? inviteStatus(invite) : "revoked";

  if (!invite || status !== "valid") {
    return <InviteUnavailable used={status === "used"} />;
  }
  return <InviteLanding invite={invite} />;
}
