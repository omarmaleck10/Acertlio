"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { seededShuffle } from "@/lib/practice/grade";
import type { FinishHandler, PairsContent } from "@/lib/practice/types";
import { Feedback, PrimaryButton } from "../ui";

/** Juego de parejas: toca un elemento de la izquierda y su pareja a la derecha. */
export function PairsFormat({ content, seed, onDone }: { content: PairsContent; seed: number; onDone: FinishHandler }) {
  const n = content.left.length;
  const left = useMemo(() => seededShuffle(content.left.map((t, i) => ({ t, i })), seed), [content, seed]);
  const right = useMemo(() => seededShuffle(content.right.map((t, i) => ({ t, i })), seed + 99), [content, seed]);

  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [missed, setMissed] = useState<Set<number>>(new Set()); // izquierdas con algún fallo
  const [flash, setFlash] = useState<number | null>(null);

  const done = matched.size === n;
  const score = n - missed.size;

  function tapRight(ri: number) {
    if (sel === null || matched.has(ri)) return;
    if (ri === sel) {
      const m = new Set(matched);
      m.add(ri);
      setMatched(m);
      setSel(null);
    } else {
      const ms = new Set(missed);
      ms.add(sel);
      setMissed(ms);
      setFlash(ri);
      setTimeout(() => setFlash(null), 450);
    }
  }

  const cell =
    "min-h-[52px] w-full rounded-lg border-2 px-3 py-2.5 text-left text-[15px] leading-snug transition";

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {content.left_label && <p className="text-xs font-semibold uppercase tracking-wider text-muted">{content.left_label}</p>}
          {left.map(({ t, i }) => (
            <button
              key={i}
              type="button"
              disabled={matched.has(i)}
              onClick={() => setSel(sel === i ? null : i)}
              className={cn(
                cell,
                matched.has(i) && "border-ok/40 bg-ok/10 text-ink/70",
                !matched.has(i) && sel === i && "border-saffron bg-saffron/10 font-medium",
                !matched.has(i) && sel !== i && "border-rule bg-white hover:border-navy"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {content.right_label && <p className="text-xs font-semibold uppercase tracking-wider text-muted">{content.right_label}</p>}
          {right.map(({ t, i }) => (
            <button
              key={i}
              type="button"
              disabled={matched.has(i) || sel === null}
              onClick={() => tapRight(i)}
              className={cn(
                cell,
                matched.has(i) && "border-ok/40 bg-ok/10 text-ink/70",
                !matched.has(i) && flash === i && "border-bad bg-bad/10",
                !matched.has(i) && flash !== i && "border-rule bg-white enabled:hover:border-navy disabled:cursor-default"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {!done ? (
        <p className="mt-4 text-center text-sm text-muted">
          {sel === null ? "Toca un elemento de la izquierda…" : "…y ahora su pareja de la derecha."}
        </p>
      ) : (
        <>
          <Feedback
            ok={missed.size === 0}
            title={missed.size === 0 ? "¡Todas a la primera!" : `${score} de ${n} parejas a la primera`}
          />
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
