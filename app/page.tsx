import Link from "next/link";
import type { Metadata } from "next";
import { Check, ArrowRight, Monitor, Clock } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { HeroDemo } from "@/components/marketing/hero-demo";
import { HeroBackdrop } from "@/components/marketing/hero-backdrop";
import { LevelExplorer } from "@/components/marketing/level-explorer";
import { ContourRings, PaperWaves } from "@/components/marketing/relief";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig, OG_IMAGES } from "@/lib/site-config";

// ═════════════════════════════════════════════════════
// SEO metadata — brief SEO del Excel (Hoja 4)
// ═════════════════════════════════════════════════════
export const metadata: Metadata = {
  title: { absolute: "Acertlio · Simulacros tipo Cambridge online con corrección IA del Writing" },
  description:
    "Prepara tu examen Cambridge de A2 a C2 con simulacros tipo Cambridge por ordenador y corrección IA del Writing en menos de un minuto con los criterios públicos de Cambridge. Para alumnos y academias. Trial 7 días gratis.",
  alternates: { canonical: "/" },
  keywords: [
    "simulacros cambridge online",
    "simulacros b2 first online",
    "simulacros c1 advanced online",
    "corrección writing cambridge",
    "cambridge computer based",
    "examen cambridge por ordenador",
    "plataforma preparar cambridge",
    "simulacro fce online",
    "simulacro cae online",
  ],
  openGraph: {
    images: OG_IMAGES,
    title:
      "Simulacros tipo Cambridge por ordenador con corrección IA — Acertlio",
    description:
      "Prepara Cambridge con simulacros por ordenador. Corrección IA del Writing en menos de un minuto. Prueba 7 días gratis.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Simulacros tipo Cambridge online con corrección IA — Acertlio",
    description:
      "Simulacros de preparación A2-C2 en formato computer-based. Corrección IA del Writing en menos de un minuto.",
  },
};

// ═════════════════════════════════════════════════════
// Schema.org — Organization + WebSite + Product + FAQ
// ═════════════════════════════════════════════════════
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: ["acertlio.com"],
  url: `${siteConfig.url}/`,
  logo: `${siteConfig.url}/brand/icono-acertlio-512.png`,
  image: `${siteConfig.url}/og-image.png`,
  description: siteConfig.description,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sevilla",
    addressCountry: siteConfig.country,
  },
  areaServed: "ES",
  knowsLanguage: ["es", "en"],
  sameAs: siteConfig.sameAs,
};

// Nombre del sitio para Google (debe estar en la página de inicio).
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  alternateName: ["acertlio.com"],
  url: `${siteConfig.url}/`,
  inLanguage: "es-ES",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description:
    "Plataforma de simulacros tipo Cambridge por ordenador con corrección IA del Writing. Para alumnos individuales y academias de idiomas.",
  url: siteConfig.url,
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: "9.95",
    highPrice: "250.00",
    offerCount: "5",
  },
  audience: {
    "@type": "EducationalAudience",
    audienceType: "Estudiantes Cambridge y academias de idiomas",
  },
};

// ═════════════════════════════════════════════════════
// FAQ — schema.org
// ═════════════════════════════════════════════════════
const faqs = [
  {
    q: "¿Qué es Acertlio?",
    a: "Acertlio es una plataforma española de simulacros tipo Cambridge por ordenador, del A2 Key al C2 Proficiency, con corrección del Writing con IA. La usan alumnos que se preparan por su cuenta y academias de inglés. Es independiente de Cambridge University Press & Assessment.",
  },
  {
    q: "¿Qué niveles Cambridge cubre Acertlio?",
    a: "A2 Key, B1 Preliminary, B2 First, C1 Advanced y C2 Proficiency. Todos los niveles principales del sistema Cambridge English con 4 mocks completos por nivel de A2 a C1 y 2 en C2 (ampliándose).",
  },
  {
    q: "¿Los simulacros son iguales al examen oficial de Cambridge?",
    a: "Siguen la misma estructura, los mismos tipos de pregunta y los mismos tiempos que el examen Computer-Based de Cambridge. El contenido es original de Acertlio (no reproducimos exámenes oficiales). Acertlio es una plataforma independiente: no está afiliada ni autorizada por Cambridge University Press & Assessment.",
  },
  {
    q: "¿Cómo funciona la corrección IA del Writing?",
    a: "En cuanto envías el Writing, la IA lo analiza siguiendo los 4 criterios públicos de evaluación de Cambridge (Content, Communicative Achievement, Organisation, Language). En menos de un minuto te da una puntuación orientativa de 0-20 y feedback específico en español con sugerencias de mejora.",
  },
  {
    q: "¿Puedo usarlo si soy un alumno individual sin academia?",
    a: "Sí. El plan Individual son 9,95 €/mes + IVA (12,04 € con IVA) e incluye acceso a todos los mocks, corrección IA del Writing (hasta 10 al día) y los 250 ejercicios de práctica interactivos. Trial 7 días gratis sin tarjeta (con 20 ejercicios de práctica incluidos).",
  },
  {
    q: "¿Y si tengo una academia?",
    a: "Los planes para academias empiezan en 49,95 €/mes + IVA (20 plazas). Incluyen panel del profesor, gestión multi-grupo, informes de progreso y corrección IA que el profesor puede revisar y ajustar. Consulta la página /academias para más detalles.",
  },
  {
    q: "¿Cuánto tarda en corregir un Writing la IA?",
    a: "Entre 15 y 45 segundos según la longitud. En un mismo simulacro puedes tener las 2 correcciones de Writing (Part 1 y Part 2) listas en menos de 1 minuto.",
  },
  {
    q: "¿Se puede probar sin pagar?",
    a: "Sí. 7 días de trial gratuito con 3 mocks completos (incluyendo 6 correcciones IA de Writing). Sin tarjeta de crédito, sin permanencia.",
  },
  {
    q: "¿Dónde se alojan los datos?",
    a: "En Frankfurt (Alemania), servidor de Supabase. Cifrado en reposo y en tránsito, tratamiento según el RGPD y la LOPDGDD. Para menores de 14 años hace falta el consentimiento de su madre, padre o tutor.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};


// Etiqueta de sección en estilo editorial: número + nombre, en minúscula de frase
function SectionLabel({ n, children, dark }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>
      <span className={`font-display font-semibold ${dark ? "text-white" : "text-ink"}`}>{n}</span>
      <span className={`mx-2 ${dark ? "text-white/25" : "text-rule"}`}>/</span>
      {children}
    </p>
  );
}

const H2 = "font-display text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-ink";

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={faqJsonLd} />
      <MarketingHeader />

      <main>
        {/* ── Portada: marino con fondo animado ───────────────── */}
        <section className="relative overflow-hidden bg-navy text-white">
          <HeroBackdrop />
          <div className="relative max-w-site mx-auto px-6 pb-20 pt-14 lg:pb-28 lg:pt-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Simulacros tipo Cambridge · A2 a C2
            </p>
            <h1 className="mt-6 max-w-[15ch] font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:max-w-[23ch] lg:text-[4.6rem]">
              Simulacros tipo Cambridge por ordenador, con corrección IA del{" "}
              <span className="relative whitespace-nowrap">
                Writing
                <svg viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true">
                  <path d="M3 13 C 80 3, 200 3, 297 11" fill="none" stroke="#1EC77A" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
              .
            </h1>

            <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
              <div className="min-w-0 lg:col-span-4 lg:pt-10">
                <p className="text-lg leading-relaxed text-white/75">
                  <strong className="font-semibold text-white">Acertlio</strong> te
                  prepara del A2 Key al C2 Proficiency, en el formato del examen
                  por ordenador. Reading y Use of English se corrigen al instante y
                  el Writing, con IA, en menos de un minuto.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/empezar">
                    <Button size="lg">Empezar gratis 7 días</Button>
                  </Link>
                  <Link href="/academias">
                    <Button variant="ghost" size="lg" className="border border-white/25 text-white hover:bg-white/10">
                      Soy academia
                    </Button>
                  </Link>
                </div>
                <Link
                  href="/prueba"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-mint underline-offset-4 hover:underline"
                >
                  O haz la prueba rápida: 10 preguntas, sin registro →
                </Link>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
                  {["Sin tarjeta", "18 simulacros", "250 ejercicios"].map((t) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-mint" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 lg:col-span-8" id="producto">
                <HeroDemo />
              </div>
            </div>
          </div>
        </section>

        {/* ── Franja menta con los niveles ────────────────────── */}
        <div className="overflow-hidden bg-mint py-4 text-navy" aria-hidden="true">
          <div className="marquee-track flex w-max">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {["A2 Key", "B1 Preliminary", "B2 First", "C1 Advanced", "C2 Proficiency", "Reading", "Use of English", "Writing", "Corrección IA", "Práctica"].map((w) => (
                  <span key={w} className="flex items-center whitespace-nowrap px-6 font-display text-lg font-semibold tracking-[-0.01em]">
                    {w}
                    <span className="ml-12 h-1.5 w-1.5 rounded-full bg-navy/40" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── 01 Qué incluye: tarjetas 1:2 ────────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionLabel n="01">Qué incluye</SectionLabel>
              </div>
              <h2 className={`${H2} lg:col-span-7`}>
                Todo lo que necesitas para llegar al examen sin sorpresas.
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* 1/3 · Práctica */}
              <article className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[24px] bg-mint p-8 text-navy">
                <p className="text-sm text-navy/70">Práctica</p>
                <p className="mt-3 font-display text-6xl font-semibold tracking-[-0.04em] text-ink tabular-nums">250</p>
                <p className="mt-1 font-display text-lg font-semibold text-ink">ejercicios interactivos</p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy/80">
                  50 por nivel y por partes del examen: completar huecos, unir,
                  ordenar, cazar errores, transformar frases. Con explicación en
                  español.
                </p>
                <PaperWaves tone="mint" seed={5} layers={8} accent={4} className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full" />
              </article>

              {/* 2/3 · Corrección IA */}
              <article className="relative grid overflow-hidden rounded-[24px] bg-navy-50 lg:col-span-2 lg:grid-cols-2">
                <div className="p-8 lg:pr-4">
                  <p className="text-sm text-muted">Corrección IA del Writing</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink">
                    Nota y feedback en menos de un minuto.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    La IA evalúa tu texto con los 4 criterios públicos de Cambridge y te
                    explica en español qué mejorar. En una academia, el profesor
                    la revisa y la ajusta.
                  </p>
                  <Link href="/correccion-writing-ia" className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-navy transition-all hover:gap-2.5">
                    Cómo funciona <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="relative min-h-[320px]">
                  <ContourRings seed={4} rings={12} accent={4} cx={70} cy={30} spread={85} className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-[0_20px_50px_-24px_rgba(7,31,68,0.35)]">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted">Writing Part 1 · Essay</p>
                      <span className="rounded-full bg-paper px-2 py-0.5 text-[10px] text-muted">Ejemplo</span>
                    </div>
                    <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink tabular-nums">
                      15<span className="text-lg text-muted"> / 20</span>
                    </p>
                    <div className="mt-4 space-y-2">
                      {[
                        { l: "Content", v: 4 },
                        { l: "Communicative Achievement", v: 4 },
                        { l: "Organisation", v: 4 },
                        { l: "Language", v: 3 },
                      ].map((c) => (
                        <div key={c.l} className="flex items-center gap-3">
                          <span className="w-40 truncate text-[11px] text-muted">{c.l}</span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
                            <span className="block h-full rounded-full bg-navy" style={{ width: `${c.v * 20}%` }} />
                          </span>
                          <span className="w-4 text-right text-[11px] text-ink tabular-nums">{c.v}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 border-t border-rule pt-3 text-[11px] leading-relaxed text-muted">
                      Buena estructura y conectores variados. Revisa: &ldquo;less cars&rdquo; → &ldquo;fewer cars&rdquo;.
                    </p>
                  </div>
                </div>
              </article>

              {/* 2/3 · Formato por ordenador */}
              <article className="relative grid overflow-hidden rounded-[24px] bg-mint-soft lg:col-span-2 lg:grid-cols-2">
                <div className="relative order-2 min-h-[320px] lg:order-1">
                  <PaperWaves tone="mintSoft" seed={9} layers={10} accent={6} className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-24px_rgba(7,31,68,0.35)]">
                    <div className="flex items-center justify-between bg-navy px-4 py-2.5 text-[11px] text-white">
                      <span className="flex items-center gap-2">
                        <Monitor className="h-3.5 w-3.5" /> B2 First · Reading Part 5
                      </span>
                      <span className="flex items-center gap-1.5 tabular-nums text-white/80">
                        <Clock className="h-3 w-3" /> 01:12:45
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs leading-relaxed text-ink">
                        What does the writer suggest about young musicians in the second paragraph?
                      </p>
                      <div className="mt-3 space-y-1.5">
                        {[
                          { l: "A", t: "They are more likely to succeed if they start early." },
                          { l: "B", t: "They need to develop their own unique style.", sel: true },
                          { l: "C", t: "They should follow established artists." },
                        ].map((o) => (
                          <div key={o.l} className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] ${o.sel ? "border-navy bg-navy-50 text-ink" : "border-rule text-muted"}`}>
                            <span className={`grid h-4 w-4 flex-shrink-0 place-items-center rounded-full text-[9px] font-semibold ${o.sel ? "bg-navy text-white" : "bg-paper"}`}>{o.l}</span>
                            <span className="truncate">{o.t}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="order-1 p-8 lg:order-2 lg:pl-4">
                  <p className="text-sm text-muted">Examen por ordenador</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink">
                    Practica en el mismo formato que el día del examen.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    Temporizador, preguntas marcadas para revisar, arrastrar
                    respuestas y editor de Writing con contador de palabras. Las
                    partes y los tipos de pregunta de cada examen.
                  </p>
                  <Link href="/examen-cambridge-computer-based" className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-navy transition-all hover:gap-2.5">
                    Cómo es el examen por ordenador <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>

              {/* 1/3 · Academias */}
              <article className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[24px] bg-navy p-8 text-white">
                <ContourRings tone="dark" seed={31} rings={12} accent={5} cx={85} cy={95} spread={80} className="pointer-events-none absolute inset-0 h-full w-full opacity-90" />
                <div className="relative">
                  <p className="text-sm text-white/60">Para academias</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em]">
                    Panel del profesor, grupos e informes.
                  </h3>
                  <ul className="mt-5 space-y-2 text-sm text-white/80">
                    {["Cada profesor ve sus grupos", "Informes por alumno y por grupo", "Datos alojados en la UE (Frankfurt)"].map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-mint" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/academias" className="relative mt-auto inline-flex items-center gap-1.5 pt-8 font-display text-sm font-semibold text-white transition-all hover:gap-2.5">
                  Ver planes para academias <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* ── 02 Contenido por nivel: 46:54 ───────────────────── */}
        <section className="bg-mint-soft py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <LevelExplorer />
          </div>
        </section>

        {/* ── 03 Para quién ───────────────────────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionLabel n="03">Planes</SectionLabel>
              </div>
              <h2 className={`${H2} lg:col-span-7`}>Dos caminos, el mismo producto.</h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-mint-soft p-8 lg:p-10">
                <p className="text-sm text-muted">Alumno</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Preparo Cambridge por mi cuenta.</h3>
                <p className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-ink tabular-nums sm:text-5xl">
                  9,95&nbsp;€<span className="ml-1 text-base font-normal tracking-normal text-muted">/mes + IVA</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm text-ink">
                  {["Todos los simulacros de tu nivel", "Corrección IA del Writing, hasta 10 al día", "250 ejercicios de práctica", "Sin permanencia"].map((i) => (
                    <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-ok" />{i}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link href="/empezar"><Button size="md">Empezar gratis 7 días</Button></Link>
                </div>
              </div>
              <div className="relative flex flex-col overflow-hidden rounded-[24px] bg-navy p-8 text-white lg:p-10">
                <ContourRings tone="dark" seed={53} rings={12} accent={4} cx={100} cy={0} spread={90} className="pointer-events-none absolute inset-0 h-full w-full" />
                <div className="relative flex flex-1 flex-col">
                  <p className="text-sm text-white/60">Academia</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em]">Tengo una academia de idiomas.</h3>
                  <p className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl">
                    <span className="mr-2 text-base font-normal tracking-normal text-white/60">desde</span>49,95&nbsp;€<span className="ml-1 text-base font-normal tracking-normal text-white/60">/mes + IVA</span>
                  </p>
                  <ul className="mt-6 space-y-2 text-sm text-white/85">
                    {["20, 50 o 100 plazas de alumno", "Panel del profesor y grupos", "Informes por alumno y por grupo", "14 días de prueba gratis"].map((i) => (
                      <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-mint" />{i}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <Link href="/academias"><Button size="md" variant="secondary">Ver planes para academias</Button></Link>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-muted">
              Pago mensual o anual con 2 meses gratis.{" "}
              <Link href="/precios" className="font-medium text-navy underline underline-offset-4">Comparar todos los planes</Link>
            </p>
          </div>
        </section>

        {/* ── 04 Preguntas ────────────────────────────────────── */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-24">
                  <SectionLabel n="04">Preguntas frecuentes</SectionLabel>
                  <h2 className={`${H2} mt-6 max-w-sm`}>Antes de empezar.</h2>
                  <p className="mt-5 max-w-sm text-muted">
                    ¿Algo más?{" "}
                    <Link href="/contacto" className="font-medium text-navy underline underline-offset-4">Escríbenos</Link>{" "}
                    y te respondemos en un día laborable.
                  </p>
                </div>
              </div>
              <div className="divide-y divide-rule lg:col-span-7">
                {faqs.map((f, i) => (
                  <details key={i} className="group py-5 first:pt-0">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink">{f.q}</h3>
                      <span className="mt-1 grid h-7 w-7 flex-shrink-0 place-items-center rounded-full border border-rule bg-white text-muted transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Cierre: división asimétrica en menta ───────────── */}
        <section className="relative overflow-hidden bg-mint text-navy">
          <div className="max-w-site mx-auto grid min-h-[460px] lg:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-center px-6 py-20 lg:col-span-7 lg:pr-12">
              <p className="text-sm text-navy/70">
                <span className="font-display font-semibold text-navy">05</span>
                <span className="mx-2 text-navy/30">/</span>
                Empieza hoy
              </p>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
                Haz tu primer simulacro esta semana.
              </h2>
              <p className="mt-5 max-w-lg text-lg text-navy/80">
                7 días gratis, sin tarjeta y sin permanencia.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/empezar">
                  <Button size="lg" className="bg-navy text-white hover:bg-navy-700">Empezar gratis 7 días</Button>
                </Link>
                <Link href="/contacto?asunto=demo">
                  <Button size="lg" variant="secondary" className="border-transparent">Pedir demo para academia</Button>
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
            <ContourRings tone="mint" seed={41} rings={16} accent={7} cx={55} cy={50} spread={80} className="h-full w-full" />
          </div>
        </section>

        <p className="px-6 pt-10 text-center text-xs text-muted">
          Acertlio es una plataforma independiente de preparación. No está
          afiliada ni autorizada por Cambridge University Press &amp;
          Assessment. Los simulacros son contenido original con el formato de
          los exámenes Cambridge.
        </p>
      </main>

      <MarketingFooter />
    </>
  );
}
