// Piezas comunes del estilo editorial de la portada (dic 2026): etiqueta de
// sección numerada, titulares, portada marino animada, preguntas frecuentes y
// cierre en menta. Las usan la portada, precios, academias, corrección IA y
// las landings de nivel para que todas se vean como una sola web.
import type { ReactNode } from "react";
import { HeroBackdrop } from "@/components/marketing/hero-backdrop";
import { ContourRings } from "@/components/marketing/relief";

export const H2 =
  "font-display text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-ink";

/** Etiqueta «01 / Qué incluye». */
export function SectionLabel({
  n,
  children,
  dark,
}: {
  n: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>
      <span className={`font-display font-semibold ${dark ? "text-white" : "text-ink"}`}>{n}</span>
      <span className={`mx-2 ${dark ? "text-white/25" : "text-rule"}`}>/</span>
      {children}
    </p>
  );
}

/** Cabecera de sección en rejilla 5:7: etiqueta a la izquierda, titular a la derecha. */
export function SectionHead({
  n,
  label,
  title,
  lead,
  dark,
}: {
  n: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <SectionLabel n={n} dark={dark}>
          {label}
        </SectionLabel>
      </div>
      <div className="lg:col-span-7">
        <h2 className={dark ? H2.replace("text-ink", "text-white") : H2}>{title}</h2>
        {lead && (
          <div className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>
            {lead}
          </div>
        )}
      </div>
    </div>
  );
}

/** Portada marino con el fondo animado de la home. */
export function PageHero({
  kicker,
  title,
  lead,
  actions,
  footnote,
  aside,
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  footnote?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <HeroBackdrop />
      <div className="relative max-w-site mx-auto px-6 pb-20 pt-14 lg:pb-24 lg:pt-20">
        <div className={aside ? "grid grid-cols-1 items-center gap-12 lg:grid-cols-12" : ""}>
          <div className={aside ? "min-w-0 lg:col-span-7" : "max-w-3xl"}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              {kicker}
            </p>
            <h1 className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[3.8rem]">
              {title}
            </h1>
            {lead && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</div>}
            {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
            {footnote && <div className="mt-6">{footnote}</div>}
          </div>
          {aside && <div className="min-w-0 lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Lista de puntos con check menta, pensada para ir sobre la portada marino. */
export function HeroChecks({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-mint" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Franja menta en movimiento. */
export function MintMarquee({ words }: { words: string[] }) {
  return (
    <div className="overflow-hidden bg-mint py-4 text-navy" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center whitespace-nowrap px-6 font-display text-lg font-semibold tracking-[-0.01em]">
                {w}
                <span className="ml-12 h-1.5 w-1.5 rounded-full bg-navy/40" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Preguntas frecuentes con la columna de título fija, como en la portada. */
export function FaqSection({
  n,
  title,
  intro,
  faqs,
}: {
  n: string;
  title: string;
  intro?: ReactNode;
  faqs: { q: string; a: string }[];
}) {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="max-w-site mx-auto px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <SectionLabel n={n}>Preguntas frecuentes</SectionLabel>
              <h2 className={`${H2} mt-6 max-w-sm`}>{title}</h2>
              {intro && <div className="mt-5 max-w-sm text-muted">{intro}</div>}
            </div>
          </div>
          <div className="divide-y divide-rule lg:col-span-7">
            {faqs.map((f, i) => (
              <details key={i} className="group py-5 first:pt-0">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink">{f.q}</h3>
                  <span className="mt-1 grid h-7 w-7 flex-shrink-0 place-items-center rounded-full border border-rule bg-white text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cierre en menta con relieve a la derecha. */
export function ClosingCta({
  n,
  label,
  title,
  text,
  actions,
  seed = 41,
}: {
  n: string;
  label: string;
  title: ReactNode;
  text?: ReactNode;
  actions: ReactNode;
  seed?: number;
}) {
  return (
    <section className="relative overflow-hidden bg-mint text-navy">
      <div className="max-w-site mx-auto grid min-h-[420px] lg:grid-cols-12">
        <div className="relative z-10 flex flex-col justify-center px-6 py-20 lg:col-span-7 lg:pr-12">
          <p className="text-sm text-navy/70">
            <span className="font-display font-semibold text-navy">{n}</span>
            <span className="mx-2 text-navy/30">/</span>
            {label}
          </p>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            {title}
          </h2>
          {text && <div className="mt-5 max-w-lg text-lg text-navy/80">{text}</div>}
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        </div>
      </div>
      <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
        <ContourRings tone="mint" seed={seed} rings={16} accent={7} cx={55} cy={50} spread={80} className="h-full w-full" />
      </div>
    </section>
  );
}

/** Aviso de independencia al final de cada página. */
export function IndependenceNote({ extra }: { extra?: string }) {
  return (
    <p className="mx-auto max-w-3xl px-6 pt-10 text-center text-xs text-muted">
      Acertlio es una plataforma independiente de preparación. No está afiliada
      ni autorizada por Cambridge University Press &amp; Assessment.
      {extra ? ` ${extra}` : ""}
    </p>
  );
}
