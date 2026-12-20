"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { QUICK_LEVELS, QUICK_TEST, type QuickLevel } from "@/lib/quick-test/questions";

type Stage = "pick" | "quiz" | "result";

function levelInfo(level: QuickLevel) {
  return QUICK_LEVELS.find((l) => l.level === level)!;
}

/** Copia los utm_* de la URL actual para que el alta sepa de qué red viene. */
function useUtmQuery() {
  const [utm, setUtm] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const out = new URLSearchParams();
    q.forEach((v, k) => {
      if (k.startsWith("utm_")) out.set(k, v);
    });
    setUtm(out.toString());
  }, []);
  return utm;
}

export function QuickTest() {
  const [stage, setStage] = useState<Stage>("pick");
  const [level, setLevel] = useState<QuickLevel>("B2");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const utm = useUtmQuery();

  // ?nivel=B2 en el enlace → empieza directamente en ese nivel
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = (q.get("nivel") ?? "").toUpperCase() as QuickLevel;
    if (QUICK_LEVELS.some((l) => l.level === n)) start(n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const questions = QUICK_TEST[level];
  const current = questions[index];
  const chosen = answers[index] ?? null;
  const score = useMemo(
    () => answers.reduce<number>((acc, a, i) => acc + (a === questions[i]?.answer ? 1 : 0), 0),
    [answers, questions]
  );

  function start(l: QuickLevel) {
    setLevel(l);
    setIndex(0);
    setAnswers(Array(QUICK_TEST[l].length).fill(null));
    setStage("quiz");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function choose(i: number) {
    if (chosen !== null) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = i;
      return next;
    });
  }

  function next() {
    if (index + 1 < questions.length) setIndex(index + 1);
    else {
      setStage("result");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const signupHref = `/individual/empezar?nivel=${level}${utm ? `&${utm}` : ""}`;

  // ── Elegir nivel ────────────────────────────────────────────
  if (stage === "pick") {
    return (
      <div className="rounded-[28px] border border-rule bg-white p-6 md:p-10">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
          ¿Qué examen preparas?
        </h2>
        <p className="mt-2 text-body">Elige un nivel. Puedes probar otro al terminar.</p>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {QUICK_LEVELS.map((l) => (
            <button
              key={l.level}
              type="button"
              onClick={() => start(l.level)}
              className="group flex flex-col rounded-2xl border border-rule bg-paper p-5 text-left transition-colors hover:border-navy/40 hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              <span className="font-display text-3xl font-semibold text-navy">{l.level}</span>
              <span className="mt-2 block font-medium text-ink">{l.exam}</span>
              <span className="mt-1 block text-sm text-muted">{l.hint}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-navy">
                Empezar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Resultado ───────────────────────────────────────────────
  if (stage === "result") {
    const info = levelInfo(level);
    const lower = QUICK_LEVELS[QUICK_LEVELS.findIndex((l) => l.level === level) - 1];
    const higher = QUICK_LEVELS[QUICK_LEVELS.findIndex((l) => l.level === level) + 1];
    const message =
      score >= 9
        ? { t: "¡Muy bien!", b: `Dominas bien estas preguntas de ${info.exam}. El siguiente paso es ver cómo te va con un simulacro completo, con tiempo y con Writing.` }
        : score >= 6
          ? { t: "Buena base.", b: `Tienes una base sólida para ${info.exam}, con algunos puntos que pulir. Un simulacro completo te dirá en qué parte del examen pierdes más puntos.` }
          : { t: "Este nivel aún se te resiste.", b: `No pasa nada: es justo lo que hay que trabajar. ${lower ? `Puedes probar con ${lower.exam} o ` : ""}empezar a practicar ${info.exam} parte por parte.` };

    return (
      <div className="space-y-6">
        <div className="rounded-[28px] bg-navy p-6 text-white shadow-xl ring-1 ring-white/15 md:p-10">
          <p className="text-sm text-white/70">Prueba rápida · {info.exam}</p>
          <p className="mt-4 font-display text-6xl font-semibold tracking-[-0.04em] md:text-7xl">
            {score}
            <span className="text-3xl text-white/50 md:text-4xl">/{questions.length}</span>
          </p>
          <p className="mt-4 font-display text-2xl font-semibold">{message.t}</p>
          <p className="mt-2 max-w-2xl leading-relaxed text-white/80">{message.b}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={signupHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-mint px-7 font-display font-semibold text-navy hover:bg-mint-600"
            >
              Hacer un simulacro completo gratis <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setStage("pick")}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 font-display font-semibold text-white hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" /> Probar otro nivel
            </button>
          </div>
          <p className="mt-4 text-sm text-white/60">7 días gratis, sin tarjeta. Hasta 3 simulacros y corrección IA del Writing.</p>
          {score >= 9 && higher && (
            <button type="button" onClick={() => start(higher.level)} className="mt-4 text-sm font-semibold text-mint underline underline-offset-4">
              ¿Te atreves con {higher.exam}?
            </button>
          )}
        </div>

        <div className="rounded-[28px] border border-rule bg-white p-6 md:p-8">
          <h3 className="font-display text-xl font-semibold text-ink">Tus respuestas</h3>
          <ol className="mt-5 divide-y divide-rule">
            {questions.map((q, i) => {
              const ok = answers[i] === q.answer;
              return (
                <li key={q.id} className="flex gap-3 py-4">
                  <span
                    className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${ok ? "bg-mint-soft text-mint-ink" : "bg-bad/10 text-bad"}`}
                    aria-label={ok ? "Correcta" : "Incorrecta"}
                  >
                    {ok ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-ink">{q.prompt}</p>
                    <p className="mt-1 text-sm text-body">
                      Respuesta: <strong className="text-ink">{q.options[q.answer].replace(/\.$/, "")}</strong>. {q.explanation}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="text-sm text-muted">
          Esta prueba es orientativa: diez preguntas no dan tu nivel ni tu nota de Cambridge. Para
          eso, haz un simulacro completo con el formato del examen.
        </p>
      </div>
    );
  }

  // ── Pregunta ────────────────────────────────────────────────
  const info = levelInfo(level);
  const answered = chosen !== null;
  const correct = chosen === current.answer;
  const parts = current.prompt.split("___");

  return (
    <div className="rounded-[28px] border border-rule bg-white p-6 md:p-10">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-ink">
          {info.exam} · <span className="text-muted">{current.part}</span>
        </span>
        <span className="tabular-nums text-muted">
          {index + 1} / {questions.length}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper" aria-hidden="true">
        <div
          className="h-full rounded-full bg-mint transition-all duration-300"
          style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {current.passage && (
        <div className="mt-6 whitespace-pre-line rounded-2xl border border-rule bg-paper p-5 text-[15px] leading-relaxed text-ink">
          {current.passage}
        </div>
      )}

      <p className="mt-6 font-display text-xl font-semibold leading-snug text-ink md:text-2xl">
        {parts.length > 1 ? (
          <>
            {parts[0]}
            <span className="mx-1 inline-block min-w-[4.5rem] border-b-2 border-navy text-center text-navy">
              {answered ? current.options[chosen!] : "\u00a0"}
            </span>
            {parts[1]}
          </>
        ) : (
          current.prompt
        )}
      </p>

      <div className="mt-6 grid gap-3">
        {current.options.map((opt, i) => {
          const isAnswer = i === current.answer;
          const isChosen = i === chosen;
          let cls = "border-rule bg-white hover:border-navy/40 hover:bg-paper";
          if (answered && isAnswer) cls = "border-mint bg-mint-soft";
          else if (answered && isChosen) cls = "border-bad/50 bg-bad/5";
          else if (answered) cls = "border-rule bg-white opacity-60";
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => choose(i)}
              className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${cls}`}
            >
              <span>{opt}</span>
              {answered && isAnswer && <Check className="h-5 w-5 flex-shrink-0 text-mint-ink" />}
              {answered && isChosen && !isAnswer && <X className="h-5 w-5 flex-shrink-0 text-bad" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-body" aria-live="polite">
            <strong className={correct ? "text-mint-ink" : "text-bad"}>
              {correct ? "¡Correcto! " : "No es esa. "}
            </strong>
            {current.explanation}
          </p>
          <button
            type="button"
            onClick={next}
            className="inline-flex h-12 flex-shrink-0 items-center justify-center gap-2 rounded-full bg-mint px-7 font-display font-semibold text-navy hover:bg-mint-600"
          >
            {index + 1 < questions.length ? "Siguiente" : "Ver resultado"} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
