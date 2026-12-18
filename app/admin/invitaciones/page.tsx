import { Ticket } from "lucide-react";
import { createAdminClient } from "@/lib/supabase/admin";
import { CreateInviteForm, CopyButton } from "@/components/admin/create-invite-form";
import { inviteStatus, inviteUrl, type AcademyInvite } from "@/lib/invites";
import { revokeInviteAction } from "./actions";

export const dynamic = "force-dynamic";

const STATUS: Record<string, { label: string; cls: string }> = {
  valid: { label: "Pendiente", cls: "bg-navy-50 text-navy" },
  used: { label: "Activada", cls: "bg-mint-soft text-ok" },
  expired: { label: "Caducada", cls: "bg-paper text-muted" },
  revoked: { label: "Anulada", cls: "bg-bad/10 text-bad" },
};

const fmt = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Madrid" })
    : "—";

export default async function AdminInvitacionesPage() {
  const admin = createAdminClient();
  const { data } = await admin
    .from("academy_invites")
    .select("*, academies:used_by_academy_id(name)")
    .order("created_at", { ascending: false })
    .limit(200);
  const invites = (data ?? []) as (AcademyInvite & { academies: { name: string } | null })[];

  // Fin de la prueba de las academias que ya se registraron con invitación
  const academyIds = invites.map((i) => i.used_by_academy_id).filter(Boolean) as string[];
  const trialEnds = new Map<string, string | null>();
  if (academyIds.length) {
    const { data: subs } = await admin
      .from("subscriptions")
      .select("academy_id, trial_ends_at, status")
      .in("academy_id", academyIds);
    for (const s of subs ?? []) trialEnds.set(s.academy_id as string, (s.trial_ends_at as string | null) ?? null);
  }

  return (
    <div className="max-w-6xl px-8 py-8">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-wider text-muted">Superadmin</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Invitaciones a academias</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Enlaces privados para las academias que visitas. Cada código sirve una sola vez y da la
          prueba gratis que elijas (60 días por defecto). La página no aparece en Google ni en la web.
        </p>
      </header>

      <section className="mb-8 rounded border border-rule bg-white p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-ink">
          <Ticket className="h-5 w-5 text-navy" />
          Nueva invitación
        </h2>
        <CreateInviteForm />
      </section>

      <section className="overflow-hidden rounded border border-rule bg-white">
        {invites.length === 0 ? (
          <p className="p-6 text-sm text-muted">Todavía no has creado ninguna invitación.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-rule bg-paper">
              <tr className="text-xs uppercase tracking-wider text-muted">
                <th className="px-4 py-3 text-left font-medium">Academia</th>
                <th className="px-4 py-3 text-left font-medium">Código</th>
                <th className="px-4 py-3 text-left font-medium">Plan · días</th>
                <th className="px-4 py-3 text-left font-medium">Estado</th>
                <th className="px-4 py-3 text-left font-medium">Fechas</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {invites.map((inv) => {
                const st = inviteStatus(inv);
                const s = STATUS[st];
                const trialEnd = inv.used_by_academy_id ? trialEnds.get(inv.used_by_academy_id) ?? null : null;
                return (
                  <tr key={inv.id} className="align-top hover:bg-paper">
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{inv.academy_name}</p>
                      {inv.contact_name && <p className="text-xs text-muted">{inv.contact_name}</p>}
                      {inv.academies?.name && inv.academies.name !== inv.academy_name && (
                        <p className="text-xs text-muted">Registrada como «{inv.academies.name}»</p>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-ink">{inv.code}</td>
                    <td className="px-4 py-3 text-ink">
                      {inv.plan} · {inv.trial_days} días
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${s.cls}`}>{s.label}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">
                      <p>Creada {fmt(inv.created_at)}</p>
                      {st === "valid" && <p>Caduca {inv.expires_at ? fmt(inv.expires_at) : "nunca"}</p>}
                      {inv.used_at && <p>Activada {fmt(inv.used_at)}</p>}
                      {trialEnd && <p className="font-medium text-ink">Prueba hasta {fmt(trialEnd)}</p>}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {st === "valid" && (
                        <div className="flex flex-col items-end gap-2">
                          <CopyButton text={inviteUrl(inv.code)} label="Copiar enlace" />
                          <form action={revokeInviteAction}>
                            <input type="hidden" name="id" value={inv.id} />
                            <button type="submit" className="text-xs text-bad hover:underline">
                              Anular
                            </button>
                          </form>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
