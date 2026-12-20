import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Alumnos cuyos Writings ve un profesor: los suyos (teacher_students) y los
 * de sus grupos. La dirección ve toda la academia. Un profesor sin alumnos
 * asignados también ve toda la academia, para que en academias pequeñas
 * nadie se quede sin ver las entregas.
 * Devuelve null cuando no hay que filtrar por alumno.
 */
export async function getTeacherStudentScope(
  profile: { id: string; role: string; academy_id: string | null },
): Promise<string[] | null> {
  if (profile.role !== "teacher" || !profile.academy_id) return null;
  const admin = createAdminClient();
  const ids = new Set<string>();

  const { data: ts } = await admin
    .from("teacher_students")
    .select("student_id")
    .eq("teacher_id", profile.id)
    .eq("academy_id", profile.academy_id);
  (ts ?? []).forEach((r) => ids.add(r.student_id as string));

  const { data: groups } = await admin
    .from("student_groups")
    .select("id")
    .eq("teacher_id", profile.id)
    .eq("is_archived", false);
  if (groups?.length) {
    const { data: members } = await admin
      .from("student_group_members")
      .select("student_id")
      .in("group_id", groups.map((g) => g.id));
    (members ?? []).forEach((m) => ids.add(m.student_id as string));
  }

  return ids.size ? [...ids] : null;
}

/** Número de Writings por corregir (para el menú del profesor). */
export async function countPendingWritings(
  profile: { id: string; role: string; academy_id: string | null },
): Promise<number> {
  if (!profile.academy_id) return 0;
  const admin = createAdminClient();
  const scope = await getTeacherStudentScope(profile);
  let q = admin
    .from("writing_corrections")
    .select("id", { count: "exact", head: true })
    .eq("academy_id", profile.academy_id)
    .neq("status", "completed");
  if (scope) q = q.in("student_id", scope);
  const { count } = await q;
  return count ?? 0;
}
