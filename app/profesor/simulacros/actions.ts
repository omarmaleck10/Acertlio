"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { recalculateAttemptScore } from "@/lib/exams/recalculate";

export type CorrectionResult = {
  error: string | null;
  success: string | null;
};

/**
 * Guarda una corrección de Writing y recalcula la nota del intento.
 * Solo profesores, academy_admins de la academia, o superadmin pueden hacerlo.
 */
export async function saveWritingCorrectionAction(
  _prev: CorrectionResult,
  formData: FormData
): Promise<CorrectionResult> {
  const attemptId = String(formData.get("attemptId") ?? "").trim();
  const questionId = String(formData.get("questionId") ?? "").trim();
  const contentScoreRaw = String(formData.get("content_score") ?? "").trim();
  const communicativeScoreRaw = String(formData.get("communicative_score") ?? "").trim();
  const organisationScoreRaw = String(formData.get("organisation_score") ?? "").trim();
  const languageScoreRaw = String(formData.get("language_score") ?? "").trim();
  const feedback = String(formData.get("feedback") ?? "").trim();
  const redirectTo = String(formData.get("redirect_to") ?? "").trim();
  const notifyStudent = String(formData.get("notify_student") ?? "").trim() === "on";

  if (!attemptId || !questionId) {
    return { error: "Faltan datos de la corrección.", success: null };
  }

  const contentScore = parseInt(contentScoreRaw, 10);
  const communicativeScore = parseInt(communicativeScoreRaw, 10);
  const organisationScore = parseInt(organisationScoreRaw, 10);
  const languageScore = parseInt(languageScoreRaw, 10);

  const scores = [contentScore, communicativeScore, organisationScore, languageScore];
  for (const s of scores) {
    if (isNaN(s) || s < 0 || s > 5) {
      return {
        error: "Todas las puntuaciones deben estar entre 0 y 5.",
        success: null,
      };
    }
  }

  const totalScore =
    contentScore + communicativeScore + organisationScore + languageScore;

  // Autenticación
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "No autenticado.", success: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role, academy_id, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (
    !profile ||
    (profile.role !== "teacher" &&
      profile.role !== "academy_admin" &&
      profile.role !== "super_admin")
  ) {
    return { error: "No tienes permiso para corregir.", success: null };
  }

  const admin = createAdminClient();

  // Verificar attempt + academia
  const { data: attempt } = await admin
    .from("attempts")
    .select("id, academy_id, student_id, exam_id")
    .eq("id", attemptId)
    .maybeSingle();

  if (!attempt) return { error: "Intento no encontrado.", success: null };
  if (
    profile.role !== "super_admin" &&
    attempt.academy_id !== profile.academy_id
  ) {
    return { error: "Este intento no es de tu academia.", success: null };
  }

  // Verificar que la pregunta existe y es writing_task
  const { data: question } = await admin
    .from("questions")
    .select("id, question_type")
    .eq("id", questionId)
    .maybeSingle();

  if (!question || question.question_type !== "writing_task") {
    return { error: "La pregunta no es de tipo Writing.", success: null };
  }

  // Si el alumno ya tenía publicada la corrección de la IA y el profesor la
  // cambia, se le vuelve a avisar.
  const { data: previous } = await admin
    .from("writing_corrections")
    .select("released_by, notification_sent_at")
    .eq("attempt_id", attemptId)
    .eq("question_id", questionId)
    .maybeSingle();
  const replacesPublishedAI =
    typeof previous?.released_by === "string" && previous.released_by.startsWith("ai");

  // Upsert corrección
  const now = new Date().toISOString();
  const { error: upsertError } = await admin.from("writing_corrections").upsert(
    {
      attempt_id: attemptId,
      question_id: questionId,
      student_id: attempt.student_id,
      teacher_id: profile.id,
      academy_id: attempt.academy_id,
      content_score: contentScore,
      communicative_score: communicativeScore,
      organisation_score: organisationScore,
      language_score: languageScore,
      total_score: totalScore,
      feedback: feedback || null,
      // La corrección pasa a ser del profesor: se publica con su nota.
      corrected_by_ai: false,
      released_by: "teacher",
      suggestions: null,
      ...(replacesPublishedAI ? { notification_sent_at: null } : {}),
      status: "completed",
      corrected_at: now,
      updated_at: now,
    },
    { onConflict: "attempt_id,question_id" }
  );

  if (upsertError) {
    return {
      error: `No se pudo guardar la corrección: ${upsertError.message}`,
      success: null,
    };
  }

  // Actualizar también el answer.points_earned para que el desglose por parte lo refleje
  await admin
    .from("answers")
    .update({
      points_earned: totalScore,
      is_correct: totalScore >= 12, // 60% del máximo — umbral aproximado de "pass"
      updated_at: now,
    })
    .eq("attempt_id", attemptId)
    .eq("question_id", questionId);

  // Recalcular score total del intento
  try {
    await recalculateAttemptScore(attemptId);
  } catch (e) {
    console.error("Recalculate failed:", e);
  }

  // ─── Notificación email al alumno (Fase C.2) ─────────────────
  // Se envía solo si:
  //   · notifyStudent=true (checkbox marcado en el form)
  //   · el alumno NO es individual (los individuales no reciben este email)
  //   · no se envió antes (notification_sent_at IS NULL)
  if (notifyStudent) {
    try {
      const { notifyStudentCorrected } = await import("@/lib/writing/review");
      await notifyStudentCorrected(admin, {
        attemptId,
        questionId,
        teacherName: profile.full_name ?? null,
        correctedByAI: false,
      });
    } catch (e) {
      // No bloqueamos el guardado si el email falla — solo lo logueamos
      console.error("Writing correction email failed:", e);
    }
  }

  revalidatePath(`/profesor/simulacros/${attemptId}`);
  revalidatePath(`/profesor/simulacros`);
  revalidatePath(`/profesor/writing`);
  revalidatePath(`/alumno/examen/${attemptId}/enviado`);
  revalidatePath(`/alumno/examen/${attemptId}/revisar`);

  if (redirectTo) {
    redirect(redirectTo);
  }

  return { error: null, success: "Corrección guardada." };
}
