import { redirect } from "next/navigation";
import { CheckCircle2, Sparkles, AlertTriangle, CreditCard } from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/user";
import { createAdminClient } from "@/lib/supabase/admin";
import { INDIVIDUAL_PLAN } from "@/lib/stripe/plans";
import { BillingPortalButton } from "@/components/academia/billing-portal-button";
import ActivateButton from "@/components/billing/ActivateButton";
import { LevelSelector } from "@/components/billing/level-selector";

export const dynamic = "force-dynamic";

const DAY_MS = 24 * 60 * 60 * 1000;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function AlumnoFacturacionPage(
  props: {
    searchParams: Promise<{ activated?: string; cancelled?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const admin = createAdminClient();

  if ((user.profile as unknown as Record<string, unknown>).is_test_account) {
    return (
      <div className="px-8 py-8 max-w-3xl">
        <h1 className="text-2xl font-semibold text-ink">Facturación</h1>
        <div className="mt-6 rounded-lg border border-rule bg-white p-6">
          <p className="flex items-center gap-2 font-semibold text-navy">
            <Sparkles className="h-4 w-4" /> Cuenta de prueba
          </p>
          <p className="mt-2 text-sm text-muted">
            Esta cuenta tiene acceso ilimitado a todos los simulacros y niveles.
            No hay prueba que caduque ni nada que pagar.
          </p>
        </div>
      </div>
    );
  }

  const { data: sub } = await admin
    .from("subscriptions")
    .select(
      "id, status, billing_interval, trial_ends_at, current_period_end, stripe_subscription_id, target_level, cancel_at_period_end"
    )
    .eq("student_id", user.profile.id)
    .eq("plan_type", "individual")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!sub) {
    return (
      <div className="px-8 py-8 max-w-3xl">
        <h1 className="text-2xl font-semibold text-ink">Facturación</h1>
        <p className="mt-3 text-sm text-muted">
          Tu acceso lo gestiona tu academia, o no encontramos una suscripción
          individual. Si crees que es un error, escríbenos a hola@acertlio.com.
        </p>
      </div>
    );
  }

  const hasCard = Boolean(sub.stripe_subscription_id);
  const trialEndMs = sub.trial_ends_at ? new Date(sub.trial_ends_at).getTime() : 0;
  const daysLeft = Math.max(0, Math.ceil((trialEndMs - Date.now()) / DAY_MS));
  const inTrial = sub.status === "trialing" && trialEndMs > Date.now();
  const trialOverNoCard = !hasCard && !inTrial && sub.status !== "cancelled";

  const interval = sub.billing_interval === "yearly" ? "yearly" : "monthly";
  const plan = INDIVIDUAL_PLAN[interval];
  const priceLabel =
    interval === "yearly"
      ? `${plan.price.toFixed(2).replace(".", ",")} € /año + IVA`
      : `${plan.price.toFixed(2).replace(".", ",")} € /mes + IVA`;

  return (
    <div className="px-8 py-8 max-w-3xl">
      <p className="text-xs font-medium uppercase tracking-wider text-muted">Mi plan</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Plan, nivel y pagos</h1>
      <p className="mt-2 text-sm text-muted">
        Gestiona tu suscripción individual de Acertlio.
      </p>

      {searchParams.activated && (
        <div className="mt-6 flex items-start gap-2 rounded border border-ok/30 bg-ok/5 px-4 py-3 text-sm text-ink">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-ok" />
          <span>
            Tarjeta añadida. {inTrial ? "No se te cobrará nada hasta que termine tu prueba." : "Tu suscripción está activa."}
          </span>
        </div>
      )}
      {searchParams.cancelled && (
        <div className="mt-6 rounded border border-rule bg-white px-4 py-3 text-sm text-muted">
          No se ha añadido ninguna tarjeta.
        </div>
      )}

      <section className="mt-8 rounded border border-rule bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Plan actual</p>
            <h2 className="mt-1 text-2xl font-semibold text-ink">
              Individual{sub.target_level ? ` · ${sub.target_level}` : ""}
            </h2>
            <p className="mt-1 text-sm text-muted">{priceLabel}</p>
          </div>
          {inTrial && (
            <span className="inline-flex items-center gap-1 rounded-full border border-navy/20 bg-navy-50 px-3 py-1 text-xs font-medium text-navy">
              <Sparkles className="h-3.5 w-3.5" /> En prueba
            </span>
          )}
        </div>

        {inTrial && (
          <div className="mt-6 rounded border border-saffron/30 bg-saffron/5 p-4 text-sm text-ink">
            <p className="font-medium">
              Tu prueba gratuita termina el {formatDate(sub.trial_ends_at!)} ({daysLeft}{" "}
              {daysLeft === 1 ? "día" : "días"}).
            </p>
            <p className="mt-1 text-muted">
              {hasCard
                ? "Ya tienes una tarjeta añadida. El primer cobro se hará cuando termine la prueba."
                : "Si quieres seguir después, añade una tarjeta cuando quieras. No se cobra nada hasta que termine la prueba."}
            </p>
          </div>
        )}

        {trialOverNoCard && (
          <div className="mt-6 flex items-start gap-2 rounded border border-bad/30 bg-bad/5 p-4 text-sm text-ink">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-bad" />
            <span>
              Tu prueba gratuita ha terminado. Añade una tarjeta para seguir haciendo simulacros.
            </span>
          </div>
        )}

        <div className="mt-6 border-t border-rule pt-6">
          {hasCard ? (
            <BillingPortalButton />
          ) : (
            <ActivateButton />
          )}
          <p className="mt-3 text-xs text-muted">
            {hasCard
              ? "Desde el portal puedes cambiar la tarjeta, ver facturas o cancelar."
              : "El pago lo procesa Stripe. Acertlio no ve ni guarda los datos de tu tarjeta."}
          </p>
        </div>
      </section>

      <section className="mt-6 rounded-lg border border-rule bg-white p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">Tu nivel</p>
        <h2 className="mt-1 text-xl font-semibold text-ink">¿Qué examen preparas?</h2>
        <p className="mt-1 text-sm text-muted">
          Ves los simulacros y ejercicios de este nivel. Puedes cambiarlo cuando quieras: el precio es
          el mismo para todos los niveles y no pierdes tu historial.
        </p>
        <LevelSelector current={(user.profile as unknown as { current_level?: string | null }).current_level ?? null} />
      </section>


      {!hasCard && (
        <p className="mt-6 flex items-center gap-2 text-xs text-muted">
          <CreditCard className="h-3.5 w-3.5" />
          Sin permanencia: si no añades tarjeta, la prueba simplemente termina.
        </p>
      )}
    </div>
  );
}
