import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowDownUp,
  CheckCircle2,
  Gamepad2,
  Keyboard,
  ListChecks,
  Lock,
  PenLine,
  Search,
  Shapes,
  SquareStack,
  Puzzle,
  ToggleLeft,
} from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/user";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPracticeAccess } from "@/lib/practice/access";
import { FORMAT_LABELS, LEVEL_NAMES, PARTS, PRACTICE_LEVELS } from "@/lib/practice/parts";
import type { PracticeFormat, PracticeLevel } from "@/lib/practice/types";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const FORMAT_ICONS: Record<PracticeFormat, React.ReactNode> = {
  choice: <ListChecks className="h-4 w-4" />,
  bank: <SquareStack className="h-4 w-4" />,
  type: <Keyboard className="h-4 w-4" />,
  pairs: <Gamepad2 className="h-4 w-4" />,
  order: <Puzzle className="h-4 w-4" />,
  tf: <ToggleLeft className="h-4 w-4" />,
  error: <Search className="h-4 w-4" />,
  sort: <Shapes className="h-4 w-4" />,
  sequence: <ArrowDownUp className="h-4 w-4" />,
  transform: <PenLine className="h-4 w-4" />,
};

export default async function PracticaPage(props: { searchParams: Promise<{ nivel?: string }> }) {
  const searchParams = await props.searchParams;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const profile = user.profile as unknown as Record<string, unknown>;
  const ownLevel = (profile.current_level as string | null) ?? null;
  const requested = (searchParams.nivel ?? "").toUpperCase();
  const level: PracticeLevel = (PRACTICE_LEVELS as string[]).includes(requested)
    ? (requested as PracticeLevel)
    : (PRACTICE_LEVELS as string[]).includes(ownLevel ?? "")
    ? (ownLevel as PracticeLevel)
    : "B2";

  const admin = createAdminClient();
  const [access, { data: exercises }, { data: progress }] = await Promise.all([
    getPracticeAccess({
      id: user.id,
      role: String(profile.role),
      is_individual: Boolean(profile.is_individual),
      is_test_account: Boolean(profile.is_test_account),
      trial_ends_at: (profile.trial_ends_at as string | null) ?? null,
      current_level: ownLevel,
    }),
    admin
      .from("practice_exercises")
      .select("id, slug, part_key, position, format, title, focus")
      .eq("level", level)
      .eq("is_published", true)
      .order("position", { ascending: true }),
    admin
      .from("practice_progress")
      .select("exercise_id, best_score, total, attempts_count")
      .eq("user_id", user.id),
  ]);

  const prog = new Map((progress ?? []).map((p) => [p.exercise_id, p]));
  const locked = !access.unlimited && (access.remaining ?? 0) <= 0;
  const list = exercises ?? [];
  const doneInLevel = list.filter((e) => (prog.get(e.id)?.attempts_count ?? 0) > 0).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider text-muted">Práctica</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Ejercicios para practicar</h1>
        <p className="mt-2 max-w-2xl text-[15px] text-muted">
          Ejercicios cortos e interactivos para entrenar cada parte del examen: juegos de parejas, ordenar
          frases, cazar errores, completar textos… Con corrección al instante. Repite los que quieras.
        </p>
      </header>

      {!access.unlimited && (
        <div
          className={cn(
            "mb-6 flex flex-col gap-3 rounded-lg border px-5 py-4 sm:flex-row sm:items-center sm:justify-between",
            locked ? "border-saffron/40 bg-saffron/10" : "border-rule bg-white"
          )}
        >
          <div>
            <p className="font-semibold text-ink">
              {locked
                ? `Has usado tus ${access.limit} ejercicios gratis`
                : `Plan gratis: te quedan ${access.remaining} de ${access.limit} ejercicios`}
            </p>
            <p className="text-sm text-muted">
              Los que ya has abierto puedes repetirlos siempre. Con el plan de pago, todos sin límite.
            </p>
          </div>
          <Link href="/alumno/facturacion" className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-600">
            Desbloquear todos
          </Link>
        </div>
      )}

      {/* Selector de nivel */}
      <nav className="mb-8 flex flex-wrap gap-2" aria-label="Nivel">
        {PRACTICE_LEVELS.map((lv) => (
          <Link
            key={lv}
            href={`/alumno/practica?nivel=${lv}`}
            className={cn(
              "rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition",
              lv === level ? "border-navy bg-navy text-white" : "border-rule bg-white text-ink hover:border-navy"
            )}
          >
            {lv}
            {lv === ownLevel && lv !== level ? <span className="ml-1 text-xs font-normal text-muted">(tu nivel)</span> : null}
          </Link>
        ))}
      </nav>

      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="text-xl font-semibold text-ink">{LEVEL_NAMES[level]}</h2>
        <p className="text-sm text-muted">
          {doneInLevel} de {list.length} hechos
        </p>
      </div>

      {list.length === 0 ? (
        <p className="rounded-lg border border-rule bg-white px-5 py-10 text-center text-sm text-muted">
          Pronto habrá ejercicios de este nivel.
        </p>
      ) : (
        <div className="space-y-8">
          {PARTS[level].map((part) => {
            const items = list.filter((e) => e.part_key === part.key);
            if (items.length === 0) return null;
            return (
              <section key={part.key}>
                <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-base font-semibold text-ink">{part.label}</h3>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted">{part.exam}</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((e) => {
                    const p = prog.get(e.id);
                    const opened = Boolean(p);
                    const done = (p?.attempts_count ?? 0) > 0;
                    const isLocked = locked && !opened;
                    const fmt = e.format as PracticeFormat;
                    return (
                      <Link
                        key={e.id}
                        href={isLocked ? "/alumno/facturacion" : `/alumno/practica/${e.slug}`}
                        className={cn(
                          "group flex flex-col rounded-lg border bg-white px-4 py-3.5 transition",
                          isLocked ? "border-rule opacity-60" : "border-rule hover:border-navy hover:shadow-sm"
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron">
                            {FORMAT_ICONS[fmt]}
                            {FORMAT_LABELS[fmt]}
                          </span>
                          {isLocked ? (
                            <Lock className="h-4 w-4 text-muted" />
                          ) : done ? (
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                                (p!.best_score ?? 0) === p!.total ? "bg-ok/10 text-ok" : "bg-navy-50 text-navy"
                              )}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {p!.best_score}/{p!.total}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-2 font-medium leading-snug text-ink group-hover:text-navy">{e.title}</p>
                        {e.focus ? <p className="mt-1 text-xs text-muted">{e.focus}</p> : null}
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
