"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { seededShuffle } from "@/lib/practice/grade";
import type { ChoiceContent, FinishHandler } from "@/lib/practice/types";
import { Feedback, Passage, PrimaryButton, StepProgress } from "../ui";

/**
 * Una pregunta cada vez: tocas una opción y ves al instante si es correcta
 * y por qué. Sirve también para Verdadero/Falso (keepOrder).
 */
export function ChoiceFormat({
  content,
  seed,
  onDone,
  keepOrder = false,
}: {
  content: ChoiceContent;
  seed: number;
  onDone: FinishHandler;
  keepOrder?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const items = content.items;
  const item = items[idx];

  // Opciones barajadas, guardando el índice original para corregir.
  const options = useMemo(() => {
    const withIdx = item.options.map((text, i) => ({ text, i }));
    return keepOrder ? withIdx : seededShuffle(withIdx, seed + idx * 31);
  }, [item, seed, idx, keepOrder]);

  const answered = picked !== null;
  const correct = picked === item.answer;

  function pick(i: number) {
    if (answered) return;
    setPicked(i);
    if (i === item.answer) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 >= items.length) {
      onDone(score, items.length);
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
  }

  return (
    <div>
      {content.passage ? <Passage text={content.passage} className="mb-5" /> : null}
      <StepProgress current={idx} total={items.length} />

      <p className="mb-4 whitespace-pre-line text-lg font-medium leading-snug text-ink">{item.q}</p>

      <div className={cn("grid gap-2.5", keepOrder && item.options.length === 2 && "grid-cols-2")}>
        {options.map((o) => {
          const isAnswer = o.i === item.answer;
          const isPicked = o.i === picked;
          return (
            <button
              key={o.i}
              type="button"
              onClick={() => pick(o.i)}
              disabled={answered}
              className={cn(
                "min-h-[52px] rounded-lg border-2 px-4 py-3 text-left text-base transition",
                !answered && "border-rule bg-white hover:border-navy hover:bg-navy-50",
                answered && isAnswer && "border-ok bg-ok/10 font-semibold text-ink",
                answered && isPicked && !isAnswer && "border-bad bg-bad/10 text-ink line-through decoration-bad/60",
                answered && !isAnswer && !isPicked && "border-rule bg-white text-muted"
              )}
            >
              {o.text}
            </button>
          );
        })}
      </div>

      {answered && (
        <>
          <Feedback ok={correct}>
            {!correct && (
              <p>
                La respuesta correcta es <strong>{item.options[item.answer]}</strong>.
              </p>
            )}
            {item.why ? <p className={cn(!correct && "mt-1")}>{item.why}</p> : null}
          </Feedback>
          <div className="mt-5 flex justify-end">
            <PrimaryButton onClick={next} autoFocus>
              {idx + 1 >= items.length ? "Ver resultado" : "Siguiente"}
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </>
      )}
    </div>
  );
}
