"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { shuffleNotIdentity } from "@/lib/practice/grade";
import type { FinishHandler, SequenceContent } from "@/lib/practice/types";
import { Feedback, PrimaryButton, SecondaryButton } from "../ui";

/** Ordenar frases o párrafos: tócalos en el orden en que van. */
export function SequenceFormat({ content, seed, onDone }: { content: SequenceContent; seed: number; onDone: FinishHandler }) {
  const n = content.parts.length;
  const pool = useMemo(() => shuffleNotIdentity(content.parts.map((t, i) => ({ t, i })), seed), [content, seed]);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const score = order.filter((pi, pos) => pi === pos).length;

  return (
    <div>
      {content.intro ? <p className="mb-4 rounded-lg bg-navy-50 px-4 py-3 text-[15px] leading-relaxed text-ink">{content.intro}</p> : null}

      <ol className="space-y-2">
        {order.map((pi, pos) => {
          const ok = pi === pos;
          return (
            <li key={pi}>
              <button
                type="button"
                disabled={checked}
                onClick={() => setOrder(order.filter((x) => x !== pi))}
                className={cn(
                  "flex w-full items-start gap-3 rounded-lg border-2 px-4 py-3 text-left text-[15px] leading-relaxed transition",
                  !checked && "border-navy/30 bg-white hover:border-bad/50",
                  checked && ok && "border-ok bg-ok/5",
                  checked && !ok && "border-bad bg-bad/5"
                )}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                  {pos + 1}
                </span>
                <span>{content.parts[pi]}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {!checked && order.length < n && (
        <>
          <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-muted">
            {order.length === 0 ? "Toca primero la parte que va al principio" : "¿Qué va después?"}
          </p>
          <div className="space-y-2">
            {pool
              .filter(({ i }) => !order.includes(i))
              .map(({ t, i }) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setOrder([...order, i])}
                  className="w-full rounded-lg border-2 border-dashed border-rule bg-paper px-4 py-3 text-left text-[15px] leading-relaxed text-ink transition hover:border-navy hover:bg-white"
                >
                  {t}
                </button>
              ))}
          </div>
        </>
      )}

      {!checked ? (
        <div className="mt-6 flex justify-between gap-3">
          <SecondaryButton onClick={() => setOrder([])} disabled={order.length === 0}>
            <RotateCcw className="h-4 w-4" /> Empezar de nuevo
          </SecondaryButton>
          <PrimaryButton onClick={() => setChecked(true)} disabled={order.length < n}>
            Comprobar
          </PrimaryButton>
        </div>
      ) : (
        <>
          <Feedback ok={score === n} title={score === n ? "¡Orden perfecto!" : `${score} de ${n} en su sitio`}>
            {score < n && (
              <ol className="mt-1 list-decimal space-y-1 pl-5">
                {content.parts.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ol>
            )}
          </Feedback>
          <div className="mt-5 flex justify-end">
            <PrimaryButton onClick={() => onDone(score, n)} autoFocus>
              Ver resultado <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </>
      )}
    </div>
  );
}
