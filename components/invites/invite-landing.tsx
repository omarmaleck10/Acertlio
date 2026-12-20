import Link from "next/link";
import {
  BarChart3,
  CalendarCheck,
  CreditCard,
  Dumbbell,
  Mail,
  Monitor,
  Sparkles,
  Users,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { HeroBackdrop } from "@/components/marketing/hero-backdrop";
import { InviteSignupForm } from "@/components/invites/invite-signup-form";
import { CATALOG } from "@/lib/catalog";
import type { AcademyInvite } from "@/lib/invites";
import { SEATS_BY_PLAN, PLAN_LABELS } from "@/lib/academies/create-academy";
import { siteConfig } from "@/lib/site-config";


function trialLabel(days: number): string {
  if (days % 30 === 0) {
    const m = days / 30;
    return m === 1 ? "1 mes" : `${m} meses`;
  }
  return `${days} días`;
}

const DEFAULT_MESSAGE =
  "Gracias por dedicarnos vuestro tiempo. Hemos creado Acertlio para que preparar Cambridge en una academia sea más fácil: simulacros en el formato del examen por ordenador, el Writing corregido en minutos y una visión clara de cómo va cada alumno. Nos encantaría que lo probéis con vuestros grupos y nos contéis qué os falta.";

export function InviteLanding({ invite }: { invite: AcademyInvite }) {
  const plan = (["starter", "pro", "business"].includes(invite.plan) ? invite.plan : "pro") as
    | "starter"
    | "pro"
    | "business";
  const label = trialLabel(invite.trial_days);
  const mocks = CATALOG.reduce((a, l) => a + l.mocks, 0);
  const practice = CATALOG.reduce((a, l) => a + l.practice.reduce((b, p) => b + p.count, 0), 0);
  const greetingName = invite.contact_name?.split(" ")[0];

  const includes = [
    { icon: Users, t: `${SEATS_BY_PLAN[plan]} plazas de alumno`, d: `Plan ${PLAN_LABELS[plan]}, o el que elijas al registrarte.` },
    { icon: Monitor, t: `${mocks} simulacros completos`, d: "De A2 Key a C2 Proficiency, en el formato del examen por ordenador." },
    { icon: Sparkles, t: "Writing corregido con IA", d: "Nota y feedback en menos de un minuto. El profesor la revisa y la ajusta." },
    { icon: Dumbbell, t: `${practice} ejercicios de práctica`, d: "Por niveles y por partes del examen, con explicación en español." },
    { icon: BarChart3, t: "Panel del profesor e informes", d: "Grupos, asignaciones y el progreso de cada alumno." },
    { icon: CreditCard, t: "Sin tarjeta", d: `${label} gratis sin pedir datos de pago.` },
  ];

  return (
    <main className="min-h-screen bg-white">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="max-w-site mx-auto flex h-16 items-center justify-between px-6">
          <Logo variant="light" />
          <Link href="/login" className="text-sm text-white/80 hover:text-white">
            ¿Ya tienes cuenta? Entrar
          </Link>
        </div>
      </header>

      {/* Agradecimiento */}
      <section className="relative overflow-hidden bg-navy text-white">
        <HeroBackdrop />
        <div className="relative max-w-site mx-auto px-6 pb-36 pt-32 lg:pb-44 lg:pt-40">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            Invitación personal para {invite.academy_name}
          </p>
          <h1 className="mt-6 max-w-[20ch] font-display text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            Gracias por confiar en Acertlio{greetingName ? `, ${greetingName}` : ""}.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/80">
            Queremos que {invite.academy_name} sea de las primeras academias en
            usar Acertlio. Por eso esta invitación os da{" "}
            <strong className="font-semibold text-white">{label} gratis</strong>, sin
            tarjeta y sin compromiso.
          </p>
        </div>
      </section>

      <section className="relative">
        <div className="max-w-site mx-auto grid grid-cols-1 gap-10 px-6 lg:grid-cols-12">
          {/* Columna izquierda: carta + qué incluye + cómo sigue */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7 lg:pt-16">
            <figure className="rounded-[28px] bg-white p-8 shadow-[0_30px_80px_-30px_rgba(7,31,68,0.35)] ring-1 ring-rule lg:-mt-28 lg:p-10">
              <blockquote className="whitespace-pre-line text-lg leading-relaxed text-body">
                {invite.personal_message?.trim() || DEFAULT_MESSAGE}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src="/brand/icono-acertlio.svg" alt="" className="h-10 w-10 rounded-xl" />
                <span>
                  <span className="block font-display font-semibold text-ink">Omar Maleck</span>
                  <span className="block text-sm text-muted">Fundador de Acertlio</span>
                </span>
              </figcaption>
            </figure>

            <h2 className="mt-16 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
              Lo que incluye vuestra invitación
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {includes.map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl bg-paper p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-navy">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                  </span>
                  <p className="mt-3 font-display font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-16 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
              Cómo empezar
            </h2>
            <ol className="mt-8 space-y-5">
              {[
                ["Crea la cuenta", "Con el formulario de esta página. Tarda dos minutos."],
                ["Invita a tus profesores y da de alta a tus alumnos", "Desde el panel de academia, por grupos."],
                ["Asigna simulacros y ejercicios", "Y sigue el progreso de cada alumno en los informes."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-ink">{t}</span>
                    <span className="block text-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-16 flex gap-4 rounded-[24px] bg-mint-soft p-6">
              <CalendarCheck className="mt-0.5 h-6 w-6 flex-shrink-0 text-navy" />
              <div>
                <p className="font-display text-lg font-semibold text-ink">Cuando terminen los {label}</p>
                <p className="mt-1 leading-relaxed text-body">
                  Dos semanas antes os escribimos para preguntaros si queréis seguir.
                  Si no seguís, la cuenta se da de baja al terminar y no se cobra
                  nada: no os pedimos tarjeta para empezar.
                </p>
              </div>
            </div>

            <p className="mb-20 mt-10 flex items-center gap-2 text-sm text-muted">
              <Mail className="h-4 w-4" /> ¿Dudas? Escríbenos a{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-navy underline underline-offset-4">
                {siteConfig.email}
              </a>
            </p>
          </div>

          {/* Columna derecha: formulario */}
          <aside className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <div className="-mt-24 rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(7,31,68,0.35)] ring-1 ring-rule sm:p-8 lg:sticky lg:top-6 lg:-mt-28">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 font-display text-xs font-semibold text-navy">
                {label} gratis
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                Activa vuestra cuenta
              </h2>
              <p className="mb-6 mt-1 text-sm text-muted">
                Esta invitación es solo para {invite.academy_name}.
              </p>
              <InviteSignupForm
                code={invite.code}
                plan={plan}
                academyName={invite.academy_name}
                contactName={invite.contact_name ?? ""}
                contactEmail={invite.contact_email ?? ""}
                trialLabel={label}
              />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export function InviteUnavailable({ used }: { used: boolean }) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-navy px-6 text-white">
      <HeroBackdrop />
      <div className="relative max-w-lg text-center">
        <Logo variant="light" className="mx-auto h-8" />
        <h1 className="mt-10 font-display text-4xl font-semibold tracking-[-0.03em]">
          {used ? "Esta invitación ya está activada." : "Esta invitación no está disponible."}
        </h1>
        <p className="mt-4 text-lg text-white/75">
          {used
            ? "La cuenta de la academia ya se creó con este código. Entra con tu email y tu contraseña."
            : "Puede que haya caducado o que el enlace no esté completo. Si crees que es un error, escríbenos."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {used && (
            <Link href="/login" className="inline-flex h-12 items-center rounded-full bg-mint px-7 font-display font-semibold text-navy">
              Entrar
            </Link>
          )}
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 font-display font-semibold text-white hover:bg-white/10"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </main>
  );
}
