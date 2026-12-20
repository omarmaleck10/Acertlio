import { OG_IMAGES } from "@/lib/site-config";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Sparkles,
  BarChart3,
  Users,
  ClipboardCheck,
  Shield,
  Check,
  X,
} from "lucide-react";

// ═════════════════════════════════════════════════════
// SEO metadata — extraído del Excel de estrategia SEO
// ═════════════════════════════════════════════════════
export const metadata: Metadata = {
  title: { absolute: "Simulacros tipo Cambridge para academias con corrección IA | Acertlio" },
  description:
    "Simulacros tipo Cambridge por ordenador para academias de idiomas, de A2 a C2. Primera corrección del Writing con IA, panel del profesor, grupos e informes de progreso. Plataforma independiente, sin afiliación con Cambridge.",
  alternates: { canonical: "/academias" },
  keywords: [
    "plataforma simulacros academia inglés",
    "software academia inglés cambridge",
    "material examen cambridge academias",
    "corrección writing profesor ia",
    "simulacros cambridge para profesores",
    "herramientas profesores cambridge",
  ],
  openGraph: {
    images: OG_IMAGES,
    title:
      "Simulacros tipo Cambridge para tu academia — Acertlio",
    description:
      "Menos tiempo corrigiendo Writings con IA. Panel del profesor + gestión multi-grupo. Solicita demo gratuita.",
    url: "/academias",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simulacros tipo Cambridge para academias con corrección IA",
    description:
      "Ahorra tiempo corrigiendo Writings. Panel del profesor + multi-grupo. Solicita demo.",
  },
};

// ═════════════════════════════════════════════════════
// Contenido: beneficios (H2 — sección "solución")
// ═════════════════════════════════════════════════════
const benefits = [
  {
    icon: Clock,
    title: "Menos tiempo en corrección repetitiva",
    body: "El Reading y el Use of English se corrigen solos. El Writing recibe en menos de un minuto una primera corrección con IA, basada en los criterios públicos de evaluación de Cambridge, que el profesor revisa. Tus profesores se dedican a enseñar, no a poner cruces.",
  },
  {
    icon: Sparkles,
    title: "Corrección de Writing con IA basada en los criterios públicos de Cambridge",
    body: "Content, Communicative Achievement, Organisation y Language. Puntuación 0–20 basada en los criterios públicos de evaluación de Cambridge, con feedback específico en español y sugerencias de mejora.",
  },
  {
    icon: BarChart3,
    title: "Informes de progreso reales, no intuiciones",
    body: "Ranking de alumnos, evolución por nivel, errores más comunes, alumnos en riesgo de suspenso. Datos que ayudan al profesor y al director a tomar decisiones.",
  },
  {
    icon: Users,
    title: "Multi-profesor, multi-grupo, multi-nivel",
    body: "Cada profesor ve solo sus alumnos. Cada grupo tiene su plan. El director ve toda la academia. Sin líos de permisos ni de cuentas compartidas.",
  },
  {
    icon: ClipboardCheck,
    title: "El mismo formato que el examen por ordenador",
    body: "Interfaz computer-based con la estructura, los tipos de pregunta y los tiempos del examen de Cambridge. Cuando tus alumnos lleguen al examen, la pantalla no les pillará por sorpresa.",
  },
  {
    icon: Shield,
    title: "Datos alojados en la UE",
    body: "Base de datos en Frankfurt (Supabase), con cifrado en reposo y en tránsito. Cada academia solo ve sus propios datos.",
  },
];

// ═════════════════════════════════════════════════════
// Flujo — cómo funciona en 4 pasos
// ═════════════════════════════════════════════════════
const flow = [
  {
    n: "01",
    t: "Contratas un plan",
    b: "Starter (20 plazas), Pro (50), Business (100) o Enterprise (más de 100). Pago mensual o anual (el anual cuesta 10 mensualidades).",
  },
  {
    n: "02",
    t: "Invitas a profesores y alumnos",
    b: "Por email desde el panel. Cada uno crea su contraseña y accede. Sin instalaciones, sin configuraciones.",
  },
  {
    n: "03",
    t: "Los profesores asignan mocks",
    b: "Por grupo o individualmente. Los alumnos hacen el simulacro cuando quieran. Se corrige solo (menos el Writing, que va a la IA).",
  },
  {
    n: "04",
    t: "Ves los resultados",
    b: "El profesor ve las notas al momento. El director ve la evolución de toda la academia. Sin Excel, sin hojas de cálculo.",
  },
];

// ═════════════════════════════════════════════════════
// Comparativa: método tradicional vs Acertlio
// ═════════════════════════════════════════════════════
const comparison = [
  {
    task: "Corregir un Writing (B2 First)",
    before: "15–20 minutos por escrito",
    after: "Menos de un minuto con IA, y el profesor la revisa",
  },
  {
    task: "Preparar un mock completo",
    before: "2–3 horas buscando material fresco",
    after: "Ya está: 18 mocks A2–C2 y 250 ejercicios de práctica listos",
  },
  {
    task: "Ver progreso de un alumno",
    before: "Repasar cuaderno o Excel manual",
    after: "1 clic en el panel del profesor",
  },
  {
    task: "Simular examen por ordenador",
    before: "Reservar aula de informática + gestionar",
    after: "Cada alumno lo hace desde su casa",
  },
  {
    task: "Feedback específico al alumno",
    before: "Depende del tiempo del profesor",
    after: "Automático + editable por el profesor",
  },
];

// ═════════════════════════════════════════════════════
// FAQ — preguntas frecuentes de directores de academia
// ═════════════════════════════════════════════════════
const faqs = [
  {
    q: "¿Cómo se integra Acertlio con nuestra academia actual?",
    a: "No sustituimos tu software de gestión (LangLion, OfiELE, Kydemy…). Somos complementarios: nosotros ponemos el contenido y la corrección; ellos gestionan matrículas, pagos y horarios. La integración se hace por invitación email — cada alumno solo necesita crear una contraseña la primera vez.",
  },
  {
    q: "¿Los profesores necesitan formación?",
    a: "No. La onboarding son 30 minutos de demo en directo con nosotros. El panel es autoexplicativo. Los profesores pueden asignar el primer mock en menos de 5 minutos desde que entran por primera vez.",
  },
  {
    q: "¿La IA reemplaza al profesor corrigiendo Writings?",
    a: "No, lo asiste. La IA da una primera corrección con puntuación por criterio y sugerencias. El profesor puede validarla tal cual, editarla o rehacerla. El objetivo no es prescindir del profesor, sino que el tiempo del profesor se use en pedagogía, no en poner comas.",
  },
  {
    q: "¿Se ajusta a nuestro método pedagógico?",
    a: "La corrección sigue los 4 criterios de evaluación que publica Cambridge. Los profesores pueden añadir sus propias notas, corregir la IA y adaptar el feedback al estilo de la academia. No imponemos método, damos herramientas.",
  },
  {
    q: "¿Qué pasa con la privacidad de datos de menores?",
    a: "Tratamos los datos según el RGPD y la LOPDGDD: base de datos en Frankfurt (Supabase), con cifrado en reposo y en tránsito, y los datos de cada academia separados de los de las demás. Para menores de 14 años hace falta el consentimiento de su madre, padre o tutor; lo explicamos en la política de privacidad.",
  },
  {
    q: "¿Y si un mes no lo usamos apenas?",
    a: "El plan mensual no tiene permanencia: puedes cancelarlo cuando quieras. Si contratas 50 plazas y usas 20, el resto siguen disponibles. Cuando un alumno termina el curso, su plaza se libera para otro.",
  },
  {
    q: "¿Puedo probar antes de contratar?",
    a: "Sí. Al dar de alta tu academia tienes 14 días gratis, sin tarjeta y sin compromiso. Antes de que acabe la prueba te avisamos por email; si no queréis seguir, la cuenta se da de baja sola y no se cobra nada. Si lo prefieres, antes te hacemos una demo de 30 minutos por videollamada.",
  },
  {
    q: "¿Qué niveles Cambridge cubrís?",
    a: "A2 Key, B1 Preliminary, B2 First, C1 Advanced y C2 Proficiency. 4 simulacros por nivel de A2 a C1 y 2 en C2, más 250 ejercicios de práctica. Ahora mismo los simulacros incluyen Reading, Use of English y Writing; el Listening todavía no está incluido.",
  },
];

// ═════════════════════════════════════════════════════
// Schema.org: Product + FAQPage + Organization
// ═════════════════════════════════════════════════════
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Acertlio para academias",
      description:
        "Plataforma independiente de simulacros tipo Cambridge por ordenador, con corrección de Writing por IA, para academias de idiomas.",
      brand: { "@type": "Brand", name: "Acertlio" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "EUR",
        lowPrice: "49.95",
        highPrice: "250.00",
        offerCount: "4",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "Organization",
      name: "Acertlio",
      url: "https://acertlio.com",
      logo: "https://acertlio.com/logo.png",
    },
  ],
};

export default function AcademiasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <MarketingHeader />

      <main>
        {/* ═══════════════════════════════════
            HERO — H1 con keyword principal
            ═══════════════════════════════════ */}
        <section className="border-b border-rule">
          <div className="max-w-site mx-auto px-6 pt-20 pb-20">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-wider text-saffron mb-3 font-medium">
                Para academias de idiomas
              </p>
              <h1 className="font-semibold text-4xl md:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
                Simulacros tipo Cambridge para tu academia.
              </h1>
              <p className="mt-6 text-lg text-muted leading-relaxed max-w-2xl">
                Simulacros de preparación de A2 a C2 en formato por ordenador, con
                una primera corrección del Writing por IA basada en los criterios
                públicos de evaluación de Cambridge.
                Tus profesores dedican menos tiempo a corregir y más a
                enseñar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contacto?asunto=demo">
                  <Button size="lg">Solicitar demo gratuita</Button>
                </Link>
                <Link href="/precios">
                  <Button variant="secondary" size="lg">
                    Ver planes desde 49,95 €/mes + IVA
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-ok" />
                  Sin permanencia
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-ok" />
                  Datos alojados en la UE
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-ok" />
                  14 días de prueba gratis
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-ok" />
                  18 mocks + 250 ejercicios
                </span>
              </div>
              <p className="mt-6 max-w-2xl text-xs text-muted leading-relaxed border-l-2 border-rule pl-3">
                Acertlio es independiente: no está afiliada ni autorizada por
                Cambridge University Press &amp; Assessment. Contenido original con
                el formato de los exámenes Cambridge.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
            PROBLEMA — dolor real de academias
            ═══════════════════════════════════ */}
        <section className="border-b border-rule bg-paper">
          <div className="max-w-site mx-auto px-6 py-20">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-wider text-muted mb-3 font-medium">
                El problema
              </p>
              <h2 className="font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
                Tus profesores no dan más de sí corrigiendo Writings.
              </h2>
              <div className="mt-6 space-y-4 text-muted leading-relaxed">
                <p>
                  Un Writing de B2 First bien corregido tarda entre{" "}
                  <strong className="text-ink">15 y 20 minutos</strong>: leer,
                  puntuar Content/Communicative/Organisation/Language, escribir
                  feedback específico, revisar. En este ejemplo calculado (4
                  grupos de 8 alumnos, 2 Writings por semana cada uno y unos 15
                  minutos por texto) salen{" "}
                  <strong className="text-ink">
                    16 horas semanales por profesor.
                  </strong>
                </p>
                <p>
                  Y si tus alumnos se presentan por ordenador pero han
                  practicado en papel, el formato de la pantalla puede pillarles
                  por sorpresa el día del examen.
                </p>
                <p>
                  La solución no es contratar más profesores. Es{" "}
                  <strong className="text-ink">
                    darles herramientas para que su tiempo cuente.
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
            SOLUCIÓN — 6 beneficios (H2)
            ═══════════════════════════════════ */}
        <section className="border-b border-rule">
          <div className="max-w-site mx-auto px-6 py-20">
            <div className="max-w-3xl mb-12">
              <p className="text-xs uppercase tracking-wider text-saffron mb-3 font-medium">
                La solución
              </p>
              <h2 className="font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
                Simulacros listos, corrección IA y datos que sirven.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-px bg-rule rounded overflow-hidden border border-rule">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="bg-white p-7 md:p-8">
                    <Icon
                      className="h-6 w-6 text-navy mb-4"
                      strokeWidth={1.5}
                    />
                    <h3 className="font-semibold text-ink text-lg leading-snug">
                      {b.title}
                    </h3>
                    <p className="text-sm text-muted mt-3 leading-relaxed">
                      {b.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
            COMPARATIVA — antes vs Acertlio
            ═══════════════════════════════════ */}
        <section className="border-b border-rule bg-paper">
          <div className="max-w-site mx-auto px-6 py-20">
            <div className="max-w-3xl mb-10">
              <p className="text-xs uppercase tracking-wider text-muted mb-3 font-medium">
                Antes y después
              </p>
              <h2 className="font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
                El día a día del profesor cambia radicalmente.
              </h2>
            </div>

            <div className="overflow-hidden rounded border border-rule bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="text-left p-4 font-medium text-ink">
                      Tarea
                    </th>
                    <th className="text-left p-4 font-medium text-muted">
                      Sin Acertlio
                    </th>
                    <th className="text-left p-4 font-medium text-navy">
                      Con Acertlio
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((c, i) => (
                    <tr
                      key={i}
                      className={
                        i < comparison.length - 1
                          ? "border-b border-rule"
                          : ""
                      }
                    >
                      <td className="p-4 font-medium text-ink">{c.task}</td>
                      <td className="p-4 text-muted">
                        <span className="flex items-start gap-2">
                          <X className="h-4 w-4 text-bad flex-shrink-0 mt-0.5" />
                          {c.before}
                        </span>
                      </td>
                      <td className="p-4 text-ink">
                        <span className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-ok flex-shrink-0 mt-0.5" />
                          {c.after}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
            FLUJO — 4 pasos
            ═══════════════════════════════════ */}
        <section className="border-b border-rule">
          <div className="max-w-site mx-auto px-6 py-20 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs uppercase tracking-wider text-muted mb-3 font-medium">
                Cómo funciona
              </p>
              <h2 className="font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
                Cuatro pasos. Sin formación previa.
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Darte de alta lleva unos minutos. Después invitas a profesores y
                alumnos por email y cada uno entra con su contraseña.
              </p>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-rule rounded overflow-hidden border border-rule">
              {flow.map((s) => (
                <div key={s.n} className="bg-white p-6 md:p-7">
                  <p className="font-mono text-xs text-saffron mb-3">{s.n}</p>
                  <h3 className="font-semibold text-ink">{s.t}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {s.b}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
            PRECIOS — tabla resumen
            ═══════════════════════════════════ */}
        <section className="border-b border-rule bg-paper">
          <div className="max-w-site mx-auto px-6 py-20">
            <div className="max-w-3xl mb-10">
              <p className="text-xs uppercase tracking-wider text-muted mb-3 font-medium">
                Planes y precios
              </p>
              <h2 className="font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
                Precio cerrado por tramo de plazas. Sin sorpresas.
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Cada plan incluye un número de plazas de alumno. Cuando un alumno
                termina el curso, su plaza se libera para otro. Precios sin IVA.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-px bg-rule rounded overflow-hidden border border-rule">
              {[
                {
                  name: "Starter",
                  plazas: "20 plazas",
                  price: "49,95 €",
                  year: "499,50 €/año + IVA",
                  best: "Academia pequeña",
                },
                {
                  name: "Pro",
                  plazas: "50 plazas",
                  price: "89,95 €",
                  year: "899,50 €/año + IVA",
                  best: "Varios grupos y profesores",
                },
                {
                  name: "Business",
                  plazas: "100 plazas",
                  price: "149,95 €",
                  year: "1.499,50 €/año + IVA",
                  best: "Academia mediana",
                },
                {
                  name: "Enterprise",
                  plazas: "Más de 100 plazas",
                  price: "250 €",
                  from: true,
                  year: "Anual a medida",
                  best: "Franquicia o red de academias",
                },
              ].map((p) => (
                <div key={p.name} className="bg-white p-7">
                  <h3 className="font-semibold text-ink text-lg">{p.name}</h3>
                  <p className="text-sm text-muted mt-1">{p.plazas}</p>
                  <p className="text-3xl font-bold text-ink mt-4 tabular-nums">
                    {"from" in p && p.from && (
                      <span className="block text-sm font-normal text-muted">Desde</span>
                    )}
                    {p.price}
                    <span className="text-sm font-normal text-muted">/mes + IVA</span>
                  </p>
                  <p className="text-xs text-muted mt-1">o {p.year}</p>
                  <p className="text-sm text-muted mt-4">{p.best}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted mt-6 text-center">
              Con el pago anual pagas 10 mensualidades y tienes 12 meses. Cambia de plan cuando quieras.{" "}
              <Link
                href="/precios"
                className="text-navy underline hover:no-underline"
              >
                Ver todos los detalles
              </Link>
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════
            FAQ — schema.org integrado
            ═══════════════════════════════════ */}
        <section className="border-b border-rule">
          <div className="max-w-site mx-auto px-6 py-20">
            <div className="max-w-3xl mb-10">
              <p className="text-xs uppercase tracking-wider text-muted mb-3 font-medium">
                Preguntas frecuentes
              </p>
              <h2 className="font-semibold text-3xl md:text-4xl text-ink tracking-tight leading-tight">
                Lo que preguntan otros directores de academia.
              </h2>
            </div>

            <div className="max-w-3xl divide-y divide-rule border-y border-rule">
              {faqs.map((f, i) => (
                <details key={i} className="group py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-medium text-ink text-base pr-4">
                      {f.q}
                    </h3>
                    <span className="text-muted text-2xl group-open:rotate-45 transition-transform flex-shrink-0">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-muted leading-relaxed pr-8">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════
            CTA final — demo
            ═══════════════════════════════════ */}
        <section className="bg-navy text-white">
          <div className="max-w-site mx-auto px-6 py-20 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <h2 className="font-semibold text-3xl md:text-4xl tracking-tight leading-tight">
                Te enseñamos Acertlio en 30 minutos.
              </h2>
              <p className="mt-4 text-white/80 leading-relaxed max-w-2xl">
                Videollamada. Sin PowerPoint. Te mostramos el panel del
                profesor, la corrección IA y cómo asignar mocks. Después
                decides si te sirve.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link href="/contacto?asunto=demo">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-ink"
                >
                  Solicitar demo gratuita
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </>
  );
}
