/**
 * /alumno/facturacion
 *
 * Panel de facturación del alumno individual.
 * Usa @supabase/ssr (no @supabase/auth-helpers-nextjs que está deprecated).
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import ActivateButton from "@/components/billing/ActivateButton";

export const dynamic = "force-dynamic";

export default async function FacturacionAlumnoPage({
  searchParams,
}: {
  searchParams: { activated?: string; cancelled?: string };
}) {
  const cookieStore = cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch {
            /* Server Component: ignorado */
          }
        },
        remove(name: string, options: any) {
          try {
            cookieStore.set({ name, value: "", ...options });
          } catch {
            /* Server Component: ignorado */
          }
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: sub } = await supabase
    .from("subscriptions")
    .select(
      "id, plan, plan_type, status, billing_interval, trial_ends_at, current_period_end, stripe_subscription_id, stripe_customer_id, target_level, cancel_at_period_end"
    )
    .eq("student_id", user.id)
    .eq("plan_type", "individual")
    .maybeSingle();

  if (!sub) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-bold text-ink">Facturación</h1>
        <p className="mt-4 text-muted">
          No encontramos ninguna suscripción individual activa para tu cuenta.
        </p>
      </main>
    );
  }

  const trialEndMs = sub.trial_ends_at
    ? new Date(sub.trial_ends_at).getTime()
    : 0;
  const daysLeft = Math.max(
    0,
    Math.ceil((trialEndMs - Date.now()) / (24 * 60 * 60 * 1000))
  );
  const inTrial = sub.status === "trialing" && daysLeft > 0;
  const hasStripe = Boolean(sub.stripe_subscription_id);

  const monthlyPrice =
    sub.billing_interval === "yearly" ? "149,50 € /año" : "14,95 € /mes";

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-bold uppercase tracking-wider text-saffron">
        Facturación
      </p>
      <h1 className="mt-2 text-3xl font-bold text-ink">Plan y pagos</h1>
      <p className="mt-2 text-muted">
        Gestiona tu suscripción individual Cambridge Computer-Based.
      </p>

      {searchParams.activated && (
        <div className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          ✅ ¡Hecho! Tu método de pago está añadido. Seguirás sin pagar hasta el
          final del trial.
        </div>
      )}
      {searchParams.cancelled && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink">
          Operación cancelada. No se ha registrado ningún método de pago.
        </div>
      )}

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Plan actual
            </p>
            <h2 className="mt-1 text-2xl font-bold text-navy">
              Individual · Nivel {sub.target_level || "?"}
            </h2>
            <p className="mt-1 text-sm text-ink">{monthlyPrice} + IVA</p>
          </div>
          {inTrial && (
            <span className="rounded-full border border-saffron bg-saffron/10 px-3 py-1 text-xs font-bold text-saffron">
              ✨ En prueba
            </span>
          )}
        </div>

        {inTrial && (
          <div className="mt-6 rounded-lg bg-paper p-4">
            <p className="text-sm font-bold text-ink">
              Estás en periodo de prueba
            </p>
            <p className="mt-1 text-sm text-ink">
              Tu prueba termina el{" "}
              <strong>
                {new Date(sub.trial_ends_at!).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </strong>
              . Te quedan <strong>{daysLeft}</strong> día
              {daysLeft === 1 ? "" : "s"}.
            </p>
            {!hasStripe && (
              <p className="mt-2 text-sm text-ink">
                Si decides seguir usando Acertlio después del trial,{" "}
                <strong>añade una tarjeta cuando quieras</strong>. No se te
                cobrará nada hasta el día{" "}
                {new Date(trialEndMs).getDate()}.
              </p>
            )}
          </div>
        )}

        <div className="mt-6">
          {!hasStripe ? (
            <ActivateButton />
          ) : (
            <a
              href="/api/billing/portal"
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-navy/90"
            >
              Gestionar suscripción →
            </a>
          )}
          <p className="mt-3 text-xs text-muted">
            {!hasStripe
              ? "Al añadir tarjeta irás a Stripe, nuestro procesador de pagos. Acertlio no ve ni almacena los datos de tu tarjeta."
              : "Desde el portal puedes actualizar tu método de pago, ver facturas, cambiar de plan o cancelar."}
          </p>
        </div>
      </section>

      <p className="mt-8 text-center text-xs text-muted">
        ¿Tienes dudas? Escríbenos a{" "}
        <a href="mailto:hola@acertlio.com" className="underline">
          hola@acertlio.com
        </a>
      </p>
    </main>
  );
}
