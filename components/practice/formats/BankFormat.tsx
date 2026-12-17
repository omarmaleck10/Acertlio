"use client";

import { Fragment, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { normalizeAnswer, seededShuffle } from "@/lib/practice/grade";
import type { BankContent, FinishHandler } from "@/lib/practice/types";
import { Feedback, PrimaryButton } from "../ui";

const GAP_RE = /\[\[(\d+)\]\]/g;

/** Texto con huecos: toca un hueco y luego la palabra del banco que va ahí. */
export function BankFormat({ content, seed, onDone }: { content: BankContent; seed: number; onDone: FinishHandler }) {
  const n = content.answers.length;
  const [filled, setFilled] = useState<(number | null)[]>(() => Array(n).fill(null)); // id de ficha por hueco
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState(false);

  const chips = useMemo(
    () => seededShuffle([...content.answers, ...content.extras].map((w, id) => ({ w, id })), seed),
    [content, seed]
  );
  const chipById = (id: number) => chips.find((c) => c.id === id)!;

  const parts = useMemo(() => content.text.split(GAP_RE), [content.text]);
  const results = filled.map(
    (id, g) => id !== null && normalizeAnswer(chipById(id).w) === normalizeAnswer(content.answers[g])
  );
  const score = results.filter(Boolean).length;
  const allFilled = filled.every((x) => x !== null);

  function place(id: number) {
    if (checked) return;
    const next = filled.slice();
    next[active] = id;
    setFilled(next);
    const nextEmpty = next.findIndex((x, i) => x === null && i !== active);
    if (nextEmpty !== -1) setActive(nextEmpty);
  }

  function tapGap(g: number) {
    if (checked) return;
    if (filled[g] !== null && active === g) {
      const next = filled.slice();
      next[g] = null;
      setFilled(next);
    }
    setActive(g);
  }

  return (
    <div>
      <div className="rounded-lg border border-rule bg-white px-5 py-5 text-[17px] leading-[2.3] text-ink">
        {parts.map((p, i) =>
          i % 2 === 0 ? (
            <Fragment key={i}>
              {p.split("\n").map((line, k, arr) => (
                <Fragment key={k}>
                  {line}
                  {k < arr.length - 1 && <br />}
                </Fragment>
              ))}
            </Fragment>
          ) : (
            (() => {
              const g = Number(p);
              const id = filled[g];
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => tapGap(g)}
                  className={cn(
                    "mx-0.5 inline-flex min-w-[5.5rem] items-center justify-center rounded-md border-2 px-2 align-baseline text-base font-medium leading-8 transition",
                    !checked && active === g && "border-saffron bg-saffron/10",
                    !checked && active !== g && (id === null ? "border-dashed border-navy/30 bg-paper text-muted" : "border-navy/40 bg-navy-50"),
                    checked && results[g] && "border-ok bg-ok/10 text-ink",
                    checked && !results[g] && "border-bad bg-bad/10 text-bad"
                  )}
                >
                  {id === null ? g + 1 : chipById(id).w}
                  {checked && !results[g] && (
                    <span className="ml-1.5 font-semibold text-ok no-underline">→ {content.answers[g]}</span>
                  )}
                </button>
              );
            })()
          )
        )}
      </div>

      {!checked && (
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((c) => {
            const used = filled.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                disabled={used}
                onClick={() => place(c.id)}
                className={cn(
                  "rounded-full border-2 px-4 py-2 text-base font-medium transition",
                  used ? "border-rule bg-rule/40 text-muted line-through" : "border-navy/20 bg-white text-ink hover:border-navy hover:bg-navy-50"
                )}
              >
                {c.w}
              </button>
            );
          })}
        </div>
      )}

      {!checked ? (
        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-xs text-muted">Toca un hueco para cambiarlo. Sobran palabras.</p>
          <PrimaryButton onClick={() => setChecked(true)} disabled={!allFilled}>
            Comprobar
          </PrimaryButton>
        </div>
      ) : (
        <>
          <Feedback ok={score === n} title={`${score} de ${n} huecos correctos`} />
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
