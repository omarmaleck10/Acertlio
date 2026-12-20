import { OG_IMAGES } from "@/lib/site-config";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { ACADEMY_PLANS, ENTERPRISE_PLAN, INDIVIDUAL_PLAN } from "@/lib/stripe/plans";
import { PricingTabs } from "@/components/marketing/pricing-tabs";
import {
  PageHero,
  HeroChecks,
  SectionLabel,
  FaqSection,
  ClosingCta,
  IndependenceNote,
} from "@/components/marketing/editorial";

export const metadata: Metadata = {
  title: "Precios — desde 9,95 €/mes + IVA",
  description:
    "Planes para academias de inglés (Starter, Pro, Business, Enterprise) y para alumnos que se preparan por su cuenta. Prueba gratis: 7 días para alumnos y 14 para academias, sin tarjeta y sin permanencia.",
  alternates: { canonical: "/precios" },
  openGraph: {
    images: OG_IMAGES,
    title: "Precios de Acertlio",
    description: "Planes para academias y alumnos. Prueba gratis 7 días (alumnos) o 14 días (academias).",
    url: "/precios",
  },
};

const faqs = [
  {
    q: "¿Los precios llevan IVA?",
    a: "No. Todos los precios se muestran sin IVA y al pagar se suma el 21 %. Por ejemplo, el plan de alumno son 9,95 €/mes + IVA, es decir, 12,04 € al mes.",
  },
  {
    q: "¿Necesito tarjeta para la prueba gratis?",
    a: "No. Los alumnos tienen 7 días y las academias 14, sin tarjeta. Si al final quieres seguir, activas el plan desde tu panel. Si no, no se cobra nada.",
  },
  {
    q: "¿Cómo funciona el pago anual?",
    a: "Pagas 10 mensualidades de una vez y tienes 12 meses de acceso. Por ejemplo, el plan Starter cuesta 499,50 € al año + IVA en lugar de 599,40 €.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí. No hay permanencia. Cancelas desde la página de facturación de tu panel y sigues teniendo acceso hasta el final del periodo que ya has pagado.",
  },
  {
    q: "¿Recibo factura?",
    a: "Sí. Con cada pago te llega por email la factura con el IVA desglosado. Las academias pueden añadir su NIF o CIF al pagar para que salga en la factura.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Con tarjeta, en una página de pago segura de Stripe. Acertlio no guarda los datos de tu tarjeta.",
  },
  {
    q: "¿Y si mi academia necesita más plazas?",
    a: "Escríbenos y te pasamos al plan que corresponda. Para más de 100 plazas tenemos el plan Enterprise, con precio a medida.",
  },
];

export default async function PreciosPage(props: {
  searchParams: Promise<{ cancelled?: string; tab?: string; utm_source?: string; utm_medium?: string }>;
}) {
  const searchParams = await props.searchParams;
  // Las visitas desde redes (link de bio, anuncios) suelen ser alumnos:
  // abrimos la pestaña de alumnos salvo que se pida otra explícitamente.
  const SOCIAL = /instagram|tiktok|ig|facebook|fb|youtube|social|bio/i;
  const fromSocial = SOCIAL.test(searchParams.utm_source ?? "") || SOCIAL.test(searchParams.utm_medium ?? "");
  const startTab =
    searchParams.tab === "individual" || searchParams.tab === "alumnos"
      ? "individual"
      : searchParams.tab === "academias"
        ? "academies"
        : fromSocial
          ? "individual"
          : "academies";
  const wasCancelled = searchParams.cancelled === "1";

  return (
    <>
      <MarketingHeader />

      <main>
        <PageHero
          kicker="Precios"
          title="Precios claros, sin permanencia."
          lead={
            <p>
              Para prepararte por tu cuenta o para toda tu academia. Empieza con la
              prueba gratis y paga solo si te convence.
            </p>
          }
          footnote={<HeroChecks items={["Sin tarjeta para probar", "Cancela cuando quieras", "Factura con IVA desglosado"]} />}
        />

        <section className="py-20 lg:py-28">
          <div className="max-w-site mx-auto px-6">
            <div className="mb-10">
              <SectionLabel n="01">Elige tu plan</SectionLabel>
            </div>

            {wasCancelled && (
              <div className="mb-8 rounded-2xl bg-mint-soft px-5 py-4 text-sm text-ink">
                El pago se ha cancelado y no se ha hecho ningún cargo. Cuando quieras,
                puedes volver a elegir un plan.
              </div>
            )}

            <PricingTabs
              startTab={startTab}
              academyPlans={JSON.parse(JSON.stringify(ACADEMY_PLANS))}
              enterprisePlan={JSON.parse(JSON.stringify(ENTERPRISE_PLAN))}
              individualPlan={JSON.parse(JSON.stringify(INDIVIDUAL_PLAN))}
            />
            <p className="mt-6 text-sm text-muted">
              Todos los precios sin IVA (21 %).{" "}
              <Link href="/academias" className="font-medium text-navy underline underline-offset-4">
                Cómo funciona Acertlio en una academia
              </Link>
            </p>
          </div>
        </section>

        <FaqSection
          n="02"
          title="Pagos y facturas."
          intro={
            <p>
              ¿Otra duda?{" "}
              <Link href="/contacto" className="font-medium text-navy underline underline-offset-4">
                Escríbenos
              </Link>{" "}
              y te respondemos en un día laborable.
            </p>
          }
          faqs={faqs}
        />

        <ClosingCta
          n="03"
          label="Empieza hoy"
          title="Prueba antes de pagar nada."
          text="7 días gratis para alumnos y 14 para academias. Sin tarjeta."
          seed={23}
          actions={
            <>
              <Link href="/individual/empezar">
                <Button size="lg" className="bg-navy text-white hover:bg-navy-700">Empezar gratis 7 días</Button>
              </Link>
              <Link href="/empezar/academia">
                <Button size="lg" variant="secondary" className="border-transparent">Probar con mi academia</Button>
              </Link>
            </>
          }
        />

        <IndependenceNote />
      </main>

      <MarketingFooter />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Acertlio",
          description:
            "Plataforma de simulacros tipo Cambridge por ordenador para academias españolas y alumnos individuales.",
          brand: { "@type": "Brand", name: "Acertlio" },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: 9.95,
            highPrice: 149.95,
            offerCount: 5,
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
