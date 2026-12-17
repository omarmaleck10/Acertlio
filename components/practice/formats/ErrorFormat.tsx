"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ErrorContent, FinishHandler } from "@/lib/practice/types";
import { Feedback, PrimaryButton, StepProgress } from "../ui";

/** Cada frase tiene UNA palabra incorrecta: tócala. */
export function ErrorFormat({ content, onDone }: { content: ErrorContent; onDone: FinishHandler }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const items = content.items;
  const item = items[idx];
  const answered = picked !== null;
  const correct = picked === item.wrong;

  function pick(i: number) {
    if (answered) return;
    setPicked(i);
    if (i === item.wrong) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 >= items.length) return onDone(score, items.length);
    setIdx(idx + 1);
    setPicked(null);
  }

  return (
    <div>
      <StepProgress current={idx} total={items.length} />
      <p className="mb-3 text-sm text-muted">Toca la palabra que está mal.</p>
      <div className="flex flex-wrap gap-x-1.5 gap-y-2 rounded-lg border border-rule bg-white px-4 py-5 text-lg leading-relaxed">
        {item.tokens.map((t, i) => {
          const isWrong = i === item.wrong;
          return (
            <span key={i} className="inline-flex flex-col items-center">
              <button
                type="button"
                disabled={answered}
                onClick={() => pick(i)}
                className={cn(
                  "rounded px-1.5 py-0.5 transition",
                  !answered && "hover:bg-saffron/20 hover:text-ink",
                  answered && isWrong && "bg-bad/10 text-bad line-through",
                  answered && i === picked && !isWrong && "bg-navy-50 ring-1 ring-navy/30"
                )}
              >
                {t}
              </button>
              {answered && isWrong && (
                <span className="text-sm font-semibold text-ok">{item.fix}</span>
              )}
            </span>
          );
        })}
      </div>

      {answered && (
        <>
          <Feedback ok={correct} title={correct ? "¡Bien visto!" : "Esa no era"}>
            <p>
              El error es <strong>{item.tokens[item.wrong]}</strong> → <strong>{item.fix}</strong>.
            </p>
            {item.why ? <p className="mt-1">{item.why}</p> : null}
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
