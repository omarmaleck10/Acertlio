import Link from "next/link";
import type { Metadata } from "next";
import { Check, Mail, MapPin, ShieldCheck } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { HeroBackdrop } from "@/components/marketing/hero-backdrop";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/shared/json-ld";
import { CATALOG } from "@/lib/catalog";
import { siteConfig, OG_IMAGES } from "@/lib/site-config";

// Página "sobre nosotros": le explica a la gente, y a Google, qué es Acertlio.
// Usa el nombre de la marca de forma clara y constante.

export const metadata: Metadata = {
  title: { absolute: "Qué es Acertlio · Plataforma de simulacros tipo Cambridge" },
  description:
    "Acertlio es una plataforma española de simulacros tipo Cambridge por ordenador, del A2 Key al C2 Proficiency, con corrección del Writing con IA. Quién está detrás, qué incluye y cómo contactar.",
  alternates: { canonical: "/que-es-acertlio" },
  openGraph: {
    images: OG_IMAGES,
    title: "Qué es Acertlio",
    description:
      "Plataforma española de simulacros tipo Cambridge por ordenador, de A2 a C2, con corrección del Writing con IA.",
    url: "/que-es-acertlio",
    type: "website",
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Qué es Acertlio",
  url: `${siteConfig.url}/que-es-acertlio`,
  inLanguage: "es-ES",
  about: { "@id": `${siteConfig.url}/#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: ["acertlio.com"],
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/brand/icono-acertlio-512.png`,
    email: siteConfig.email,
    founder: { "@type": "Person", name: "Omar Maleck" },
    address: { "@type": "PostalAddress", addressLocality: "Sevilla", addressCountry: "ES" },
    sameAs: siteConfig.sameAs,
  },
};

const totalMocks = CATALOG.reduce((a, l) => a + l.mocks, 0);
const totalPractice = CATALOG.reduce((a, l) => a + l.practice.reduce((b, p) => b + p.count, 0), 0);

export default function QueEsAcertlioPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <MarketingHeader />
      <main>
        <section className="relative overflow-hidden bg-navy text-white">
          <HeroBackdrop />
          <div className="relative max-w-site mx-auto px-6 py-20 lg:py-28">
            <p className="text-sm text-white/70">
              <Link href="/" className="hover:text-white">Inicio</Link>
              <span className="mx-2 text-white/30">/</span>
              Qué es Acertlio
            </p>
            <h1 className="mt-6 max-w-[18ch] font-display text-5xl font-semibold leading-[1.03] tracking-[-0.035em] md:text-7xl">
              Qué es Acertlio.
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/80">
              Acertlio es una plataforma española de simulacros tipo Cambridge
              por ordenador, del A2 Key al C2 Proficiency, con corrección del
              Writing con inteligencia artificial.
            </p>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="max-w-site mx-auto grid grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-4xl">
                Para qué sirve Acertlio
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-body lg:col-span-7">
              <p>
                Cada vez más alumnos hacen los exámenes Cambridge en ordenador.
                Acertlio sirve para practicar exactamente así: con el reloj en
                pantalla, las preguntas marcadas para revisar, el contador de
                palabras del Writing y las partes y tipos de pregunta de cada
                examen.
              </p>
              <p>
                Al terminar un simulacro, Reading y Use of English se corrigen al
                instante. El Writing lo corrige una IA con los cuatro criterios
                de Cambridge (Content, Communicative Achievement, Organisation y
                Language) y devuelve nota y explicación en español en menos de un
                minuto. En una academia, el profesor revisa esa corrección y la
                ajusta.
              </p>
              <p>
                La usan alumnos que se preparan por su cuenta y academias de
                inglés que quieren dar a sus grupos simulacros, informes de
                progreso y menos horas de corrección.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-mint-soft py-20 lg:py-28">
          <div className="max-w-site mx-auto px-6">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
              Qué incluye hoy
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                { n: String(totalMocks), l: "simulacros completos", d: "4 por nivel de A2 a C1 y 2 en C2." },
                { n: String(totalPractice), l: "ejercicios de práctica", d: "50 por nivel, por partes del examen." },
                { n: "5", l: "niveles Cambridge", d: "A2 Key, B1 Preliminary, B2 First, C1 Advanced y C2 Proficiency." },
              ].map((x) => (
                <div key={x.l} className="rounded-[24px] bg-white p-8">
                  <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-ink tabular-nums">{x.n}</p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">{x.l}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{x.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">
              Todavía no incluye Listening ni Speaking.
            </p>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="max-w-site mx-auto grid grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-4xl">
                Quién está detrás
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-body">
                Acertlio es un proyecto de Omar Maleck, con base en Sevilla
                (España). Los simulacros y ejercicios son contenido original,
                escrito para Acertlio con el formato de los exámenes Cambridge.
              </p>
              <ul className="mt-8 space-y-4 text-body">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-navy" />
                  <span>
                    Acertlio es independiente: no está afiliada ni autorizada por
                    Cambridge University Press &amp; Assessment, y no reproduce
                    exámenes oficiales.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-ok" />
                  <span>Los datos se alojan en la Unión Europea (Frankfurt).</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-navy" />
                  <span>Sevilla, España</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-navy" />
                  <a href={`mailto:${siteConfig.email}`} className="text-navy underline underline-offset-4">
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
              <p className="mt-8 text-sm text-muted">
                Datos legales completos en el{" "}
                <Link href="/legal/aviso" className="text-navy underline underline-offset-4">aviso legal</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-mint text-navy">
          <div className="max-w-site mx-auto flex flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              Prueba Acertlio 7 días gratis.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/empezar">
                <Button size="lg" className="bg-navy text-white hover:bg-navy-700">Empezar gratis</Button>
              </Link>
              <Link href="/academias">
                <Button size="lg" variant="secondary" className="border-transparent">Para academias</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}
