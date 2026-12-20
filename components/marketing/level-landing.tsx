import Link from "next/link";
import { Check, Clock, ArrowRight } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import { ContourRings } from "@/components/marketing/relief";
import {
  PageHero,
  HeroChecks,
  MintMarquee,
  SectionHead,
  ClosingCta,
  IndependenceNote,
} from "@/components/marketing/editorial";
import type { LevelLandingConfig } from "@/lib/level-landings";

interface Props {
  config: LevelLandingConfig;
}

// Partes del examen que Acertlio todavía no incluye (decisión de dic 2026).
const NOT_INCLUDED = /listening|speaking/i;

/**
 * Landing SEO de un nivel Cambridge, con el estilo editorial de la portada.
 * Se usa desde las páginas /preparacion-XX-online/page.tsx.
 */
export function LevelLandingPage({ config }: Props) {
  const signup = `/individual/empezar?nivel=${config.level}`;
  // A2 Key y B1 Preliminary no tienen una parte de Use of English.
  const hasUseOfEnglish = !["A2", "B1"].includes(config.level);
  const practiceParts = hasUseOfEnglish ? "Reading, Use of English y Writing" : "Reading y Writing";
  return (
    <>
      <MarketingHeader />
      <main className="pb-20 md:pb-0">
        <PageHero
          kicker={config.hero.kicker}
          title={config.hero.title}
          lead={<p>{config.hero.subtitle}</p>}
          actions={
            <>
              <Link href={signup}>
                <Button size="lg">
                  Empezar prueba gratis <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/precios?tab=alumnos">
                <Button variant="ghost" size="lg" className="border border-white/25 text-white hover:bg-white/10">
                  Ver precios
                </Button>
              </Link>
            </>
          }
          footnote={
            <>
              <HeroChecks items={["7 días gratis", "Sin tarjeta", "Después, 9,95 €/mes + IVA"]} />
              <Link
                href={`/prueba?nivel=${config.level}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-mint underline-offset-4 hover:underline"
              >
                ¿Antes quieres probar? Haz la prueba rápida de {config.level}, sin registro →
              </Link>
            </>
          }
          aside={
            <div className="relative overflow-hidden rounded-[24px] bg-white/[0.06] p-8 ring-1 ring-white/10 backdrop-blur">
              <p className="text-sm text-white/60">{config.levelFull}</p>
              <p className="mt-3 font-display text-7xl font-semibold tracking-[-0.04em] text-white">{config.level}</p>
              <p className="mt-1 text-white/75">Nivel {config.cefrLevel}</p>
              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 text-sm">
                <div>
                  <dt className="text-white/55">Escala</dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums">
                    {config.bandScore.min}–{config.bandScore.top}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/55">Aprobado</dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-mint">{config.bandScore.pass}</dd>
                </div>
                <div>
                  <dt className="text-white/55">Partes</dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums">{config.examParts.length}</dd>
                </div>
              </dl>
            </div>
          }
        />

        <MintMarquee
          words={[config.levelShort, "Reading", ...(hasUseOfEnglish ? ["Use of English"] : []), "Writing", "Corrección IA", "Por ordenador", "Práctica"]}
        />

        {/* 01 · Estructura */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead
              n="01"
              label="El examen"
              title={`Estructura del examen ${config.levelShort}.`}
              lead={
                <p>
                  {config.totalDuration}. En Acertlio ya puedes practicar {practiceParts} en
                  formato por ordenador. Por ahora no incluye Listening
                  ni Speaking.
                </p>
              }
            />
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
              {config.examParts.map((part, i) => {
                const missing = NOT_INCLUDED.test(part.name);
                return (
                  <article key={i} className={`rounded-[24px] p-7 ${missing ? "bg-paper" : i === 0 ? "bg-navy text-white" : "bg-mint-soft"}`}>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className={`font-display text-xl font-semibold ${missing ? "text-muted" : i === 0 ? "" : "text-ink"}`}>
                        {part.name}
                      </h3>
                      <span
                        className={`inline-flex flex-shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs ${
                          i === 0 && !missing ? "bg-white/10 text-white" : "bg-white text-navy"
                        }`}
                      >
                        <Clock className="h-3 w-3" />
                        {part.duration}
                      </span>
                    </div>
                    <p className={`mt-3 text-sm leading-relaxed ${i === 0 && !missing ? "text-white/75" : "text-muted"}`}>
                      {part.description}
                    </p>
                    <p className={`mt-5 text-xs font-semibold ${missing ? "text-muted" : i === 0 ? "text-mint" : "text-mint-ink"}`}>
                      {missing ? "Todavía no incluido en Acertlio" : "Incluido en los simulacros"}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 02 · Beneficios */}
        <section className="bg-mint-soft/50 py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="02" label="Por qué Acertlio" title={`Prepara tu ${config.levelShort} sin sorpresas.`} />
            <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {config.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3 rounded-[20px] bg-white p-6 ring-1 ring-rule">
                  <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-mint-soft">
                    <Check className="h-4 w-4 text-navy" />
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-ink">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 · Para quién */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="03" label="Para quién es" title={`¿Es Acertlio ${config.levelShort} para ti?`} />
            <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
              {config.whoIsItFor.map((w, i) => (
                <li key={i} className="flex items-start gap-4 border-t border-rule pt-5">
                  <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-navy/25 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1 leading-relaxed text-ink">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 · Cambridge English Scale */}
        <section className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
          <ContourRings tone="dark" seed={71} rings={14} accent={6} cx={100} cy={0} spread={90} className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
          <div className="relative max-w-site mx-auto px-6">
            <SectionHead
              dark
              n="04"
              label="Cómo se evalúa"
              title={`Cambridge English Scale en ${config.levelShort}.`}
              lead={
                <p>
                  El {config.levelShort} se puntúa en la Cambridge English Scale, de{" "}
                  {config.bandScore.min} a {config.bandScore.top}. Se aprueba a partir de{" "}
                  <strong className="font-semibold text-white">{config.bandScore.pass} puntos</strong>. En Acertlio
                  ves una nota estimada en esta escala después de cada simulacro.
                </p>
              }
            />
            <div className="mt-14 overflow-x-auto">
              <div className="min-w-[560px] overflow-hidden rounded-[24px] bg-white/[0.06] ring-1 ring-white/10">
                <div className="grid grid-cols-12 border-b border-white/10 text-sm text-white/60">
                  <p className="col-span-3 px-6 py-4">Grade</p>
                  <p className="col-span-3 px-6 py-4">Puntuación</p>
                  <p className="col-span-6 px-6 py-4">Nivel certificado</p>
                </div>
                {config.gradeTable.map((row, i) => (
                  <div key={i} className="grid grid-cols-12 border-t border-white/10 first:border-t-0 text-sm">
                    <p className="col-span-3 px-6 py-4 font-display font-semibold">{row.grade}</p>
                    <p className="col-span-3 px-6 py-4 tabular-nums text-mint">{row.score}</p>
                    <p className="col-span-6 px-6 py-4 text-white/75">{row.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ClosingCta
          n="05"
          label="Empieza hoy"
          title={`Empieza a preparar tu ${config.levelShort} hoy.`}
          text="7 días gratis, sin tarjeta. Cancela cuando quieras."
          seed={config.level.charCodeAt(0) + config.level.charCodeAt(1)}
          actions={
            <>
              <Link href={signup}>
                <Button size="lg" className="bg-navy text-white hover:bg-navy-700">Empezar prueba gratis</Button>
              </Link>
              <Link href={`/prueba?nivel=${config.level}`}>
                <Button size="lg" variant="secondary" className="border-transparent">Prueba rápida de {config.level}</Button>
              </Link>
            </>
          }
        />

        <IndependenceNote />
      </main>
      <MarketingFooter />

      {/* CTA fijo en móvil (tráfico desde redes) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <Link
          href={signup}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint font-display font-semibold text-navy"
        >
          Probar {config.levelShort} gratis 7 días
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
}
