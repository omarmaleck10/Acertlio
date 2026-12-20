/**
 * Corrección del Writing de los alumnos de academia: primero el profesor,
 * después la IA.
 *
 *   1. El alumno entrega un paper con Writing → startAcademyWritingReview().
 *      · Se crea una fila por tarea en writing_corrections con el plazo
 *        (review_due_at) que ha elegido la academia.
 *      · Se avisa por email a su profesor (o a la dirección si no tiene).
 *      · La IA prepara una propuesta (status 'in_progress') que solo ve el
 *        profesor. Le sirve de punto de partida en el formulario.
 *   2. Si el profesor guarda su corrección, se publica con su nota
 *      (app/profesor/simulacros/actions.ts, released_by = 'teacher').
 *   3. Si vence el plazo sin corrección → releaseDueWritings() publica la
 *      propuesta de la IA (o la genera si faltaba) y avisa al alumno.
 *      Lo llaman el cron diario y la página de resultados del alumno.
 *
 * Con un plazo de 0 horas, la IA corrige y publica al momento.
 */
import { createAdminClient } from "@/lib/supabase/admin";
import { correctAndSaveWriting } from "@/lib/ai/writing-correction";
import type { WritingCorrectionInput } from "@/lib/ai/prompt-writing-v1";
import { recalculateAttemptScore } from "@/lib/exams/recalculate";
import { sendEmail } from "@/lib/email/brevo";
import { writingSubmittedTeacherEmail } from "@/lib/email/templates/writing-review";
import { siteConfig } from "@/lib/site-config";

type Admin = ReturnType<typeof createAdminClient>;

export const DEFAULT_REVIEW_HOURS = 48;
export const REVIEW_HOUR_OPTIONS = [0, 24, 48, 72, 168] as const;

export async function getReviewHours(admin: Admin, academyId: string): Promise<number> {
  const { data } = await admin.from("academies").select("settings").eq("id", academyId).maybeSingle();
  const raw = (data?.settings as Record<string, unknown> | null)?.writing_review_hours;
  const n = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw) : NaN;
  return (REVIEW_HOUR_OPTIONS as readonly number[]).includes(n) ? n : DEFAULT_REVIEW_HOURS;
}

interface WritingTask {
  questionId: string;
  partNumber: number;
  paperCode: string | null;
  paperTitle: string | null;
  answerText: string;
  input: WritingCorrectionInput;
}

interface AttemptInfo {
  id: string;
  student_id: string;
  academy_id: string | null;
  exam_id: string;
  level: string;
  title: string;
}

async function loadAttempt(admin: Admin, attemptId: string): Promise<AttemptInfo | null> {
  const { data } = await admin
    .from("attempts")
    .select("id, student_id, academy_id, exam_id, exams(level, title)")
    .eq("id", attemptId)
    .maybeSingle();
  if (!data) return null;
  const exam = (Array.isArray(data.exams) ? data.exams[0] : data.exams) as { level?: string; title?: string } | null;
  return {
    id: data.id,
    student_id: data.student_id,
    academy_id: data.academy_id,
    exam_id: data.exam_id,
    level: exam?.level ?? "B1",
    title: exam?.title ?? "Simulacro",
  };
}

/** Tareas de Writing del intento (solo las que el alumno ha entregado si onlyAnswered). */
async function loadWritingTasks(
  admin: Admin,
  attempt: AttemptInfo,
  opts: { onlyQuestionIds?: string[]; onlyClosedPapers?: boolean } = {},
): Promise<WritingTask[]> {
  const { data: parts } = await admin
    .from("exam_parts")
    .select("id, part_number, paper_id, exam_papers(code, title)")
    .eq("exam_id", attempt.exam_id);
  if (!parts?.length) return [];

  let allowedPaperIds: Set<string> | null = null;
  if (opts.onlyClosedPapers) {
    // Flujo por papers: solo los papers ya entregados. Flujo antiguo (sin
    // paper_attempts): el intento entero está entregado.
    const { data: pas } = await admin
      .from("paper_attempts")
      .select("paper_id, status")
      .eq("attempt_id", attempt.id);
    if (pas?.length) {
      allowedPaperIds = new Set(
        pas.filter((p) => p.status === "completed" || p.status === "time_expired").map((p) => p.paper_id as string),
      );
    }
  }

  const { data: questions } = await admin
    .from("questions")
    .select("id, part_id, stem, context, question_type")
    .in("part_id", parts.map((p) => p.id))
    .eq("question_type", "writing_task");

  let qs = questions ?? [];
  if (opts.onlyQuestionIds) qs = qs.filter((q) => opts.onlyQuestionIds!.includes(q.id));

  const { data: answers } = qs.length
    ? await admin
        .from("answers")
        .select("question_id, answer_text")
        .eq("attempt_id", attempt.id)
        .in("question_id", qs.map((q) => q.id))
    : { data: [] as { question_id: string; answer_text: string | null }[] };
  const answerBy = new Map((answers ?? []).map((a) => [a.question_id, a.answer_text ?? ""]));

  const tasks: WritingTask[] = [];
  for (const q of qs) {
    const part = parts.find((p) => p.id === q.part_id);
    if (allowedPaperIds && part?.paper_id && !allowedPaperIds.has(part.paper_id as string)) continue;
    const paper = (Array.isArray(part?.exam_papers) ? part?.exam_papers[0] : part?.exam_papers) as
      | { code?: string; title?: string }
      | null
      | undefined;
    const ctx = (q.context ?? {}) as Record<string, unknown>;
    const wordMin = ctx.word_count_min as number | undefined;
    const wordMax = ctx.word_count_max as number | undefined;
    const answerText = answerBy.get(q.id) ?? "";
    tasks.push({
      questionId: q.id,
      partNumber: part?.part_number ?? 1,
      paperCode: paper?.code ?? null,
      paperTitle: paper?.title ?? null,
      answerText,
      input: {
        cambridgeLevel: attempt.level as WritingCorrectionInput["cambridgeLevel"],
        partNumber: part?.part_number ?? 1,
        taskInstruction:
          (ctx.task_instruction as string | undefined) ?? (ctx.instruction as string | undefined) ?? q.stem ?? "",
        taskType: (ctx.task_type as string) ?? null,
        studentResponse: answerText,
        wordCountTarget: wordMin && wordMax ? { min: wordMin, max: wordMax } : null,
      },
    });
  }
  return tasks;
}

/**
 * Profesores que deben revisar el Writing de un alumno:
 * quien le asignó el simulacro, sus profesores y los de sus grupos.
 * Si no hay ninguno, la dirección de la academia.
 */
export async function getReviewers(
  admin: Admin,
  attempt: Pick<AttemptInfo, "student_id" | "academy_id" | "exam_id">,
): Promise<{ id: string; email: string; full_name: string | null }[]> {
  if (!attempt.academy_id) return [];
  const ids = new Set<string>();

  const { data: assignment } = await admin
    .from("assignments")
    .select("assigned_by")
    .eq("student_id", attempt.student_id)
    .eq("exam_id", attempt.exam_id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (assignment?.assigned_by) ids.add(assignment.assigned_by as string);

  const { data: ts } = await admin
    .from("teacher_students")
    .select("teacher_id")
    .eq("student_id", attempt.student_id)
    .eq("academy_id", attempt.academy_id);
  (ts ?? []).forEach((r) => ids.add(r.teacher_id as string));

  const { data: memberships } = await admin
    .from("student_group_members")
    .select("student_groups(teacher_id, is_archived, academy_id)")
    .eq("student_id", attempt.student_id);
  (memberships ?? []).forEach((m) => {
    const g = (Array.isArray(m.student_groups) ? m.student_groups[0] : m.student_groups) as
      | { teacher_id?: string; is_archived?: boolean; academy_id?: string }
      | null;
    if (g?.teacher_id && !g.is_archived && g.academy_id === attempt.academy_id) ids.add(g.teacher_id);
  });

  const pick = async (filter: { ids?: string[]; admins?: boolean }) => {
    let q = admin
      .from("profiles")
      .select("id, email, full_name, role, is_active")
      .eq("academy_id", attempt.academy_id!)
      .is("deleted_at", null);
    q = filter.admins ? q.eq("role", "academy_admin") : q.in("id", filter.ids ?? []);
    const { data } = await q;
    return (data ?? []).filter(
      (p) => p.email && p.is_active !== false && (p.role === "teacher" || p.role === "academy_admin"),
    ) as { id: string; email: string; full_name: string | null }[];
  };

  const teachers = ids.size ? await pick({ ids: [...ids] }) : [];
  return teachers.length ? teachers : pick({ admins: true });
}

/** Suma la nota del Writing al intento (igual que cuando corrige el profesor). */
async function applyScore(admin: Admin, attemptId: string, questionId: string, totalScore: number) {
  const now = new Date().toISOString();
  await admin
    .from("answers")
    .update({ points_earned: totalScore, is_correct: totalScore >= 12, updated_at: now })
    .eq("attempt_id", attemptId)
    .eq("question_id", questionId);
  try {
    await recalculateAttemptScore(attemptId);
  } catch (e) {
    console.error("[writing-review] recalculate failed:", e);
  }
}

/** Email al alumno cuando se publica su corrección (profesor o IA). */
export async function notifyStudentCorrected(
  admin: Admin,
  params: { attemptId: string; questionId: string; teacherName: string | null; correctedByAI: boolean },
): Promise<boolean> {
  const { data: correction } = await admin
    .from("writing_corrections")
    .select("id, total_score, feedback, notification_sent_at, student_id")
    .eq("attempt_id", params.attemptId)
    .eq("question_id", params.questionId)
    .maybeSingle();
  if (!correction || correction.notification_sent_at) return false;

  const attempt = await loadAttempt(admin, params.attemptId);
  if (!attempt) return false;
  const { data: student } = await admin
    .from("profiles")
    .select("full_name, email, is_individual, academy_id")
    .eq("id", attempt.student_id)
    .maybeSingle();
  if (!student?.email || student.is_individual) return false;

  const [task] = await loadWritingTasks(admin, attempt, { onlyQuestionIds: [params.questionId] });
  const { data: academy } = student.academy_id
    ? await admin.from("academies").select("name").eq("id", student.academy_id).maybeSingle()
    : { data: null };

  const { sendWritingCorrectionEmail } = await import("@/lib/email/writing-correction");
  const res = await sendWritingCorrectionEmail({
    studentEmail: student.email,
    studentName: student.full_name ?? "alumno",
    teacherName: params.teacherName,
    correctedByAI: params.correctedByAI,
    academyName: academy?.name ?? "Acertlio",
    examTitle: attempt.title,
    examLevel: attempt.level,
    paperName: task?.paperTitle || "Writing",
    totalScore: correction.total_score ?? 0,
    maxScore: 20,
    hasFeedback: Boolean(correction.feedback),
    resultUrl: task?.paperCode
      ? `${siteConfig.url}/alumno/examenes/${attempt.exam_id}/${task.paperCode}/resultado`
      : `${siteConfig.url}/alumno`,
  });
  if (res.success) {
    await admin
      .from("writing_corrections")
      .update({ notification_sent_at: new Date().toISOString() })
      .eq("id", correction.id);
  }
  return res.success;
}

/**
 * Se llama cuando un alumno de academia cierra un paper con Writing.
 * Idempotente: no duplica avisos ni pisa correcciones ya hechas.
 */
export async function startAcademyWritingReview(attemptId: string): Promise<void> {
  const admin = createAdminClient();
  const attempt = await loadAttempt(admin, attemptId);
  if (!attempt?.academy_id) return;

  const tasks = await loadWritingTasks(admin, attempt, { onlyClosedPapers: true });
  if (!tasks.length) return;

  const hours = await getReviewHours(admin, attempt.academy_id);
  const now = new Date();
  const dueAt = new Date(now.getTime() + hours * 3600_000).toISOString();

  const { data: existingRows } = await admin
    .from("writing_corrections")
    .select("question_id, status, review_due_at, teacher_notified_at, total_score")
    .eq("attempt_id", attemptId)
    .in("question_id", tasks.map((t) => t.questionId));
  const existing = new Map((existingRows ?? []).map((r) => [r.question_id as string, r]));

  const open = tasks.filter((t) => existing.get(t.questionId)?.status !== "completed");
  if (!open.length) return;

  // 1. Fila de seguimiento con el plazo (sin tocar las que ya lo tienen).
  for (const t of open) {
    if (existing.has(t.questionId)) continue;
    await admin.from("writing_corrections").insert({
      attempt_id: attemptId,
      question_id: t.questionId,
      student_id: attempt.student_id,
      academy_id: attempt.academy_id,
      status: "pending",
      review_due_at: dueAt,
    });
  }

  // 2. Sin plazo: la IA corrige y publica al momento.
  if (hours === 0) {
    for (const t of open) {
      const res = await correctAndSaveWriting({
        attemptId,
        questionId: t.questionId,
        studentId: attempt.student_id,
        academyId: attempt.academy_id,
        input: t.input,
        triggeredBy: "auto_submit",
        mode: "publish",
        releasedBy: "ai_immediate",
      });
      if (res.ok) {
        await applyScore(admin, attemptId, t.questionId, res.totalScore ?? 0);
        await notifyStudentCorrected(admin, {
          attemptId,
          questionId: t.questionId,
          teacherName: null,
          correctedByAI: true,
        });
      }
    }
    return;
  }

  // 3. Aviso al profesor (una vez por intento y entrega).
  const toNotify = open.filter((t) => !existing.get(t.questionId)?.teacher_notified_at);
  if (toNotify.length) {
    const reviewers = await getReviewers(admin, attempt);
    const { data: student } = await admin
      .from("profiles")
      .select("full_name, email")
      .eq("id", attempt.student_id)
      .maybeSingle();
    const effectiveDue = (existing.get(toNotify[0].questionId)?.review_due_at as string | undefined) ?? dueAt;
    let sent = false;
    for (const r of reviewers) {
      const email = writingSubmittedTeacherEmail({
        teacherName: r.full_name ?? "",
        studentName: student?.full_name || student?.email || "Un alumno",
        examTitle: attempt.title,
        level: attempt.level,
        tasks: toNotify.map((t) => `${t.paperTitle || "Writing"} · Part ${t.partNumber}`),
        dueAt: effectiveDue,
        reviewUrl: `${siteConfig.url}/profesor/writing`,
      });
      const res = await sendEmail({ to: r.email, toName: r.full_name ?? undefined, ...email });
      sent = sent || res.success;
    }
    if (sent || reviewers.length === 0) {
      await admin
        .from("writing_corrections")
        .update({ teacher_notified_at: new Date().toISOString() })
        .eq("attempt_id", attemptId)
        .in("question_id", toNotify.map((t) => t.questionId));
    }
  }

  // 4. Propuesta de la IA para el profesor (no la ve el alumno).
  for (const t of open) {
    if (existing.get(t.questionId)?.total_score != null) continue;
    await correctAndSaveWriting({
      attemptId,
      questionId: t.questionId,
      studentId: attempt.student_id,
      academyId: attempt.academy_id,
      input: t.input,
      triggeredBy: "auto_submit",
      mode: "draft",
    });
  }
}

/**
 * Publica las correcciones cuyo plazo ha vencido sin que las corrija el
 * profesor. Si la propuesta de la IA no llegó a generarse, la genera.
 * Con attemptId, solo las de ese intento (lo usa la página de resultados).
 */
export async function releaseDueWritings(
  opts: { attemptId?: string; academyId?: string; onlyDrafts?: boolean; limit?: number } = {},
) {
  const admin = createAdminClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let q: any = admin
    .from("writing_corrections")
    .select("attempt_id, question_id, student_id, academy_id, total_score, corrected_by_ai")
    .neq("status", "completed")
    .not("review_due_at", "is", null)
    .lte("review_due_at", new Date().toISOString());
  if (opts.attemptId) q = q.eq("attempt_id", opts.attemptId);
  if (opts.academyId) q = q.eq("academy_id", opts.academyId);
  // onlyDrafts: solo publicar propuestas ya hechas (rápido, sin llamar a la IA).
  if (opts.onlyDrafts) q = q.not("total_score", "is", null);
  const { data } = await q.order("review_due_at", { ascending: true }).limit(opts.limit ?? 20);
  const due = (data ?? []) as {
    attempt_id: string;
    question_id: string;
    student_id: string;
    academy_id: string | null;
    total_score: number | null;
    corrected_by_ai: boolean;
  }[];

  const result = { released: 0, generated: 0, errors: 0 };
  for (const row of due ?? []) {
    try {
      if (row.corrected_by_ai && row.total_score != null) {
        const { error } = await admin
          .from("writing_corrections")
          .update({
            status: "completed",
            corrected_at: new Date().toISOString(),
            released_by: "ai_deadline",
            updated_at: new Date().toISOString(),
          })
          .eq("attempt_id", row.attempt_id)
          .eq("question_id", row.question_id)
          .neq("status", "completed");
        if (error) throw new Error(error.message);
      } else {
        const attempt = await loadAttempt(admin, row.attempt_id);
        if (!attempt) continue;
        const [task] = await loadWritingTasks(admin, attempt, { onlyQuestionIds: [row.question_id] });
        if (!task) continue;
        const res = await correctAndSaveWriting({
          attemptId: row.attempt_id,
          questionId: row.question_id,
          studentId: row.student_id,
          academyId: row.academy_id,
          input: task.input,
          triggeredBy: "fallback",
          mode: "publish",
          releasedBy: "ai_deadline",
        });
        if (!res.ok) throw new Error(res.error);
        result.generated += 1;
      }
      const { data: published } = await admin
        .from("writing_corrections")
        .select("total_score")
        .eq("attempt_id", row.attempt_id)
        .eq("question_id", row.question_id)
        .maybeSingle();
      await applyScore(admin, row.attempt_id, row.question_id, published?.total_score ?? 0);
      await notifyStudentCorrected(admin, {
        attemptId: row.attempt_id,
        questionId: row.question_id,
        teacherName: null,
        correctedByAI: true,
      });
      result.released += 1;
    } catch (e) {
      result.errors += 1;
      console.error("[writing-review] release failed:", row.attempt_id, row.question_id, e);
    }
  }
  return result;
}

/**
 * Reintenta propuestas de la IA que no llegaron a generarse (por ejemplo,
 * si la llamada falló al entregar). Solo antes de que venza el plazo.
 */
export async function retryMissingDrafts(limit = 10) {
  const admin = createAdminClient();
  const oneHourAgo = new Date(Date.now() - 3600_000).toISOString();
  const { data: rows } = await admin
    .from("writing_corrections")
    .select("attempt_id, question_id, student_id, academy_id")
    .eq("status", "pending")
    .is("total_score", null)
    .gt("review_due_at", new Date().toISOString())
    .lt("created_at", oneHourAgo)
    .limit(limit);
  let generated = 0;
  for (const row of rows ?? []) {
    const attempt = await loadAttempt(admin, row.attempt_id);
    if (!attempt) continue;
    const [task] = await loadWritingTasks(admin, attempt, { onlyQuestionIds: [row.question_id] });
    if (!task) continue;
    const res = await correctAndSaveWriting({
      attemptId: row.attempt_id,
      questionId: row.question_id,
      studentId: row.student_id,
      academyId: row.academy_id,
      input: task.input,
      triggeredBy: "retry",
      mode: "draft",
    });
    if (res.ok) generated += 1;
  }
  return { generated };
}
