import { emailLayout, stripHtml, escapeHtml } from "./layout";
import { siteConfig } from "@/lib/site-config";

/**
 * Emails del final de la prueba de una academia:
 *   1. Recordatorio dos semanas antes (o a mitad de prueba si es más corta)
 *   2. Último aviso, cuando quedan 3 días o menos
 *   3. La prueba ha terminado y la cuenta se ha dado de baja
 *   + aviso interno a Acertlio (hola@) para que Omar pueda llamar a la academia
 */

const P = 'style="margin: 0 0 16px 0;"';
const H1 =
  'style="font-size: 24px; font-weight: 600; color: #071F44; margin: 0 0 16px 0; line-height: 1.3;"';

function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] || fullName;
}

export function formatDateEs(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Madrid",
  });
}

type Params = {
  adminName: string;
  academyName: string;
  planName: string;
  trialEndsAt: string;
  studentCount: number;
};

function usageLine(n: number) {
  if (n === 0) return "Todavía no habéis dado de alta a ningún alumno: estáis a tiempo de probarlo con un grupo.";
  return `Ahora mismo tenéis ${n} ${n === 1 ? "alumno" : "alumnos"} en Acertlio. Sus resultados se quedan guardados.`;
}

export function academyTrialReminderEmail(p: Params & { last: boolean }) {
  const name = escapeHtml(firstName(p.adminName));
  const academy = escapeHtml(p.academyName);
  const date = formatDateEs(p.trialEndsAt);
  const content = p.last
    ? `
    <h1 ${H1}>${name}, la prueba de ${academy} termina el ${date}.</h1>
    <p ${P}>Quedan muy pocos días. ${usageLine(p.studentCount)}</p>
    <p ${P}><strong>¿Queréis seguir con Acertlio?</strong> Responde a este email
    con un «sí» y lo dejamos todo activo con vuestro plan ${escapeHtml(p.planName)}.</p>
    <p ${P}>Si no nos decís nada, el ${date} la cuenta de la academia se dará
    de baja y profesores y alumnos dejarán de tener acceso.</p>
  `
    : `
    <h1 ${H1}>${name}, vuestra prueba de Acertlio termina el ${date}.</h1>
    <p ${P}>Quedan unas dos semanas de prueba gratis para ${academy}. ${usageLine(p.studentCount)}</p>
    <p ${P}><strong>¿Queréis renovar?</strong> Responde a este email y lo dejamos
    activo con vuestro plan ${escapeHtml(p.planName)}, sin cortes. Si queréis
    cambiar de plan o tenéis dudas, también nos lo puedes decir respondiendo.</p>
    <p ${P}>Si no queréis seguir, no tenéis que hacer nada: al terminar la prueba
    la cuenta se da de baja y no se cobra nada.</p>
  `;
  return {
    subject: p.last
      ? `Últimos días de prueba de ${p.academyName} en Acertlio`
      : `Vuestra prueba de Acertlio termina el ${date}`,
    htmlContent: emailLayout({
      title: "Vuestra prueba termina pronto",
      previewText: `La prueba gratis de ${p.academyName} termina el ${date}. ¿Queréis seguir?`,
      content,
      ctaLabel: "Ver nuestro plan",
      ctaUrl: `${siteConfig.url}/academia/facturacion`,
      footerNote:
        "Recibes este email porque tu academia está en el periodo de prueba de Acertlio. Para renovar o resolver dudas, responde a este correo.",
    }),
    textContent:
      stripHtml(content) + `\n\nVuestro plan: ${siteConfig.url}/academia/facturacion`,
  };
}

export function academyTrialEndedEmail(p: Params) {
  const name = escapeHtml(firstName(p.adminName));
  const academy = escapeHtml(p.academyName);
  const content = `
    <h1 ${H1}>${name}, la prueba de ${academy} ha terminado.</h1>
    <p ${P}>Como no hemos recibido respuesta, hemos dado de baja la cuenta de la
    academia. Profesores y alumnos ya no pueden entrar, y no se ha cobrado nada.</p>
    <p ${P}>Los datos se quedan guardados por si queréis volver. Si cambiáis de
    idea, responde a este email y la reactivamos.</p>
    <p ${P}>Gracias por haber probado Acertlio.</p>
  `;
  return {
    subject: `La prueba de ${p.academyName} en Acertlio ha terminado`,
    htmlContent: emailLayout({
      title: "La prueba ha terminado",
      previewText: "Hemos dado de baja la cuenta. Si queréis volver, responde a este email.",
      content,
      footerNote: "Este es el último aviso sobre la prueba de tu academia.",
    }),
    textContent: stripHtml(content),
  };
}

/** Aviso interno para hola@acertlio.com. */
export function academyTrialInternalEmail(p: Params & { event: "reminder" | "last" | "ended"; adminEmail: string }) {
  const what =
    p.event === "ended"
      ? "ha terminado la prueba y se ha dado de baja"
      : p.event === "last"
        ? "recibe el último aviso (quedan 3 días o menos)"
        : "recibe el aviso de que la prueba termina en unas dos semanas";
  const content = `
    <h1 ${H1}>${escapeHtml(p.academyName)} ${what}.</h1>
    <p ${P}>Contacto: ${escapeHtml(p.adminName)} · ${escapeHtml(p.adminEmail)}<br/>
    Plan: ${escapeHtml(p.planName)} · Alumnos: ${p.studentCount}<br/>
    Fin de la prueba: ${formatDateEs(p.trialEndsAt)}</p>
    <p ${P}>Si responden que quieren seguir, reactívala desde el panel de
    superadmin → Academias.</p>
  `;
  return {
    subject: `[Acertlio] ${p.academyName}: ${p.event === "ended" ? "baja por fin de prueba" : "aviso de fin de prueba"}`,
    htmlContent: emailLayout({
      title: "Aviso interno",
      content,
      ctaLabel: "Abrir academias",
      ctaUrl: `${siteConfig.url}/admin/academias`,
    }),
    textContent: stripHtml(content),
  };
}
