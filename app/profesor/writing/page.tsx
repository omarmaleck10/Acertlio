import Link from "next/link";
import { redirect } from "next/navigation";
import { FileText, Sparkles, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/user";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTeacherStudentScope } from "@/lib/writing/teacher-scope";
import { releaseDueWritings, getReviewHours } from "@/lib/writing/review";

export const dynamic = "force-dynamic";

type Row = {
  attempt_id: string;
  question_id: string;
  student_id: string;
  teacher_id: string | null;
  status: string;
  corrected_by_ai: boolean;
  total_score: number | null;
  review_due_at: string | null;
  corrected_at: string | null;
  created_at: string;
  released_by: string | null;
};

const fmt = (iso: string, withTime = true) =>
  new Date(iso).toLocaleString("es-ES", {
    day: "numeric",
    month: "short",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Europe/Madrid",
  });

function timeLeft(iso: string) {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return "Se publica ya";
  const h = Math.floor(ms / 3600_000);
  if (h < 1) return "Menos de 1 h";
  if (h < 48) return `${h} h`;
  return `${Math.round(h / 24)} días`;
}

export default async function ProfesorWritingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const academyId = user.profile.academy_id;
  if (!academyId) redirect("/");

  // Publica las propuestas de la IA cuyo plazo ya ha vencido.
  await releaseDueWritings({ academyId, onlyDrafts: true, limit: 10 }).catch(() => null);

  const admin = createAdminClient();
  const scope = await getTeacherStudentScope(user.profile);
  const hours = await getReviewHours(admin, academyId);
  const since = new Date(Date.now() - 14 * 24 * 3600_000).toISOString();

  let pendingQ = admin
    .from("writing_corrections")
    .select("attempt_id, question_id, student_id, teacher_id, status, corrected_by_ai, total_score, review_due_at, corrected_at, created_at, released_by")
    .eq("academy_id", academyId)
    .neq("status", "completed")
    .order("review_due_at", { ascending: true })
    .limit(100);
  let doneQ = admin
    .from("writing_corrections")
    .select("attempt_id, question_id, student_id, teacher_id, status, corrected_by_ai, total_score, review_due_at, corrected_at, created_at, released_by")
    .eq("academy_id", academyId)
    .eq("status", "completed")
    .gte("corrected_at", since)
    .order("corrected_at", { ascending: false })
    .limit(50);
  if (scope) {
    pendingQ = pendingQ.in("student_id", scope);
    doneQ = doneQ.in("student_id", scope);
  }
  const [{ data: pendingRaw }, { data: doneRaw }] = await Promise.all([pendingQ, doneQ]);
  const pending = (pendingRaw ?? []) as Row[];
  const done = (doneRaw ?? []) as Row[];
  const all = [...pending, ...done];

  // Datos para mostrar: alumnos, examen y parte.
  const studentIds = [...new Set(all.map((r) => r.student_id))];
  const teacherIds = [...new Set(done.map((r) => r.teacher_id).filter(Boolean) as string[])];
  const attemptIds = [...new Set(all.map((r) => r.attempt_id))];
  const questionIds = [...new Set(all.map((r) => r.question_id))];
  const [{ data: people }, { data: attempts }, { data: questions }] = await Promise.all([
    studentIds.length || teacherIds.length
      ? admin.from("profiles").select("id, full_name, email").in("id", [...studentIds, ...teacherIds])
      : Promise.resolve({ data: [] as { id: string; full_name: string | null; email: string }[] }),
    attemptIds.length
      ? admin.from("attempts").select("id, exams(title, level)").in("id", attemptIds)
      : Promise.resolve({ data: [] as { id: string; exams: unknown }[] }),
    questionIds.length
      ? admin.from("questions").select("id, exam_parts(part_number)").in("id", questionIds)
      : Promise.resolve({ data: [] as { id: string; exam_parts: unknown }[] }),
  ]);
  const personBy = new Map((people ?? []).map((p) => [p.id, p.full_name || p.email]));
  const examBy = new Map(
    (attempts ?? []).map((a) => {
      const e = (Array.isArray(a.exams) ? a.exams[0] : a.exams) as { title?: string; level?: string } | null;
      return [a.id, { title: e?.title ?? "Simulacro", level: e?.level ?? "" }];
    }),
  );
  const partBy = new Map(
    (questions ?? []).map((q) => {
      const p = (Array.isArray(q.exam_parts) ? q.exam_parts[0] : q.exam_parts) as { part_number?: number } | null;
      return [q.id, p?.part_number ?? null];
    }),
  );

  const href = (r: Row) => `/profesor/simulacros/${r.attempt_id}/writing/${r.question_id}`;
  const task = (r: Row) => {
    const e = examBy.get(r.attempt_id);
    const part = partBy.get(r.question_id);
    return `${e?.level ? e.level + " · " : ""}${e?.title ?? "Simulacro"}${part ? ` · Part ${part}` : ""}`;
  };

  return (
    <div className="max-w-5xl px-6 py-8 md:px-8">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-wider text-muted">Writing</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">Writings para corregir</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          {hours === 0 ? (
            <>En tu academia la IA corrige y publica el Writing al momento. Puedes revisar cualquier corrección y cambiarla.</>
          ) : (
            <>
              Cuando un alumno entrega un Writing te avisamos por email y la IA prepara una propuesta de nota que solo
              ves tú. Tienes <strong className="text-ink">{hours === 168 ? "7 días" : `${hours} horas`}</strong> para
              corregirlo; si no, se publica la corrección de la IA.
            </>
          )}
          {user.profile.role === "academy_admin" && (
            <>
              {" "}
              El plazo se cambia en{" "}
              <Link href="/academia/configuracion" className="font-medium text-navy underline underline-offset-4">
                Configuración
              </Link>
              .
            </>
          )}
        </p>
      </header>

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-ink">
          Por corregir
          <span className="rounded-full bg-mint px-2 py-0.5 text-xs text-navy tabular-nums">{pending.length}</span>
        </h2>
        {pending.length === 0 ? (
          <div className="rounded-2xl border border-rule bg-white p-8 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-mint-ink" />
            <p className="mt-3 font-medium text-ink">No tienes Writings pendientes.</p>
            <p className="mt-1 text-sm text-muted">
              Cuando un alumno entregue uno, aparecerá aquí y te llegará un email.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-white">
            {pending.map((r) => {
              const ready = r.corrected_by_ai && r.total_score != null;
              const urgent = r.review_due_at && new Date(r.review_due_at).getTime() - Date.now() < 12 * 3600_000;
              return (
                <li key={r.attempt_id + r.question_id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                  <div className="min-w-[180px] flex-1">
                    <p className="font-medium text-ink">{personBy.get(r.student_id) ?? "Alumno"}</p>
                    <p className="text-sm text-muted">{task(r)}</p>
                    <p className="mt-0.5 text-xs text-muted">Entregado el {fmt(r.created_at)}</p>
                  </div>
                  <div className="w-44">
                    {ready ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 text-xs text-navy">
                        <Sparkles className="h-3 w-3" /> Propuesta IA: {r.total_score}/20
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-xs text-muted">
                        <Sparkles className="h-3 w-3" /> La IA la está preparando
                      </span>
                    )}
                  </div>
                  <div className="w-40 text-sm">
                    {r.review_due_at && (
                      <>
                        <p className={`inline-flex items-center gap-1.5 font-medium ${urgent ? "text-bad" : "text-ink"}`}>
                          <Clock className="h-3.5 w-3.5" /> {timeLeft(r.review_due_at)}
                        </p>
                        <p className="text-xs text-muted">Se publica el {fmt(r.review_due_at)}</p>
                      </>
                    )}
                  </div>
                  <Link
                    href={href(r)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-navy px-5 font-display text-sm font-semibold text-white hover:bg-navy-600"
                  >
                    Corregir <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-3 font-display text-lg font-semibold text-ink">Corregidos en los últimos 14 días</h2>
        {done.length === 0 ? (
          <p className="text-sm text-muted">Todavía no hay ninguno.</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-rule bg-white">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-rule text-left text-xs text-muted">
                  <th className="px-5 py-3 font-normal">Alumno</th>
                  <th className="py-3 font-normal">Tarea</th>
                  <th className="py-3 font-normal">Nota</th>
                  <th className="py-3 font-normal">Corregido por</th>
                  <th className="px-5 py-3 text-right font-normal" />
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {done.map((r) => (
                  <tr key={r.attempt_id + r.question_id}>
                    <td className="px-5 py-3 font-medium text-ink">{personBy.get(r.student_id) ?? "Alumno"}</td>
                    <td className="py-3 text-muted">{task(r)}</td>
                    <td className="py-3 tabular-nums text-ink">{r.total_score ?? "–"}/20</td>
                    <td className="py-3 text-muted">
                      {r.corrected_by_ai ? (
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> IA{r.released_by === "ai_deadline" ? " (venció el plazo)" : ""}
                        </span>
                      ) : r.teacher_id === user.id ? (
                        "Tú"
                      ) : (
                        (r.teacher_id && personBy.get(r.teacher_id)) || "Profesor"
                      )}
                      {r.corrected_at && <span className="block text-xs">{fmt(r.corrected_at, false)}</span>}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link href={href(r)} className="inline-flex items-center gap-1 font-medium text-navy hover:underline">
                        <FileText className="h-3.5 w-3.5" /> {r.corrected_by_ai ? "Revisar" : "Ver"}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
