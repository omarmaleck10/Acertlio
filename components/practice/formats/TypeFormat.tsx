"use client";

import { Fragment, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { isAccepted } from "@/lib/practice/grade";
import type { FinishHandler, TypeContent } from "@/lib/practice/types";
import { Feedback, PrimaryButton } from "../ui";

const GAP_RE = /\[\[(\d+)\]\]/g;

/** Escribe la palabra que falta en cada hueco (con palabra base si la hay). */
export function TypeFormat({ content, onDone }: { content: TypeContent; onDone: FinishHandler }) {
  const n = content.answers.length;
  const [values, setValues] = useState<string[]>(() => Array(n).fill(""));
  const [checked, setChecked] = useState(false);

  const parts = useMemo(() => content.text.split(GAP_RE), [content.text]);
  const results = values.map((v, g) => isAccepted(v, content.answers[g]));
  const score = results.filter(Boolean).length;
  const allFilled = values.every((v) => v.trim().length > 0);
  const longest = Math.max(...content.answers.map((a) => a[0].length));

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!checked && allFilled) setChecked(true);
        }}
        className="rounded-lg border border-rule bg-white px-5 py-5 text-[17px] leading-[2.4] text-ink"
      >
        {parts.map((p, i) => {
          if (i % 2 === 0) {
            return (
              <Fragment key={i}>
                {p.split("\n").map((line, k, arr) => (
                  <Fragment key={k}>
                    {line}
                    {k < arr.length - 1 && <br />}
                  </Fragment>
                ))}
              </Fragment>
            );
          }
          const g = Number(p);
          const hint = content.hints?.[g];
          return (
            <span key={i} className="mx-0.5 inline-flex items-baseline gap-1 whitespace-nowrap">
              <input
                value={values[g]}
                disabled={checked}
                onChange={(e) => {
                  const next = values.slice();
                  next[g] = e.target.value;
                  setValues(next);
                }}
                aria-label={`Hueco ${g + 1}`}
                placeholder={String(g + 1)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                style={{ width: `${Math.max(6, Math.min(16, longest + 3))}ch` }}
                className={cn(
                  "rounded-md border-2 bg-paper px-2 py-0.5 text-center text-base font-medium leading-7 focus:border-navy focus:bg-white focus:outline-none",
                  !checked && "border-navy/25",
                  checked && results[g] && "border-ok bg-ok/10",
                  checked && !results[g] && "border-bad bg-bad/10 text-bad"
                )}
              />
              {hint ? (
                <span className="rounded bg-navy-50 px-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-navy">
                  {hint}
                </span>
              ) : null}
              {checked && !results[g] && (
                <span className="text-base font-semibold text-ok">{content.answers[g][0]}</span>
              )}
            </span>
          );
        })}
        <button type="submit" className="hidden" />
      </form>

      {!checked ? (
        <div className="mt-6 flex justify-end">
          <PrimaryButton onClick={() => setChecked(true)} disabled={!allFilled}>
            Comprobar
          </PrimaryButton>
        </div>
      ) : (
        <>
          <Feedback ok={score === n} title={`${score} de ${n} correctas`} />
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
