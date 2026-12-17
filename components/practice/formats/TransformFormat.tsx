"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { isAccepted } from "@/lib/practice/grade";
import type { FinishHandler, TransformContent } from "@/lib/practice/types";
import { Feedback, PrimaryButton, StepProgress } from "../ui";

/** Reescribir una frase usando la palabra clave (estilo key word transformation). */
export function TransformFormat({ content, onDone }: { content: TransformContent; onDone: FinishHandler }) {
  const [idx, setIdx] = useState(0);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);

  const items = content.items;
  const item = items[idx];

  function check() {
    if (!value.trim() || checked !== null) return;
    const ok = isAccepted(value, item.answers);
    setChecked(ok);
    if (ok) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 >= items.length) return onDone(score, items.length);
    setIdx(idx + 1);
    setValue("");
    setChecked(null);
  }

  return (
    <div>
      <StepProgress current={idx} total={items.length} />
      <div className="rounded-lg border border-rule bg-white px-5 py-5">
        <p className="text-lg text-ink">{item.original}</p>
        <p className="mt-4 inline-block rounded bg-navy px-3 py-1 font-mono text-sm font-bold tracking-wider text-white">
          {item.key.toUpperCase()}
        </p>
        <form
          className="mt-4 flex flex-wrap items-center gap-2 text-lg text-ink"
          onSubmit={(e) => {
            e.preventDefault();
            checked === null ? check() : next();
          }}
        >
          <span>{item.lead_in}</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={checked !== null}
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="escribe aquí…"
            className="min-w-[12rem] flex-1 rounded-lg border-2 border-navy/30 bg-paper px-3 py-2 text-base focus:border-navy focus:outline-none disabled:bg-white"
          />
          <span>{item.lead_out}</span>
        </form>
      </div>

      {checked === null ? (
        <div className="mt-5 flex justify-end">
          <PrimaryButton onClick={check} disabled={!value.trim()}>
            Comprobar
          </PrimaryButton>
        </div>
      ) : (
        <>
          <Feedback ok={checked}>
            <p>
              Respuesta: {item.lead_in} <strong>{item.answers[0]}</strong> {item.lead_out}
            </p>
            {item.answers.length > 1 && (
              <p className="mt-1 text-xs text-muted">También vale: {item.answers.slice(1).join(" · ")}</p>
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
