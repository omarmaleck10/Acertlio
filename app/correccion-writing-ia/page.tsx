import { OG_IMAGES } from "@/lib/site-config";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import { ContourRings } from "@/components/marketing/relief";
import {
  PageHero,
  HeroChecks,
  MintMarquee,
  SectionHead,
  FaqSection,
  ClosingCta,
  IndependenceNote,
} from "@/components/marketing/editorial";
import { Clock, Target, FileText, Zap, Award, Users, X, Check, ArrowRight } from "lucide-react";

// ═════════════════════════════════════════════════════
// SEO metadata
// ═════════════════════════════════════════════════════
export const metadata: Metadata = {
  title: { absolute: "Corrección de Writing Cambridge con IA en menos de un minuto | Acertlio" },
  description:
    "Haz el Writing de tu simulacro B1, B2, C1 o C2 y la IA lo corrige en menos de un minuto con los 4 criterios públicos de evaluación de Cambridge (Content, Communicative Achievement, Organisation, Language). Feedback en español. Prueba 7 días gratis.",
  alternates: { canonical: "/correccion-writing-ia" },
  keywords: [
    "corrección writing cambridge",
    "corrector writing cambridge",
    "cambridge writing checker español",
    "corregir writing con IA español",
    "puntuar writing cambridge automático",
    "corregir writing b2 first online",
    "corregir writing c1 advanced",
  ],
  openGraph: {
    images: OG_IMAGES,
    title: "Corrección de Writing Cambridge con IA, con los 4 criterios | Acertlio",
    description:
      "Corrige tus Writings de A2 a C2 con IA en menos de un minuto. Nota por criterio con los criterios públicos de Cambridge y feedback en español.",
    url: "/correccion-writing-ia",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corrección de Writing Cambridge con IA en menos de un minuto",
    description: "Los 4 criterios públicos de evaluación de Cambridge. Feedback en español. Prueba 7 días gratis.",
  },
};

// ═════════════════════════════════════════════════════
// 3 pasos — cómo funciona
// ═════════════════════════════════════════════════════
const steps = [
  {
    n: "01",
    icon: FileText,
    t: "Escribe tu Writing en el simulacro",
    b: "Essay, email, article, review o report, según el nivel y la parte. En el editor del examen por ordenador, con temporizador y contador de palabras.",
  },
  {
    n: "02",
    icon: Zap,
    t: "La IA lo corrige en menos de un minuto",
    b: "Aplica los 4 criterios públicos de evaluación de Cambridge a la tarea y al nivel del simulacro, y prepara el feedback en español.",
  },
  {
    n: "03",
    icon: Award,
    t: "Recibe tu nota y qué mejorar",
    b: "Nota orientativa de 0 a 20 con el desglose por criterio, errores concretos con su corrección y sugerencias de vocabulario y estructura.",
  },
];

// ═════════════════════════════════════════════════════
// Los 4 criterios públicos de evaluación de Cambridge
// ═════════════════════════════════════════════════════
const criteria = [
  {
    letter: "C",
    title: "Content",
    subtitle: "Contenido",
    body: "¿Has respondido a todos los puntos que pedía la tarea? ¿Has cubierto la información necesaria? Puntúa qué tan completo y relevante es el contenido.",
  },
  {
    letter: "CA",
    title: "Communicative Achievement",
    subtitle: "Logro comunicativo",
    body: "¿Se entiende el mensaje? ¿El registro (formal o informal) es el adecuado? ¿El lector consigue lo que buscaba? Puntúa la eficacia de la comunicación.",
  },
  {
    letter: "O",
    title: "Organisation",
    subtitle: "Organización",
    body: "¿Está bien estructurado en párrafos? ¿Usas conectores lógicos? ¿Hay coherencia y cohesión? Puntúa cómo fluye el texto.",
  },
  {
    letter: "L",
    title: "Language",
    subtitle: "Lengua",
    body: "¿La gramática es correcta y variada? ¿El vocabulario es apropiado para el nivel? ¿Hay estructuras complejas cuando toca? Puntúa el dominio lingüístico.",
  },
];

// ═════════════════════════════════════════════════════
// Comparativa: Acertlio, por tu cuenta o con profesor
// ═════════════════════════════════════════════════════
const comparison = [
  { feature: "Sigue los 4 criterios públicos de evaluación de Cambridge", acertlio: true, solo: "Con las guías públicas", profesor: true },
  { feature: "Puntuación por criterio (0–5 cada uno)", acertlio: true, solo: false, profesor: "Según el profesor" },
  { feature: "Explicación en español", acertlio: true, solo: false, profesor: "Según el profesor" },
  { feature: "Respuesta en menos de un minuto", acertlio: true, solo: false, profesor: false },
  { feature: "Sugerencias de mejora concretas", acertlio: true, solo: false, profesor: true },
  { feature: "Historial de tus Writings", acertlio: true, solo: false, profesor: "Según el profesor" },
  { feature: "Precio", acertlio: "Desde 9,95 €/mes + IVA", solo: "Gratis", profesor: "Por horas" },
];

// ═════════════════════════════════════════════════════
// Ejemplo real de corrección — B2 First
// ═════════════════════════════════════════════════════
const exampleCorrection = {
  task: "B2 First — Essay task (~140-190 palabras)",
  prompt:
    'In your English class you have been talking about the environment. Now, your English teacher has asked you to write an essay. Write your essay in 140-190 words: "The best way to help the environment is to reduce car use in cities." Do you agree?',
  studentText: `Many people say that using less cars in cities is the best way to protect the environment. Although this idea has some good points, I don't completely agree because there are other important ways to help.

First of all, is true that cars produce a lot of pollution in cities. If people used public transport or bicycles more often, the air would be much cleaner. Also, cities would be less noisy and more peaceful for everyone.

However, I think there are other things equally important. For example, we should recycle more at home, use less plastic and save water. These small changes made by all people can have a big impact in the environment.

In conclusion, reducing car use is a good idea, but is not the only solution. We need to combine different actions to really help the planet.`,
  scores: {
    content: 4,
    communicative: 4,
    organisation: 4,
    language: 3,
    total: 15,
    band: "Estimación orientativa: Grade B",
  },
  feedback: `Buen essay con estructura clara (introducción, argumentos a favor, argumentos alternativos, conclusión) y registro apropiado.

**Puntos fuertes:**
• Estructura de 4 párrafos correcta y coherente
• Uso de conectores adecuados (First of all, However, In conclusion)
• Vocabulario relacionado con el tema (pollution, public transport, recycle)
• Opinión clara desde el inicio

**Áreas de mejora:**
• "using less cars" → "using fewer cars" (countable noun)
• "is true that" → "it is true that" (subject omission)
• "these small changes made by all people" → "if made by everyone, these small changes" (mejor cohesión)
• "have a big impact in the environment" → "on the environment" (preposición)
• Vocabulario podría ser más variado: prueba con "curtail", "mitigate", "diminish" en vez de repetir "reduce/less"`,
};

// ═════════════════════════════════════════════════════
// FAQ
// ═════════════════════════════════════════════════════
const faqs = [
  {
    q: "¿En qué se diferencia de pedirle a un chatbot que me corrija?",
    a: "Un chatbot genérico corrige lo que le pidas, como se lo pidas. Acertlio usa un modelo de IA (Claude, de Anthropic) con instrucciones preparadas para el Writing de cada nivel: tiene en cuenta la tarea y el número de palabras, puntúa los 4 criterios públicos de evaluación de Cambridge y te lo explica en español.",
  },
  {
    q: "¿La corrección de la IA es tan precisa como la de un profesor Cambridge examiner?",
    a: "No. Es una primera corrección orientativa, útil para practicar muchas veces, pero no sustituye a un examinador: un examinador humano capta matices que la IA puede pasar por alto. Nuestra recomendación: usar la IA para practicar rápidamente muchas veces, y contrastar con un profesor una o dos veces antes del examen.",
  },
  {
    q: "¿Qué niveles Cambridge cubre?",
    a: "A2 Key, B1 Preliminary, B2 First, C1 Advanced y C2 Proficiency. Cada nivel tiene sus propias tareas y descriptores (por ejemplo, en C2 la Part 1 pide resumir y valorar dos textos), y la IA corrige con los del nivel del simulacro.",
  },
  {
    q: "¿Puedo usarlo con mis alumnos si soy profesor?",
    a: "Sí. Si tienes una academia, mira los planes para academias: incluyen panel del profesor donde puedes asignar mocks a tus alumnos, te avisamos cuando un alumno entrega su Writing, la IA te deja una propuesta de nota que solo ves tú y tú decides la nota final. Si no llegas a tiempo, se publica la corrección de la IA. Muy útil para dar feedback rápido a grupos grandes.",
  },
  {
    q: "¿Cómo puedo probar antes de suscribirme?",
    a: "Regístrate con tu email y tienes 7 días de trial con hasta 3 mocks completos, incluyendo sus 2 Writings cada uno (6 correcciones IA de prueba). Sin tarjeta, sin permanencia.",
  },
  {
    q: "¿Cuánto tarda la corrección?",
    a: "Normalmente entre 15 y 45 segundos, según la longitud del texto.",
  },
  {
    q: "¿Guarda mis writings? ¿Los usa para entrenar?",
    a: "Guardamos tus writings y correcciones en tu cuenta privada para que puedas revisar tu progreso. No los usamos para entrenar ningún modelo, y Anthropic no usa lo que le enviamos por su API para entrenar. La base de datos está en Frankfurt (Supabase), cifrada en reposo y en tránsito, y tratamos tus datos según el RGPD.",
  },
];

// ═════════════════════════════════════════════════════
// Schema.org: Product + FAQPage + HowTo
// ═════════════════════════════════════════════════════
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Corrección de Writing Cambridge con IA — Acertlio",
      description:
        "Corrección del Writing con IA que aplica los 4 criterios públicos de evaluación de Cambridge (Content, Communicative Achievement, Organisation, Language). Nota orientativa de 0 a 20 y feedback específico en español.",
      brand: { "@type": "Brand", name: "Acertlio" },
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        price: "9.95",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "HowTo",
      name: "Cómo corregir tu Writing Cambridge con IA",
      totalTime: "PT1M",
      step: steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.t,
        text: s.b,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

function ComparisonCell({ value, highlight }: { value: boolean | string; highlight?: boolean }) {
  if (value === true) {
    return (
      <span className="flex items-center justify-center">
        <Check className={`h-5 w-5 ${highlight ? "text-mint" : "text-ok"}`} strokeWidth={2.5} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="flex items-center justify-center">
        <X className="h-5 w-5 text-bad/60" strokeWidth={2} />
      </span>
    );
  }
  return <span className={`block text-center text-sm ${highlight ? "text-white" : "text-muted"}`}>{value}</span>;
}

const scoreRows = (s: typeof exampleCorrection.scores) => [
  { l: "Content", v: s.content },
  { l: "Communicative Achievement", v: s.communicative },
  { l: "Organisation", v: s.organisation },
  { l: "Language", v: s.language },
];

function ScoreCard({ compact }: { compact?: boolean }) {
  const s = exampleCorrection.scores;
  return (
    <div className="rounded-[20px] bg-white p-6 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">B2 First · Writing Part 1 · Essay</p>
        <span className="rounded-full bg-paper px-2 py-0.5 text-[10px] text-muted">Ejemplo</span>
      </div>
      <p className="mt-2 font-display text-5xl font-semibold tracking-tight tabular-nums">
        {s.total}
        <span className="text-xl text-muted"> / 20</span>
      </p>
      <p className="mt-1 text-xs text-muted">{s.band}</p>
      <div className="mt-5 space-y-2.5">
        {scoreRows(s).map((c) => (
          <div key={c.l} className="flex items-center gap-3">
            <span className="w-44 truncate text-xs text-muted">{c.l}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
              <span className="block h-full rounded-full bg-navy" style={{ width: `${c.v * 20}%` }} />
            </span>
            <span className="w-8 text-right text-xs tabular-nums">{c.v}/5</span>
          </div>
        ))}
      </div>
      {compact && (
        <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
          Buena estructura y conectores variados. Revisa: &ldquo;less cars&rdquo; → &ldquo;fewer
          cars&rdquo; e &ldquo;is true that&rdquo; → &ldquo;it is true that&rdquo;.
        </p>
      )}
    </div>
  );
}

// Pinta el feedback con los títulos en negrita (**así**) y las viñetas.
function Feedback({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-ink">
      {text.split("\n\n").map((block, i) => {
        const lines = block.split("\n");
        return (
          <div key={i}>
            {lines.map((line, j) => {
              const title = line.match(/^\*\*(.+)\*\*$/);
              if (title) return <p key={j} className="font-display font-semibold">{title[1]}</p>;
              if (line.startsWith("•"))
                return (
                  <p key={j} className="mt-1 flex gap-2 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-navy/40" />
                    <span>{line.slice(1).trim()}</span>
                  </p>
                );
              return <p key={j}>{line}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

const criteriaTones = ["bg-navy text-white", "bg-mint-soft", "bg-navy-50", "bg-mint text-navy"];

export default function CorreccionWritingIAPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <MarketingHeader />

      <main>
        <PageHero
          kicker="Corrección de Writing con IA"
          title="Tu Writing corregido en menos de un minuto."
          lead={
            <p>
              Haz el Writing de tu simulacro y la IA aplica los{" "}
              <strong className="font-semibold text-white">4 criterios públicos de evaluación de Cambridge</strong>: nota
              por criterio y feedback concreto{" "}
              <strong className="font-semibold text-white">en español</strong>. Del A2 Key al C2 Proficiency.
            </p>
          }
          actions={
            <>
              <Link href="/empezar">
                <Button size="lg">Probar gratis 7 días</Button>
              </Link>
              <Link href="/precios?tab=alumnos">
                <Button variant="ghost" size="lg" className="border border-white/25 text-white hover:bg-white/10">
                  Desde 9,95 €/mes + IVA
                </Button>
              </Link>
            </>
          }
          footnote={<HeroChecks items={["Sin tarjeta para probar", "Hasta 10 Writings al día", "Feedback en español"]} />}
          aside={<ScoreCard compact />}
        />

        <MintMarquee words={["Content", "Communicative Achievement", "Organisation", "Language", "Essay", "Email", "Article", "Review", "Report"]} />

        {/* 01 · El problema */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="01" label="El problema" title="Practicar Writing sin feedback es perder el tiempo." />
            <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <div className="space-y-4 rounded-[24px] bg-paper p-8 leading-relaxed text-muted lg:col-span-2 lg:p-10">
                <p>
                  En Reading y Use of English sabes enseguida si vas bien, porque las
                  respuestas son objetivas. El Writing no: un texto sin corregir no te dice
                  si tu vocabulario ya es de B2 o todavía de B1, ni si tu estructura vale un
                  3 o un 5.
                </p>
                <p>
                  Normalmente hay dos caminos: esperar a que un profesor te lo corrija, que
                  lleva días y cuesta dinero, o corregirte tú sin saber qué criterio te está
                  bajando la nota.
                </p>
                <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink">
                  Con Acertlio escribes, ves la corrección, aprendes y repites.
                </p>
              </div>
              <article className="relative flex min-h-[320px] flex-col overflow-hidden rounded-[24px] bg-navy p-8 text-white">
                <ContourRings tone="dark" seed={19} rings={12} accent={5} cx={90} cy={90} spread={80} className="pointer-events-none absolute inset-0 h-full w-full" />
                <div className="relative">
                  <Clock className="h-6 w-6 text-mint" />
                  <p className="mt-6 font-display text-6xl font-semibold tracking-[-0.04em] tabular-nums">15–45 s</p>
                  <p className="mt-2 text-sm text-white/75">
                    lo que suele tardar la corrección, según la longitud del texto.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 02 · Cómo funciona */}
        <section className="bg-mint-soft/50 py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="02" label="Cómo funciona" title="Tres pasos y tu Writing está corregido." />
            <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.n} className="flex flex-col rounded-[24px] bg-white p-8 ring-1 ring-rule">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-mint-soft text-navy">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-navy/20 tabular-nums">{s.n}</span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-ink">{s.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{s.b}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 03 · Los 4 criterios */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead
              n="03"
              label="Qué evalúa la IA"
              title="Los 4 criterios públicos de evaluación de Cambridge."
              lead="Cada criterio se puntúa de 0 a 5. La suma da una nota orientativa sobre 20."
            />
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
              {criteria.map((c, i) => {
                const tone = criteriaTones[i];
                const dark = tone.includes("text-white");
                return (
                  <article key={c.letter} className={`flex gap-5 rounded-[24px] p-8 ${tone}`}>
                    <span
                      className={`grid h-14 w-14 flex-shrink-0 place-items-center rounded-2xl font-display text-lg font-semibold ${
                        dark ? "bg-mint text-navy" : "bg-navy text-white"
                      }`}
                    >
                      {c.letter}
                    </span>
                    <div>
                      <h3 className={`font-display text-xl font-semibold ${dark ? "" : "text-ink"}`}>{c.title}</h3>
                      <p className={`mt-0.5 text-sm ${dark ? "text-white/60" : "opacity-70"}`}>{c.subtitle}</p>
                      <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/80" : "opacity-90"}`}>{c.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04 · Ejemplo */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="04" label="Ejemplo" title="Así corrige la IA un Writing de B2 First." />
            <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="space-y-5">
                <div className="rounded-[24px] bg-navy-50 p-7">
                  <p className="text-sm font-semibold text-navy">{exampleCorrection.task}</p>
                  <p className="mt-2 text-sm italic leading-relaxed text-muted">{exampleCorrection.prompt}</p>
                </div>
                <div className="rounded-[24px] bg-white p-7 ring-1 ring-rule">
                  <p className="text-sm text-muted">Texto del alumno</p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">{exampleCorrection.studentText}</p>
                </div>
              </div>
              <div className="space-y-5">
                <ScoreCard />
                <div className="rounded-[24px] bg-mint-soft p-7">
                  <p className="mb-3 text-sm text-muted">Feedback de la IA</p>
                  <Feedback text={exampleCorrection.feedback} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 · Comparativa */}
        <section className="py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead
              n="05"
              label="Comparativa"
              title="Acertlio, corregirte por tu cuenta o esperar a un profesor."
              lead="Un profesor sigue siendo la mejor referencia antes del examen. La corrección con IA sirve para practicar mucho entre medias, con nota por criterio y explicación en español."
            />
            <div className="mt-14 overflow-x-auto">
              <div className="min-w-[720px] overflow-hidden rounded-[24px] ring-1 ring-rule">
                <div className="grid grid-cols-12 bg-paper text-sm">
                  <p className="col-span-6 p-5" />
                  <p className="col-span-2 bg-navy p-5 text-center font-display font-semibold text-white">Acertlio</p>
                  <p className="col-span-2 p-5 text-center text-muted">Por tu cuenta</p>
                  <p className="col-span-2 p-5 text-center text-muted">Profesor</p>
                </div>
                {comparison.map((row) => (
                  <div key={row.feature} className="grid grid-cols-12 items-center border-t border-rule">
                    <p className="col-span-6 p-5 text-sm font-medium text-ink">{row.feature}</p>
                    <div className="col-span-2 flex h-full items-center justify-center bg-navy p-5">
                      <ComparisonCell value={row.acertlio} highlight />
                    </div>
                    <div className="col-span-2 p-5"><ComparisonCell value={row.solo} /></div>
                    <div className="col-span-2 p-5"><ComparisonCell value={row.profesor} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 06 · Para quién */}
        <section className="bg-mint-soft/50 py-24 lg:py-32">
          <div className="max-w-site mx-auto px-6">
            <SectionHead n="06" label="Para quién es" title="Para practicar el Writing todas las veces que haga falta." />
            <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <article className="relative flex min-h-[340px] flex-col overflow-hidden rounded-[24px] bg-mint p-8 text-navy">
                <Target className="h-6 w-6" />
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em]">Alumnos que preparan Cambridge</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/80">
                  Con el plan de alumno (9,95 €/mes + IVA) corriges hasta 10 Writings al día,
                  sin esperar a nadie.
                </p>
                <Link href="/precios?tab=alumnos" className="mt-auto inline-flex items-center gap-1.5 pt-8 font-display text-sm font-semibold transition-all hover:gap-2.5">
                  Plan de alumno <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
              <article className="flex flex-col rounded-[24px] bg-white p-8 ring-1 ring-rule">
                <Users className="h-6 w-6 text-navy" />
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">Profesores</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  En una academia, el profesor recibe un aviso con cada Writing entregado y
                  una propuesta de nota de la IA. Él decide la nota final. Más tiempo para enseñar y menos poniendo cruces rojas.
                </p>
              </article>
              <article className="relative flex flex-col overflow-hidden rounded-[24px] bg-navy p-8 text-white">
                <ContourRings tone="dark" seed={37} rings={10} accent={4} cx={100} cy={100} spread={80} className="pointer-events-none absolute inset-0 h-full w-full" />
                <div className="relative flex flex-1 flex-col">
                  <Award className="h-6 w-6 text-mint" />
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em]">Academias de idiomas</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Planes desde 20 plazas con panel del profesor, grupos, informes y
                    corrección IA que el profesor puede revisar.
                  </p>
                  <Link href="/academias" className="mt-auto inline-flex items-center gap-1.5 pt-8 font-display text-sm font-semibold transition-all hover:gap-2.5">
                    Planes para academias <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <FaqSection
          n="07"
          title="Lo que nos preguntan."
          intro={
            <p>
              ¿Algo más?{" "}
              <Link href="/contacto" className="font-medium text-navy underline underline-offset-4">
                Escríbenos
              </Link>
              .
            </p>
          }
          faqs={faqs}
        />

        <ClosingCta
          n="08"
          label="Empieza hoy"
          title="Corrige tu próximo Writing con IA."
          text="7 días gratis, sin tarjeta. Incluye hasta 3 simulacros con sus 6 correcciones de Writing."
          seed={29}
          actions={
            <>
              <Link href="/empezar">
                <Button size="lg" className="bg-navy text-white hover:bg-navy-700">Probar gratis 7 días</Button>
              </Link>
              <Link href="/prueba">
                <Button size="lg" variant="secondary" className="border-transparent">Prueba rápida sin registro</Button>
              </Link>
            </>
          }
        />

        <IndependenceNote />
      </main>

      <MarketingFooter />
    </>
  );
}
