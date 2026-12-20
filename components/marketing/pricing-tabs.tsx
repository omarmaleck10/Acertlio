"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, User, GraduationCap } from "lucide-react";
import {
  yearlyDiscount as computeYearlyDiscount,
  monthlyEquivalent as computeMonthlyEquivalent,
  formatPrice,
  withVAT,
} from "@/lib/stripe/plans";

interface Plan {
  key: string;
  name: string;
  description: string;
  monthly: { price: number; priceId: string };
  yearly: { price: number; priceId: string };
  seats?: number;
  features: readonly string[];
  popular?: boolean;
}

interface Props {
  startTab: "academies" | "individual";
  academyPlans: Record<string, Plan>;
  enterprisePlan: {
    key: string;
    name: string;
    description: string;
    priceFrom: number;
    features: readonly string[];
  };
  individualPlan: Plan;
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { v: T; l: React.ReactNode }[];
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-full border border-rule bg-white p-1 text-sm">
      {options.map((o) => (
        <button
          key={o.v}
          role="tab"
          aria-selected={value === o.v}
          onClick={() => onChange(o.v)}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-display font-semibold transition-colors ${
            value === o.v ? "bg-navy text-white" : "text-muted hover:text-ink"
          }`}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

export function PricingTabs({ startTab, academyPlans, enterprisePlan, individualPlan }: Props) {
  const [tab, setTab] = useState<"academies" | "individual">(startTab);
  const [interval, setInterval] = useState<"monthly" | "yearly">("monthly");

  const indPrice =
    interval === "monthly"
      ? individualPlan.monthly.price
      : computeMonthlyEquivalent(individualPlan.yearly.price);

  return (
    <div>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Segmented
          label="Tipo de cliente"
          value={tab}
          onChange={setTab}
          options={[
            { v: "individual", l: <><User className="h-4 w-4" /> Alumnos</> },
            { v: "academies", l: <><GraduationCap className="h-4 w-4" /> Academias</> },
          ]}
        />
        <Segmented
          label="Periodo de pago"
          value={interval}
          onChange={setInterval}
          options={[
            { v: "monthly", l: "Mensual" },
            {
              v: "yearly",
              l: (
                <>
                  Anual
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      interval === "yearly" ? "bg-mint text-navy" : "bg-mint-soft text-mint-ink"
                    }`}
                  >
                    2 meses gratis
                  </span>
                </>
              ),
            },
          ]}
        />
      </div>

      {/* ─── Academias ─────────────────────────────────────────── */}
      {tab === "academies" && (
        <>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {Object.values(academyPlans).map((plan) => {
              const total = interval === "monthly" ? plan.monthly.price : plan.yearly.price;
              const shown = interval === "monthly" ? total : computeMonthlyEquivalent(total);
              const discount =
                interval === "yearly" ? computeYearlyDiscount(plan.monthly.price, plan.yearly.price) : 0;
              const dark = !!plan.popular;
              return (
                <article
                  key={plan.key}
                  className={`relative flex flex-col overflow-hidden rounded-[24px] p-8 ${
                    dark ? "bg-navy text-white" : "bg-white ring-1 ring-rule"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{plan.name}</h3>
                    {plan.popular && (
                      <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-navy">Recomendado</span>
                    )}
                  </div>
                  <p className={`mt-2 min-h-[40px] text-sm ${dark ? "text-white/70" : "text-muted"}`}>{plan.description}</p>

                  <p className="mt-6 font-display text-5xl font-semibold tracking-[-0.04em] tabular-nums">
                    {formatPrice(shown)}&nbsp;€
                    <span className={`ml-1 text-base font-normal tracking-normal ${dark ? "text-white/60" : "text-muted"}`}>/mes</span>
                  </p>
                  <p className={`mt-1 text-xs ${dark ? "text-white/60" : "text-muted"}`}>
                    {interval === "yearly"
                      ? `${formatPrice(total)} €/año + IVA · ahorras ${discount} %`
                      : "+ IVA · sin permanencia"}
                  </p>

                  {plan.seats && (
                    <p className={`mt-6 rounded-2xl px-4 py-3 text-sm ${dark ? "bg-white/10" : "bg-mint-soft text-navy"}`}>
                      <span className="font-display text-lg font-semibold tabular-nums">{plan.seats}</span> plazas de alumno
                    </p>
                  )}

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {plan.features.map((f, i) => (
                      <li key={i} className={`flex items-start gap-2 text-sm ${dark ? "text-white/85" : "text-ink"}`}>
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-mint" : "text-ok"}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/empezar/academia?plan=${plan.key}&interval=${interval}`}
                    className={`mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full font-display font-semibold transition-colors ${
                      dark ? "bg-mint text-navy hover:bg-mint-600" : "bg-navy text-white hover:bg-navy-600"
                    }`}
                  >
                    Empezar prueba gratis <ArrowRight className="h-4 w-4" />
                  </Link>
                  <p className={`mt-2 text-center text-xs ${dark ? "text-white/60" : "text-muted"}`}>14 días gratis · sin tarjeta</p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-5 rounded-[24px] bg-mint-soft p-8 md:flex-row md:items-center">
            <div className="flex-1">
              <p className="text-sm text-muted">{enterprisePlan.name}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                {enterprisePlan.description}
              </p>
              <p className="mt-2 text-sm text-muted">
                Más de 100 plazas, desde{" "}
                <strong className="text-ink">{enterprisePlan.priceFrom} €/mes + IVA</strong>. Precio anual a medida.
              </p>
            </div>
            <Link
              href="/contacto?plan=enterprise"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-navy px-7 font-display font-semibold text-white hover:bg-navy-600"
            >
              Hablar con nosotros
            </Link>
          </div>
        </>
      )}

      {/* ─── Alumnos ───────────────────────────────────────────── */}
      {tab === "individual" && (
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[24px] lg:grid-cols-12">
          <div className="bg-navy p-8 text-white lg:col-span-5 lg:p-10">
            <p className="text-sm text-white/60">{individualPlan.name}</p>
            <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em]">
              Preparo Cambridge por mi cuenta.
            </h3>
            <p className="mt-8 font-display text-6xl font-semibold tracking-[-0.04em] tabular-nums">
              {formatPrice(indPrice)}&nbsp;€
              <span className="ml-1 text-base font-normal tracking-normal text-white/60">/mes + IVA</span>
            </p>
            <p className="mt-2 text-sm text-white/70">
              {formatPrice(withVAT(indPrice))} €/mes con IVA
              {interval === "yearly" && ` · ${formatPrice(individualPlan.yearly.price)} €/año + IVA`}
            </p>
            <Link
              href={`/individual/empezar?interval=${interval}`}
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-mint px-7 font-display font-semibold text-navy hover:bg-mint-600"
            >
              Empezar gratis 7 días <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-sm text-white/70">
              Sin tarjeta. Si te convence, activas el plan desde tu panel; si no, no pagas nada.
            </p>
            <Link href="/prueba" className="mt-6 inline-block text-sm font-semibold text-mint underline-offset-4 hover:underline">
              O haz antes la prueba rápida, sin registro →
            </Link>
          </div>
          <div className="bg-mint-soft p-8 lg:col-span-7 lg:p-10">
            <p className="text-sm text-muted">Qué incluye</p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {individualPlan.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 rounded-2xl bg-white p-4 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              La prueba gratis incluye hasta 3 simulacros completos con sus correcciones de Writing y 20 ejercicios de práctica.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
