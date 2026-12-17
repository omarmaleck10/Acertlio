"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { normalizeAnswer, shuffleNotIdentity } from "@/lib/practice/grade";
import type { FinishHandler, OrderContent } from "@/lib/practice/types";
import { Feedback, PrimaryButton, SecondaryButton, StepProgress } from "../ui";

/** Toca las palabras en orden para formar la frase. */
export function OrderFormat({ content, seed, onDone }: { content: OrderContent; seed: number; onDone: FinishHandler }) {
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);

  const items = content.items;
  const item = items[idx];

  const tiles = useMemo(
    () => shuffleNotIdentity(item.words.map((w, i) => ({ w, i })), seed + idx * 17),
    [item, seed, idx]
  );

  const sentence = placed.map((i) => item.words[i]).join(" ");
  const complete = placed.length === item.words.length;

  function check() {
    const target = [item.words.join(" "), ...(item.alt ?? [])].map(normalizeAnswer);
    const ok = target.includes(normalizeAnswer(sentence));
    setChecked(ok);
    if (ok) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 >= items.length) return onDone(score, items.length);
    setIdx(idx + 1);
    setPlaced([]);
    setChecked(null);
  }

  return (
    <div>
      <StepProgress current={idx} total={items.length} />
      {item.hint ? <p className="mb-3 text-sm italic text-muted">{item.hint}</p> : null}

      {/* Línea de respuesta */}
      <div
        className={cn(
          "flex min-h-[64px] flex-wrap items-center gap-2 rounded-lg border-2 border-dashed px-3 py-3",
          checked === null && "border-navy/30 bg-white",
          checked === true && "border-ok bg-ok/5",
          checked === false && "border-bad bg-bad/5"
        )}
      >
        {placed.length === 0 && <span className="text-sm text-muted">Toca las palabras de abajo en orden…</span>}
        {placed.map((ti, k) => (
          <button
            key={`${ti}-${k}`}
            type="button"
            disabled={checked !== null}
            onClick={() => setPlaced(placed.filter((_, j) => j !== k))}
            className="rounded-md bg-navy px-3 py-2 text-base font-medium text-white shadow-sm transition hover:bg-navy-600"
          >
            {item.words[ti]}
          </button>
        ))}
      </div>

      {/* Fichas disponibles */}
      <div className="mt-4 flex flex-wrap gap-2">
        {tiles.map(({ w, i }) => {
          const used = placed.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={used || checked !== null}
              onClick={() => setPlaced([...placed, i])}
              className={cn(
                "rounded-md border-2 px-3 py-2 text-base font-medium transition",
                used ? "border-transparent bg-rule/60 text-transparent" : "border-rule bg-white text-ink hover:border-navy hover:bg-navy-50"
              )}
            >
              {w}
            </button>
          );
        })}
      </div>

      {checked === null ? (
        <div className="mt-6 flex justify-between gap-3">
          <SecondaryButton onClick={() => setPlaced([])} disabled={placed.length === 0}>
            <RotateCcw className="h-4 w-4" /> Borrar
          </SecondaryButton>
          <PrimaryButton onClick={check} disabled={!complete}>
            Comprobar
          </PrimaryButton>
        </div>
      ) : (
        <>
          <Feedback ok={checked}>
            {!checked && (
              <p>
                Frase correcta: <strong>{item.words.join(" ")}</strong>
              </p>
            )}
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
