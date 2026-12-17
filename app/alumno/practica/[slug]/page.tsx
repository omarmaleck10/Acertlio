import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/user";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPracticeAccess } from "@/lib/practice/access";
import { partInfo } from "@/lib/practice/parts";
import type { PracticeExercise, PracticeLevel } from "@/lib/practice/types";
import { ExercisePlayer } from "@/components/practice/ExercisePlayer";

export const dynamic = "force-dynamic";

export default async function PracticeExercisePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const admin = createAdminClient();
  const { data: ex } = await admin
    .from("practice_exercises")
    .select("id, slug, level, part_key, position, format, title, focus, instructions, content")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (!ex) notFound();

  const profile = user.profile as unknown as Record<string, unknown>;
  const access = await getPracticeAccess({
    id: user.id,
    role: String(profile.role),
    is_individual: Boolean(profile.is_individual),
    is_test_account: Boolean(profile.is_test_account),
    trial_ends_at: (profile.trial_ends_at as string | null) ?? null,
    current_level: (profile.current_level as string | null) ?? null,
  });

  const { data: progress } = await admin
    .from("practice_progress")
    .select("exercise_id")
    .eq("user_id", user.id)
    .eq("exercise_id", ex.id)
    .maybeSingle();

  if (!progress) {
    if (!access.unlimited && access.used >= access.limit) {
      return (
        <div className="mx-auto max-w-xl px-6 py-16 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-saffron/15 text-saffron">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Has usado tus {access.limit} ejercicios gratis</h1>
          <p className="mt-3 text-[15px] text-muted">
            Puedes repetir los que ya has abierto tantas veces como quieras. Con el plan de pago tienes
            todos los ejercicios de práctica sin límite, además de los simulacros completos.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/alumno/facturacion" className="inline-flex h-12 items-center justify-center rounded-lg bg-navy px-6 font-semibold text-white hover:bg-navy-600">
              Ver plan de pago
            </Link>
            <Link href={`/alumno/practica?nivel=${ex.level}`} className="inline-flex h-12 items-center justify-center rounded-lg border border-rule bg-white px-6 font-medium text-ink hover:bg-paper">
              Volver a Práctica
            </Link>
          </div>
        </div>
      );
    }
    await admin
      .from("practice_progress")
      .upsert({ user_id: user.id, exercise_id: ex.id }, { onConflict: "user_id,exercise_id", ignoreDuplicates: true });
  }

  const { data: next } = await admin
    .from("practice_exercises")
    .select("slug")
    .eq("level", ex.level)
    .eq("is_published", true)
    .gt("position", ex.position)
    .order("position", { ascending: true })
    .limit(1)
    .maybeSingle();

  const exercise = ex as unknown as PracticeExercise;
  const info = partInfo(exercise.level as PracticeLevel, exercise.part_key);

  return (
    <ExercisePlayer
      exercise={exercise}
      partLabel={`${info.label}${info.exam ? ` · ${info.exam}` : ""}`}
      nextSlug={next?.slug ?? null}
    />
  );
}
