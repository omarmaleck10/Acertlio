import { OG_IMAGES } from "@/lib/site-config";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import { ContourRings, PaperWaves } from "@/components/marketing/relief";
import {
  PageHero,
  HeroChecks,
  MintMarquee,
  SectionHead,
  FaqSection,
  ClosingCta,
  IndependenceNote,
} from "@/components/marketing/editorial";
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
    body: "El Reading y el Use of English se corrigen solos. Con cada Writing entregado, el profesor recibe un aviso y una propuesta de nota de la IA basada en los criterios públicos de evaluación de Cambridge. Si no llega a corregirlo en el plazo que elijas, se publica la corrección de la IA. Tus profesores se dedican a enseñar, no a poner cruces.",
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
    a: "No, lo asiste. La IA da una primera corrección con puntuación por criterio y sugerencias. El profesor puede validarla tal cual, editarla o rehacerla antes de que la vea el alumno. Si no llega a tiempo (por defecto, 48 horas), se publica la corrección de la IA para que el alumno no se quede esperando. El objetivo no es prescindir del profesor, sino que el tiempo del profesor se use en pedagogía, no en poner comas.",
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
      logo: "https://acertlio.com/brand/icono-acertlio-512.png",
    },
  ],
};

const benefitTones = [
  "bg-navy text-white",
  "bg-mint-soft",
  "bg-navy-50",
  "bg-navy-50",
  "bg-mint-soft",
  "bg-navy text-white",
];

const plans = [
  { name: "Starter", plazas: "20 plazas", price: "49,95 €", year: "499,50 €/año + IVA", best: "Academia pequeña" },
  { name: "Pro", plazas: "50 plazas", price: "89,95 €", year: "899,50 €/año + IVA", best: "Varios grupos y profesores", popular: true },
  { name: "Business", plazas: "100 plazas", price: "149,95 €", year: "1.499,50 €/año + IVA", best: "Academia mediana" },
  { name: "Enterprise", plazas: "Más de 100 plazas", price: "250 €", from: true, year: "Anual a medida", best: "Franquicia o red de academias" },
];

// Panel de ejemplo para la portada (datos de muestra, no de clientes).
function TeacherPanelMock() {
  const rows = [
    { n: "Lucía M.", l: "B2", r: 78, w: 15 },
    { n: "Pablo R.", l: "B2", r: 64, w: 12 },
    { n: "Irene G.", l: "C1", r: 71, w: 14 },
    { n: "Jorge S.", l: "B2", r: 52, w: 10 },
  ];
  return (
    <div className="overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between bg-navy-50 px-5 py-3">
        <p className="font-display text-sm font-semibold">Grupo B2 · martes y jueves</p>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-muted">Ejemplo</span>
      </div>
      <div className="grid grid-cols-3 gap-3 px-5 pt-5">
        {[
          { k: "Alumnos", v: "8" },
          { k: "Media Reading", v: "66 %" },
          { k: "Writings por revisar", v: "3" },
        ].map((s) => (
          <div key={s.k} className="rounded-2xl bg-paper p-3">
            <p className="text-[11px] text-muted">{s.k}</p>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums">{s.v}</p>
          </div>
        ))}
      </div>
      <table className="mt-4 w-full text-xs">
        <thead>
          <tr className="text-left text-muted">
            <th className="px-5 py-2 font-normal">Alumno</th>
            <th className="py-2 font-normal">Nivel</th>
            <th className="py-2 font-normal">Reading</th>
            <th className="px-5 py-2 text-right font-normal">Writing</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {rows.map((r) => (
            <tr key={r.n}>
              <td className="px-5 py-2.5 font-medium">{r.n}</td>
              <td className="py-2.5 text-muted">{r.l}</td>
              <td className="py-2.5">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-16 overflow-hidden rounded-full bg-paper">
                    <span className="block h-full rounded-full bg-navy" style={{ width: `${r.r}%` }} />
                  </span>
                  <span className="tabular-nums text-muted">{r.r} %</span>
                </span>
              </td>
              <td className="px-5 py-2.5 text-right tabular-nums">{r.w}/20</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="m-5 rounded-2xl bg-mint-soft p-3 text-[11px] leading-relaxed text-navy">
        <span className="font-semibold">Corrección IA lista:</span> Jorge S. · Essay. Revísala y
        ajusta la nota si hace falta.
      </div>
    </div>
  );
}

export default function AcademiasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <MarketingHeader />

      <main>
        <PageHero
          kicker="Para academias de idiomas"
          title="Simulacros tipo Cambridge para tu academia."
          lead={
            <p>
              Simulacros de preparación de A2 a C2 en formato por ordenador, con una
              primera corrección del Writing por IA basada en los criterios públicos de
              evaluación de Cambridge. Tus profesores dedican menos tiempo a corregir y
              más a enseñar.
            </p>
          }
          actions={
            <>
              <Link href="/contacto?asunto=demo">
                <Button size="lg">Solicitar demo gratuita</Button>
              </Link>
              <Link href="/empezar/academia">
                <Button variant="ghost" size="lg" className="border border-white/25 text-white hover:bg-white/10">
                  Probar 14 días gratis
                </Button>
              </Link>
            </>
          }
          footnote={
            <>
              <HeroChecks items={["Sin permanencia", "Datos alojados en la UE", "18 mocks + 250 ejercicios"]} />
              <p className="mt-6 max-w-xl border-l-2 border-white/20 pl-3 text-xs leading-relaxed text-white/60">
                Acertlio es independiente: no está afiliada ni autorizada por Cambridge
                University Press &amp; Assessment. Contenido original con el formato de los
                exámenes Cambridge.
              </p>
            </>
          }
          aside={<TeacherPanelMock />}
        />

        <MintMarquee
          words={["Panel del profesor", "Grupos", "Informes", "Corrección IA", "A2 Key", "B1 Preliminary", "B2 First", "C1 Advanced", "C2 Proficiency"]}
        />

        {/* 01 · El problema */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="01" label="El problema" title="Tus profesores no dan más de sí corrigiendo Writings." />
            <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <article className="relative flex min-h-[340px] flex-col overflow-hidden rounded-[24px] bg-mint p-8 pb-32 text-navy">
                <p className="text-sm text-navy/70">Ejemplo calculado</p>
                <p className="mt-3 font-display text-7xl font-semibold tracking-[-0.04em] tabular-nums">16 h</p>
                <p className="mt-1 font-display text-lg font-semibold">a la semana por profesor</p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy/80">
                  4 grupos de 8 alumnos, 2 Writings por semana cada uno y unos 15 minutos
                  por texto.
                </p>
                <PaperWaves tone="mint" seed={7} layers={7} accent={3} className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full" />
              </article>
              <div className="space-y-4 rounded-[24px] bg-paper p-8 leading-relaxed text-muted lg:col-span-2 lg:p-10">
                <p>
                  Un Writing de B2 First bien corregido tarda entre{" "}
                  <strong className="text-ink">15 y 20 minutos</strong>: leer, puntuar
                  Content, Communicative Achievement, Organisation y Language, escribir un
                  feedback concreto y revisarlo.
                </p>
                <p>
                  Y si tus alumnos se presentan por ordenador pero han practicado en papel,
                  el formato de la pantalla puede pillarles por sorpresa el día del examen.
                </p>
                <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink">
                  La solución no es contratar más profesores. Es darles herramientas para
                  que su tiempo cuente.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · La solución */}
        <section className="bg-mint-soft/50 py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="02" label="La solución" title="Simulacros listos, corrección IA y datos que sirven." />
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                const tone = benefitTones[i % benefitTones.length];
                const dark = tone.includes("text-white");
                return (
                  <article key={b.title} className={`flex flex-col rounded-[24px] p-8 ${tone}`}>
                    <span className={`grid h-11 w-11 place-items-center rounded-full ${dark ? "bg-white/10 text-mint" : "bg-white text-navy"}`}>
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className={`mt-6 font-display text-xl font-semibold leading-snug tracking-[-0.01em] ${dark ? "" : "text-ink"}`}>
                      {b.title}
                    </h3>
                    <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{b.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 · Antes y después */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="03" label="Antes y después" title="El día a día del profesor, con y sin Acertlio." />
            <div className="mt-14 overflow-x-auto">
              <div className="min-w-[680px] overflow-hidden rounded-[24px] ring-1 ring-rule">
                <div className="grid grid-cols-12 bg-paper text-sm">
                  <p className="col-span-4 p-5 font-display font-semibold text-ink">Tarea</p>
                  <p className="col-span-4 p-5 text-muted">Sin Acertlio</p>
                  <p className="col-span-4 bg-navy p-5 font-display font-semibold text-white">Con Acertlio</p>
                </div>
                {comparison.map((c) => (
                  <div key={c.task} className="grid grid-cols-12 border-t border-rule text-sm">
                    <p className="col-span-4 p-5 font-medium text-ink">{c.task}</p>
                    <p className="col-span-4 flex items-start gap-2 p-5 text-muted">
                      <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-bad" />
                      {c.before}
                    </p>
                    <p className="col-span-4 flex items-start gap-2 bg-navy-50 p-5 text-ink">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-ok" />
                      {c.after}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 · Cómo funciona */}
        <section className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
          <ContourRings tone="dark" seed={61} rings={14} accent={6} cx={95} cy={10} spread={90} className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
          <div className="relative max-w-site mx-auto px-6">
            <SectionHead
              dark
              n="04"
              label="Cómo funciona"
              title="Cuatro pasos. Sin formación previa."
              lead="Darte de alta lleva unos minutos. Después invitas a profesores y alumnos por email y cada uno entra con su contraseña."
            />
            <ol className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {flow.map((s) => (
                <li key={s.n} className="rounded-[24px] bg-white/[0.06] p-7 ring-1 ring-white/10 backdrop-blur">
                  <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-mint tabular-nums">{s.n}</p>
                  <h3 className="mt-5 font-display text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{s.b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 · Planes */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead
              n="05"
              label="Planes y precios"
              title="Precio cerrado por tramo de plazas."
              lead="Cada plan incluye un número de plazas de alumno. Cuando un alumno termina el curso, su plaza se libera para otro."
            />
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {plans.map((p) => {
                const dark = !!p.popular;
                return (
                  <article key={p.name} className={`flex flex-col rounded-[24px] p-7 ${dark ? "bg-navy text-white" : "bg-paper"}`}>
                    <div className="flex items-center justify-between">
                      <h3 className={`font-display text-xl font-semibold ${dark ? "" : "text-ink"}`}>{p.name}</h3>
                      {p.popular && <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-navy">Recomendado</span>}
                    </div>
                    <p className={`mt-1 text-sm ${dark ? "text-white/70" : "text-muted"}`}>{p.plazas}</p>
                    <p className={`mt-6 font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums ${dark ? "" : "text-ink"}`}>
                      {p.from && <span className={`block text-sm font-normal tracking-normal ${dark ? "text-white/60" : "text-muted"}`}>Desde</span>}
                      {p.price}
                      <span className={`block text-sm font-normal tracking-normal ${dark ? "text-white/60" : "text-muted"}`}>al mes + IVA</span>
                    </p>
                    <p className={`mt-1 text-xs ${dark ? "text-white/60" : "text-muted"}`}>o {p.year}</p>
                    <p className={`mt-6 border-t pt-4 text-sm ${dark ? "border-white/15 text-white/80" : "border-rule text-muted"}`}>{p.best}</p>
                  </article>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-muted">
              Con el pago anual pagas 10 mensualidades y tienes 12 meses.{" "}
              <Link href="/precios?tab=academias" className="font-medium text-navy underline underline-offset-4">
                Ver qué incluye cada plan
              </Link>
            </p>
          </div>
        </section>

        <FaqSection
          n="06"
          title="Lo que preguntan otros directores."
          intro={
            <p>
              ¿Prefieres hablarlo?{" "}
              <Link href="/contacto?asunto=demo" className="font-medium text-navy underline underline-offset-4">
                Pide una demo
              </Link>{" "}
              de 30 minutos.
            </p>
          }
          faqs={faqs}
        />

        <ClosingCta
          n="07"
          label="Demo"
          title="Te enseñamos Acertlio en 30 minutos."
          text="Por videollamada y sin presentaciones: el panel del profesor, la corrección IA y cómo asignar simulacros. Después decides si te sirve."
          seed={47}
          actions={
            <>
              <Link href="/contacto?asunto=demo">
                <Button size="lg" className="bg-navy text-white hover:bg-navy-700">Solicitar demo gratuita</Button>
              </Link>
              <Link href="/empezar/academia">
                <Button size="lg" variant="secondary" className="border-transparent">Probar 14 días gratis</Button>
              </Link>
            </>
          }
        />

        <IndependenceNote extra="Los simulacros son contenido original con el formato de los exámenes Cambridge." />
      </main>

      <MarketingFooter />
    </>
  );
}
