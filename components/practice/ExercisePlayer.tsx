"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { FORMAT_LABELS } from "@/lib/practice/parts";
import type {
  BankContent,
  ChoiceContent,
  ErrorContent,
  OrderContent,
  PairsContent,
  PracticeExercise,
  SequenceContent,
  SortContent,
  TfContent,
  TransformContent,
  TypeContent,
} from "@/lib/practice/types";
import { savePracticeResultAction } from "@/app/alumno/practica/actions";
import { ChoiceFormat } from "./formats/ChoiceFormat";
import { BankFormat } from "./formats/BankFormat";
import { TypeFormat } from "./formats/TypeFormat";
import { PairsFormat } from "./formats/PairsFormat";
import { OrderFormat } from "./formats/OrderFormat";
import { ErrorFormat } from "./formats/ErrorFormat";
import { SortFormat } from "./formats/SortFormat";
import { SequenceFormat } from "./formats/SequenceFormat";
import { TransformFormat } from "./formats/TransformFormat";
import { SecondaryButton, primaryClass } from "./ui";

function hashSeed(s: string) {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1_000_003;
  return h;
}

function resultMessage(pct: number) {
  if (pct === 100) return "¡Perfecto! Lo tienes dominado.";
  if (pct >= 80) return "¡Muy bien! Vas por muy buen camino.";
  if (pct >= 60) return "Bien. Repasa los fallos y vuelve a intentarlo.";
  return "Sigue practicando: repítelo y verás cómo mejora.";
}

export function ExercisePlayer({
  exercise,
  partLabel,
  nextSlug,
}: {
  exercise: PracticeExercise;
  partLabel: string;
  nextSlug: string | null;
}) {
  const [seed, setSeed] = useState(() => hashSeed(exercise.slug));
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [, startTransition] = useTransition();

  function finish(score: number, total: number) {
    setResult({ score, total });
    startTransition(() => {
      void savePracticeResultAction(exercise.id, score, total);
    });
  }

  function retry() {
    setResult(null);
    setSeed(Math.floor(Math.random() * 1_000_000) + 1);
    setRound((r) => r + 1);
  }

  const props = { seed, onDone: finish };
  const c = exercise.content;
  let body: React.ReactNode;
  switch (exercise.format) {
    case "choice":
      body = <ChoiceFormat content={c as ChoiceContent} {...props} />;
      break;
    case "tf": {
      const tf = c as TfContent;
      body = (
        <ChoiceFormat
          keepOrder
          content={{
            passage: tf.passage,
            items: tf.items.map((it) => ({ q: it.s, options: ["Verdadero", "Falso"], answer: it.answer ? 0 : 1, why: it.why })),
          }}
          {...props}
        />
      );
      break;
    }
    case "bank":
      body = <BankFormat content={c as BankContent} {...props} />;
      break;
    case "type":
      body = <TypeFormat content={c as TypeContent} onDone={finish} />;
      break;
    case "pairs":
      body = <PairsFormat content={c as PairsContent} {...props} />;
      break;
    case "order":
      body = <OrderFormat content={c as OrderContent} {...props} />;
      break;
    case "error":
      body = <ErrorFormat content={c as ErrorContent} onDone={finish} />;
      break;
    case "sort":
      body = <SortFormat content={c as SortContent} {...props} />;
      break;
    case "sequence":
      body = <SequenceFormat content={c as SequenceContent} {...props} />;
      break;
    case "transform":
      body = <TransformFormat content={c as TransformContent} onDone={finish} />;
      break;
  }

  const pct = result ? Math.round((result.score / result.total) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <Link href={`/alumno/practica?nivel=${exercise.level}`} className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy">
        <ArrowLeft className="h-4 w-4" /> Práctica {exercise.level}
      </Link>

      <header className="mb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-navy px-2.5 py-1 text-white">{exercise.level}</span>
          <span className="rounded-full bg-saffron/15 px-2.5 py-1 text-saffron">{FORMAT_LABELS[exercise.format]}</span>
          <span className="text-muted">{partLabel}</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{exercise.title}</h1>
        <p className="mt-1.5 text-[15px] text-muted">{exercise.instructions}</p>
      </header>

      {result ? (
        <div className="rounded-xl border border-rule bg-white px-6 py-10 text-center">
          <div
            className={cn(
              "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full",
              pct >= 80 ? "bg-ok/10 text-ok" : pct >= 60 ? "bg-saffron/15 text-saffron" : "bg-navy-50 text-navy"
            )}
          >
            <Trophy className="h-8 w-8" />
          </div>
          <p className="text-4xl font-bold tracking-tight text-ink">
            {result.score}/{result.total}
          </p>
          <p className="mt-1 text-sm font-medium text-muted">{pct}% de aciertos</p>
          <p className="mx-auto mt-4 max-w-sm text-base text-ink">{resultMessage(pct)}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <SecondaryButton onClick={retry}>
              <RotateCcw className="h-4 w-4" /> Repetir
            </SecondaryButton>
            {nextSlug ? (
              <Link href={`/alumno/practica/${nextSlug}`} className={primaryClass}>
                Siguiente ejercicio <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link href={`/alumno/practica?nivel=${exercise.level}`} className={primaryClass}>
                Volver a la lista
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div key={round}>{body}</div>
      )}
    </div>
  );
}
