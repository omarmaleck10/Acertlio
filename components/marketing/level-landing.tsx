import Link from "next/link";
import {
  Check,
  Clock,
  Award,
  BookOpenCheck,
  Users,
  Zap,
  ArrowRight,
} from "lucide-react";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import type { LevelLandingConfig } from "@/lib/level-landings";

interface Props {
  config: LevelLandingConfig;
}

/**
 * Renderiza una landing SEO de nivel Cambridge.
 * Se usa desde las páginas /preparacion-XX-online/page.tsx.
 */
export function LevelLandingPage({ config }: Props) {
  return (
    <>
      <MarketingHeader />
      <main className="pb-20 md:pb-0">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-wider text-saffron mb-3">
              {config.hero.kicker}
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-ink">
              {config.hero.title}
            </h1>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              {config.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/individual/empezar?nivel=${config.level}`}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-mint text-navy font-display font-semibold hover:bg-mint-600"
              >
                Empezar prueba gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/precios?tab=alumnos"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-rule bg-white text-navy font-display font-semibold hover:border-navy/40"
              >
                Ver precios
              </Link>
            </div>
            <p className="mt-3 text-sm text-muted">7 días gratis, sin tarjeta. Después, 9,95 €/mes + IVA.</p>
            <Link
              href={`/prueba?nivel=${config.level}`}
              className="mt-2 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:no-underline"
            >
              ¿Antes quieres probar? Haz la prueba rápida de {config.level}, sin registro
            </Link>
          </div>
        </section>

        {/* Estructura del examen */}
        <section className="bg-white border-y border-rule py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl font-semibold text-ink tracking-tight">
                Estructura del examen {config.levelShort}
              </h2>
              <p className="mt-3 text-muted">
                {config.totalDuration}. En Acertlio ya puedes practicar las partes de
                Reading, Use of English y Writing en formato Computer-Based. Por ahora no
                incluye Listening ni Speaking.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.examParts.map((part, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-rule bg-paper p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-ink">{part.name}</h3>
                    <span className="inline-flex items-center gap-1 text-xs text-navy font-medium">
                      <Clock className="h-3 w-3" />
                      {part.duration}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    {part.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-semibold text-ink tracking-tight">
              Por qué preparar tu {config.levelShort} con Acertlio
            </h2>
            <p className="mt-3 text-muted">
              Todo lo que necesitas para llegar al examen con confianza.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-ok/10 flex items-center justify-center shrink-0">
                  <Check className="h-4 w-4 text-ok" />
                </div>
                <p className="text-sm text-ink leading-relaxed pt-1">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Para quién es */}
        <section className="bg-navy-50/40 py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-navy font-medium mb-2">
                <Users className="h-3 w-3" />
                Para quién es
              </div>
              <h2 className="text-3xl font-semibold text-ink tracking-tight">
                ¿Es Acertlio {config.levelShort} para ti?
              </h2>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {config.whoIsItFor.map((w, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 bg-white rounded-lg border border-rule p-4"
                >
                  <Check className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                  <span className="text-sm text-ink leading-relaxed">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cambridge Scale */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-navy font-medium mb-2">
              <Award className="h-3 w-3" />
              Cómo se evalúa
            </div>
            <h2 className="text-3xl font-semibold text-ink tracking-tight">
              Cambridge English Scale — {config.levelShort}
            </h2>
            <p className="mt-3 text-muted">
              El examen {config.levelShort} se evalúa en la escala Cambridge
              English Scale, de {config.bandScore.min} a {config.bandScore.top} puntos.
              Se aprueba a partir de{" "}
              <strong className="text-ink">{config.bandScore.pass} puntos</strong>.
            </p>
          </div>

          <div className="rounded-lg border border-rule bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-paper text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="text-left px-5 py-3 font-medium">Grade</th>
                  <th className="text-left px-5 py-3 font-medium">Puntuación</th>
                  <th className="text-left px-5 py-3 font-medium">
                    Nivel certificado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {config.gradeTable.map((row, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3 font-mono font-semibold text-ink">
                      {row.grade}
                    </td>
                    <td className="px-5 py-3 font-mono text-navy">{row.score}</td>
                    <td className="px-5 py-3 text-muted">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-navy py-16 text-white">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <BookOpenCheck className="h-10 w-10 text-saffron mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Empieza a preparar tu {config.levelShort} hoy
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Prueba gratis 7 días, sin tarjeta.
              Cancela cuando quieras.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={`/individual/empezar?nivel=${config.level}`}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-mint text-navy font-display font-semibold hover:bg-mint-600"
              >
                <Zap className="h-4 w-4" />
                Empezar prueba gratis
              </Link>
              <Link
                href="/precios?tab=alumnos"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-white/40 text-white font-display font-semibold hover:bg-white/10"
              >
                Ver precios
              </Link>
            </div>
          </div>
        </section>

        <p className="bg-paper px-6 py-4 text-center text-xs text-muted">
          Acertlio es una plataforma independiente de preparación. No está
          afiliada ni autorizada por Cambridge University Press &amp;
          Assessment.
        </p>
      </main>
      <MarketingFooter />

      {/* CTA fijo en móvil (tráfico desde redes) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <Link
          href={`/individual/empezar?nivel=${config.level}`}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint font-display font-semibold text-navy"
        >
          Probar {config.levelShort} gratis 7 días
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
}
