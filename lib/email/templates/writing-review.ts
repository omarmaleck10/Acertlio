import { emailLayout, stripHtml, escapeHtml } from "./layout";

const P = 'style="margin: 0 0 16px 0;"';
const H1 =
  'style="font-size: 24px; font-weight: 600; color: #071F44; margin: 0 0 16px 0; line-height: 1.3;"';

function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] || "";
}

function formatDue(iso: string) {
  return new Date(iso).toLocaleString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Madrid",
  });
}

/** Aviso al profesor: un alumno ha entregado un Writing para corregir. */
export function writingSubmittedTeacherEmail(p: {
  teacherName: string;
  studentName: string;
  examTitle: string;
  level: string;
  tasks: string[];
  dueAt: string;
  reviewUrl: string;
}) {
  const hello = firstName(p.teacherName) ? `Hola, ${escapeHtml(firstName(p.teacherName))}:` : "Hola:";
  const student = escapeHtml(p.studentName);
  const due = formatDue(p.dueAt);
  const list = p.tasks.map((t) => `<li style="margin: 0 0 6px 0;">${escapeHtml(t)}</li>`).join("");
  const content = `
    <p ${P}>${hello}</p>
    <h1 ${H1}>${student} ha entregado su Writing.</h1>
    <p ${P}><strong>${escapeHtml(p.examTitle)}</strong> (${escapeHtml(p.level)}):</p>
    <ul style="margin: 0 0 16px 0; padding-left: 20px;">${list}</ul>
    <p ${P}>La IA ya está preparando una propuesta de nota con los 4 criterios
    públicos de evaluación de Cambridge. Puedes usarla como punto de partida,
    cambiarla o corregirlo desde cero. El alumno no verá nada hasta que lo corrijas.</p>
    <p ${P}><strong>Si no lo corriges antes del ${escapeHtml(due)}</strong>, se publicará
    la corrección de la IA y avisaremos al alumno.</p>
  `;
  return {
    subject: `${p.studentName} ha entregado su Writing (${p.level})`,
    htmlContent: emailLayout({
      title: "Writing para corregir",
      previewText: `Corrígelo antes del ${due} o se publicará la corrección de la IA.`,
      content,
      ctaLabel: "Corregir el Writing",
      ctaUrl: p.reviewUrl,
      footerNote:
        "Recibes este email porque eres profesor de este alumno en Acertlio. La dirección de la academia puede cambiar el plazo en Configuración.",
    }),
    textContent: stripHtml(content) + `\n\nCorregir: ${p.reviewUrl}`,
  };
}
