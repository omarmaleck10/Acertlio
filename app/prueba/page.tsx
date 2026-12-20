import type { Metadata } from "next";
import { Check } from "lucide-react";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { HeroBackdrop } from "@/components/marketing/hero-backdrop";
import { QuickTest } from "@/components/quick-test/quick-test";
import { OG_IMAGES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Prueba rápida de inglés tipo Cambridge, gratis y sin registro | Acertlio" },
  description:
    "10 preguntas tipo Cambridge de A2 Key a C2 Proficiency, con la respuesta explicada en español. Gratis, sin registro y en unos 3 minutos.",
  alternates: { canonical: "/prueba" },
  openGraph: {
    images: OG_IMAGES,
    title: "Prueba rápida tipo Cambridge: 10 preguntas, sin registro",
    description: "Elige tu nivel, de A2 a C2, y comprueba cómo vas en 3 minutos. Gratis.",
    url: "/prueba",
    type: "website",
  },
};

export default function PruebaPage() {
  return (
    <>
      <MarketingHeader />
      <main>
        <section className="relative overflow-hidden bg-navy text-white">
          <HeroBackdrop />
          <div className="relative max-w-site mx-auto px-6 pb-28 pt-14 lg:pt-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Gratis · sin registro
            </p>
            <h1 className="mt-6 max-w-[18ch] font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl">
              Prueba rápida tipo Cambridge.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              10 preguntas de Use of English y Reading de tu nivel, con la respuesta
              explicada en español al momento. Unos 3 minutos.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
              {["De A2 Key a C2 Proficiency", "Sin email ni contraseña", "Contenido original de Acertlio"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-mint" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-paper pb-24">
          <div className="relative max-w-4xl mx-auto -mt-16 px-6">
            <QuickTest />
            <p className="mt-6 text-xs text-muted">
              Acertlio es independiente: no está afiliada ni autorizada por Cambridge University Press
              &amp; Assessment. Las preguntas son originales, con el estilo de los exámenes Cambridge.
            </p>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}
