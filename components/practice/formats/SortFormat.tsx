"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { seededShuffle } from "@/lib/practice/grade";
import type { FinishHandler, SortContent } from "@/lib/practice/types";
import { Feedback, PrimaryButton } from "../ui";

/** Clasificar: toca una ficha y después el grupo al que pertenece. */
export function SortFormat({ content, seed, onDone }: { content: SortContent; seed: number; onDone: FinishHandler }) {
  const items = useMemo(() => seededShuffle(content.items.map((it, i) => ({ ...it, i })), seed), [content, seed]);
  const n = items.length;
  const [placement, setPlacement] = useState<Record<number, number>>({});
  const [sel, setSel] = useState<number | null>(items[0]?.i ?? null);
  const [checked, setChecked] = useState(false);

  const pending = items.filter((it) => placement[it.i] === undefined);
  const score = items.filter((it) => placement[it.i] === it.cat).length;

  function drop(cat: number) {
    if (sel === null || checked) return;
    const next = { ...placement, [sel]: cat };
    setPlacement(next);
    const rest = items.filter((it) => next[it.i] === undefined);
    setSel(rest[0]?.i ?? null);
  }

  function unplace(i: number) {
    if (checked) return;
    const next = { ...placement };
    delete next[i];
    setPlacement(next);
    setSel(i);
  }

  return (
    <div>
      {!checked && (
        <div className="mb-4 min-h-[56px] rounded-lg border border-rule bg-white px-3 py-3">
          {pending.length === 0 ? (
            <p className="py-1 text-center text-sm text-muted">Todo clasificado. ¡Comprueba!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {pending.map((it) => (
                <button
                  key={it.i}
                  type="button"
                  onClick={() => setSel(it.i)}
                  className={cn(
                    "rounded-full border-2 px-4 py-2 text-base font-medium transition",
                    sel === it.i ? "border-saffron bg-saffron/10 text-ink" : "border-rule bg-paper text-ink hover:border-navy"
                  )}
                >
                  {it.text}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={cn("grid gap-3", content.categories.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {content.categories.map((c, ci) => (
          <div
            key={ci}
            role="button"
            tabIndex={0}
            onClick={() => drop(ci)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && drop(ci)}
            className={cn(
              "min-h-[130px] rounded-lg border-2 px-3 py-3 transition",
              !checked && sel !== null ? "cursor-pointer border-navy/30 bg-navy-50/50 hover:border-navy" : "border-rule bg-white"
            )}
          >
            <p className="mb-2 text-sm font-semibold text-navy">{c}</p>
            <div className="flex flex-wrap gap-1.5">
              {items
                .filter((it) => placement[it.i] === ci)
                .map((it) => {
                  const ok = it.cat === ci;
                  return (
                    <button
                      key={it.i}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Con una ficha seleccionada, tocar el grupo (aunque sea sobre otra ficha) la coloca ahí.
                        if (sel !== null) drop(ci);
                        else unplace(it.i);
                      }}
                      className={cn(
                        "rounded-full px-3 py-1 text-sm font-medium",
                        !checked && "bg-navy text-white",
                        checked && ok && "bg-ok/15 text-ink",
                        checked && !ok && "bg-bad/15 text-bad line-through"
                      )}
                      title={checked && !ok ? `Va en: ${content.categories[it.cat]}` : undefined}
                    >
                      {it.text}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      {!checked ? (
        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-xs text-muted">Para corregir, coloca todo y toca la ficha que quieras mover.</p>
          <PrimaryButton onClick={() => setChecked(true)} disabled={pending.length > 0}>
            Comprobar
          </PrimaryButton>
        </div>
      ) : (
        <>
          <Feedback ok={score === n} title={`${score} de ${n} bien clasificadas`}>
            {score < n && (
              <ul className="mt-1 space-y-0.5">
                {items
                  .filter((it) => placement[it.i] !== it.cat)
                  .map((it) => (
                    <li key={it.i}>
                      <strong>{it.text}</strong> → {content.categories[it.cat]}
                    </li>
                  ))}
              </ul>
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
