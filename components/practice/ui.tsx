"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export const primaryClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-mint px-7 font-display text-base font-semibold text-navy transition hover:bg-mint-600 disabled:cursor-not-allowed disabled:opacity-40";

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(primaryClass, className)}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-rule bg-white px-6 text-base font-medium text-ink transition hover:bg-paper disabled:opacity-40",
        className
      )}
    >
      {children}
    </button>
  );
}

/** Barra de progreso de "pregunta X de N". */
export function StepProgress({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="mb-5">
      <div className="mb-1.5 flex justify-between text-xs font-medium text-muted">
        <span>
          {Math.min(current + 1, total)} de {total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-rule">
        <div className="h-full rounded-full bg-saffron transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Feedback({
  ok,
  title,
  children,
}: {
  ok: boolean;
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      role="status"
      className={cn(
        "mt-4 rounded-lg border px-4 py-3 text-sm",
        ok ? "border-ok/30 bg-ok/5 text-ink" : "border-bad/30 bg-bad/5 text-ink"
      )}
    >
      <p className={cn("flex items-center gap-2 font-semibold", ok ? "text-ok" : "text-bad")}>
        {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        {title ?? (ok ? "¡Correcto!" : "No es correcto")}
      </p>
      {children ? <div className="mt-1 text-ink/80">{children}</div> : null}
    </div>
  );
}

/** Texto de lectura con párrafos. */
export function Passage({ text, className }: { text: string; className?: string }) {
  const paras = text.split(/\n{2,}/);
  return (
    <div
      className={cn(
        "max-h-[45vh] overflow-y-auto rounded-lg border border-rule bg-white px-5 py-4 text-[15px] leading-relaxed text-ink",
        className
      )}
    >
      {paras.map((p, i) => (
        <p key={i} className={cn("whitespace-pre-line", i > 0 && "mt-3", i === 0 && paras.length > 1 && p.length < 80 && "font-semibold")}>
          {p}
        </p>
      ))}
    </div>
  );
}
