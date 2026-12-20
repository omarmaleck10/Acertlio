import { emailLayout, stripHtml, escapeHtml } from "./layout";
import { siteConfig } from "@/lib/site-config";

/**
 * Emails del ciclo de prueba del alumno individual (registro sin tarjeta):
 *   1. Bienvenida, al registrarse
 *   2. Aviso cuando quedan ~2 días de prueba
 *   3. Aviso cuando la prueba ha terminado
 */

const P = 'style="margin: 0 0 16px 0;"';
const H1 =
  'style="font-size: 24px; font-weight: 600; color: #071F44; margin: 0 0 16px 0; line-height: 1.3;"';

function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] || fullName;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Madrid",
  });
}

// ─── 1 · Bienvenida ──────────────────────────────────────────────────

export function welcomeIndividualEmail(params: {
  fullName: string;
  level: string;
  trialEndsAt: string;
}) {
  const name = escapeHtml(firstName(params.fullName));
  const level = escapeHtml(params.level);
  const content = `
    <h1 ${H1}>Hola, ${name}. Tu prueba de Acertlio ya está lista.</h1>

    <p ${P}>Tu cuenta ya está lista. Tienes <strong>7 días de prueba gratis</strong>
    (hasta el ${formatDate(params.trialEndsAt)}) para hacer hasta 3 simulacros
    de nivel <strong>${level}</strong> en formato ordenador, como el día del examen.</p>

    <p ${P}>Nuestro consejo para aprovechar la prueba:</p>
    <ol style="margin: 0 0 24px 0; padding-left: 20px;">
      <li style="margin-bottom: 8px;"><strong>Hoy:</strong> haz el Reading del primer simulacro. Así sabrás de qué nivel partes.</li>
      <li style="margin-bottom: 8px;"><strong>Mañana:</strong> haz el Writing y pide la corrección con IA. En menos de un minuto tendrás nota por criterio y qué mejorar.</li>
      <li style="margin-bottom: 8px;"><strong>Antes del día 7:</strong> repite con el segundo simulacro y compara.</li>
    </ol>

    <p ${P}>No te hemos pedido tarjeta. Si al final de la prueba quieres seguir,
    la añades desde tu panel; si no, la prueba simplemente termina.</p>
  `;
  return {
    subject: "Tu prueba de Acertlio ya está activa",
    htmlContent: emailLayout({
      title: "Tu prueba de Acertlio",
      previewText: `7 días gratis para preparar tu ${params.level}. Empieza por el primer simulacro.`,
      content,
      ctaLabel: "Hacer mi primer simulacro",
      ctaUrl: `${siteConfig.url}/alumno/simulacros`,
      footerNote:
        "Recibes este email porque acabas de crear una cuenta en Acertlio. Si tienes cualquier duda, responde a este correo.",
    }),
    textContent:
      stripHtml(content) + `\n\nEmpieza aquí: ${siteConfig.url}/alumno/simulacros`,
  };
}

// ─── 2 · Quedan pocos días ───────────────────────────────────────────

export function trialEndingEmail(params: {
  fullName: string;
  trialEndsAt: string;
  mocksUsed: number;
}) {
  const name = escapeHtml(firstName(params.fullName));
  const progress =
    params.mocksUsed === 0
      ? `Todavía no has hecho ningún simulacro. Estás a tiempo: con uno solo ya
         sabrás en qué parte del examen pierdes más puntos.`
      : params.mocksUsed >= 3
        ? `Ya has hecho los 3 simulacros de la prueba. Aprovecha estos días para
           revisar tus resultados y tus correcciones de Writing.`
        : `Llevas ${params.mocksUsed} ${params.mocksUsed === 1 ? "simulacro" : "simulacros"}.
           Aprovecha estos días para hacer otro y comparar tus resultados.`;
  const content = `
    <h1 ${H1}>${name}, tu prueba termina el ${formatDate(params.trialEndsAt)}.</h1>

    <p ${P}>${progress}</p>

    <p ${P}>Si quieres seguir preparando el examen con Acertlio después de la
    prueba, añade una tarjeta desde tu panel. <strong>No se te cobra nada
    hasta que termine la prueba</strong> y puedes cancelar cuando quieras.</p>

    <p ${P}>Si no la añades, no pasa nada: tu cuenta se queda como está y la
    prueba simplemente termina.</p>
  `;
  return {
    subject: "Te quedan 2 días de prueba en Acertlio",
    htmlContent: emailLayout({
      title: "Tu prueba termina pronto",
      previewText: `Tu prueba termina el ${formatDate(params.trialEndsAt)}. Sin cobros hasta entonces.`,
      content,
      ctaLabel: "Ver mi plan",
      ctaUrl: `${siteConfig.url}/alumno/facturacion`,
      footerNote:
        "Recibes este email porque estás en el periodo de prueba de Acertlio. Si tienes dudas, responde a este correo.",
    }),
    textContent:
      stripHtml(content) + `\n\nTu plan: ${siteConfig.url}/alumno/facturacion`,
  };
}

// ─── 3 · Prueba terminada ────────────────────────────────────────────

export function trialEndedEmail(params: { fullName: string; mocksUsed: number }) {
  const name = escapeHtml(firstName(params.fullName));
  const content = `
    <h1 ${H1}>${name}, tu prueba de Acertlio ha terminado.</h1>

    <p ${P}>${
      params.mocksUsed > 0
        ? `Hiciste ${params.mocksUsed} ${params.mocksUsed === 1 ? "simulacro" : "simulacros"} durante la prueba. Tus resultados siguen guardados en tu cuenta.`
        : "Tu cuenta y tus datos siguen guardados por si quieres retomarlo."
    }</p>

    <p ${P}>Para seguir haciendo simulacros y correcciones de Writing, activa tu
    plan desde el panel: 9,95 € al mes + IVA, sin permanencia.</p>

    <p ${P}>Si el examen ya pasó o has decidido prepararlo de otra forma,
    mucha suerte. No te enviaremos más avisos sobre la prueba.</p>
  `;
  return {
    subject: "Tu prueba de Acertlio ha terminado",
    htmlContent: emailLayout({
      title: "Tu prueba ha terminado",
      previewText: "Tus resultados siguen guardados. Activa tu plan para seguir practicando.",
      content,
      ctaLabel: "Activar mi plan",
      ctaUrl: `${siteConfig.url}/alumno/facturacion`,
      footerNote:
        "Este es el último aviso sobre tu periodo de prueba. Si tienes dudas, responde a este correo.",
    }),
    textContent:
      stripHtml(content) + `\n\nActiva tu plan: ${siteConfig.url}/alumno/facturacion`,
  };
}
