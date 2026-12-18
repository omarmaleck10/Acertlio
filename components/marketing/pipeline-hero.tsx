"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { ContourRings } from "@/components/marketing/relief";

// Flujo animado de la portada: así se corrige un simulacro en Acertlio.
// Reading y Use of English se corrigen al instante; el Writing pasa por la IA
// con los 4 criterios; todo acaba en el informe. Sin cifras inventadas.

type NodeId = "reading" | "uoe" | "writing" | "auto" | "ia" | "report";
type State = "idle" | "run" | "done";

const NODES: {
  id: NodeId;
  title: string;
  sub: string;
  x: number; // % izquierda
  y: number; // % centro vertical
}[] = [
  { id: "reading", title: "Reading", sub: "Respuestas", x: 3, y: 17 },
  { id: "uoe", title: "Use of English", sub: "Respuestas", x: 3, y: 45 },
  { id: "writing", title: "Writing", sub: "2 textos", x: 3, y: 77 },
  { id: "auto", title: "Corrección", sub: "Al instante", x: 36.5, y: 31 },
  { id: "ia", title: "Corrección IA", sub: "4 criterios", x: 36.5, y: 77 },
  { id: "report", title: "Informe", sub: "Nota y feedback", x: 70, y: 52 },
];

const W = 27; // ancho de nodo en %

const EDGES: { from: NodeId; to: NodeId }[] = [
  { from: "reading", to: "auto" },
  { from: "uoe", to: "auto" },
  { from: "writing", to: "ia" },
  { from: "auto", to: "report" },
  { from: "ia", to: "report" },
];

// Estado de cada nodo en cada paso de la animación
const TIMELINE: Partial<Record<NodeId, State>>[] = [
  { reading: "run" },
  { reading: "done", uoe: "run" },
  { reading: "done", uoe: "done", writing: "run" },
  { reading: "done", uoe: "done", writing: "done", auto: "run", ia: "run" },
  { reading: "done", uoe: "done", writing: "done", auto: "done", ia: "run" },
  { reading: "done", uoe: "done", writing: "done", auto: "done", ia: "done", report: "run" },
  { reading: "done", uoe: "done", writing: "done", auto: "done", ia: "done", report: "done" },
  { reading: "done", uoe: "done", writing: "done", auto: "done", ia: "done", report: "done" },
  { reading: "done", uoe: "done", writing: "done", auto: "done", ia: "done", report: "done" },
];

const LOG = [
  "Reading · respuestas recibidas",
  "Use of English · respuestas recibidas",
  "Writing · 2 textos recibidos",
  "Reading y Use of English · corregidos",
  "Writing · Content, Communicative Achievement, Organisation, Language",
  "Informe · nota por parte y feedback en español",
];

const FINAL = TIMELINE.length - 1;

function useStep() {
  const [step, setStep] = useState(FINAL);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    const t = setInterval(() => setStep((s) => (s + 1) % TIMELINE.length), 1150);
    return () => clearInterval(t);
  }, []);
  return step;
}

function stateOf(step: number, id: NodeId): State {
  return TIMELINE[step][id] ?? "idle";
}

function edgeState(step: number, from: NodeId, to: NodeId): State {
  const a = stateOf(step, from);
  const b = stateOf(step, to);
  if (a === "done" && b === "done") return "done";
  if (a === "done" && b === "run") return "run";
  return "idle";
}

function StatusDot({ state }: { state: State }) {
  if (state === "done")
    return (
      <span className="grid h-5 w-5 place-items-center rounded-full bg-mint-soft text-mint-ink">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    );
  if (state === "run")
    return (
      <span className="relative h-5 w-5">
        <span className="absolute inset-0 rounded-full border-2 border-rule" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-mint" />
      </span>
    );
  return <span className="h-5 w-5 rounded-full border-2 border-dashed border-rule" />;
}

function NodeCard({ title, sub, state }: { title: string; sub: string; state: State }) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-xl border bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(7,31,68,0.06),0_8px_24px_-12px_rgba(7,31,68,0.18)] transition-colors duration-300 ${
        state === "run" ? "border-navy" : "border-rule"
      }`}
    >
      <StatusDot state={state} />
      <div className="min-w-0">
        <p className={`truncate text-[13px] font-semibold leading-tight ${state === "idle" ? "text-muted" : "text-ink"}`}>
          {title}
        </p>
        <p className="truncate text-[11px] leading-tight text-muted">{sub}</p>
      </div>
    </div>
  );
}

export function PipelineHero() {
  const step = useStep();
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const reportDone = stateOf(step, "report") === "done";
  const logCount = Math.min(LOG.length, step + 1);

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-paper">
      <ContourRings
        seed={11}
        rings={15}
        accent={6}
        cx={78}
        cy={22}
        spread={92}
        className="absolute inset-0 h-full w-full"
      />

      <div className="relative p-4 sm:p-6">
        {/* Cabecera del panel */}
        <div className="flex items-center justify-between rounded-xl bg-white/85 px-4 py-2.5 backdrop-blur">
          <p className="text-xs font-medium text-ink">B2 First · Simulacro completo</p>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${reportDone ? "bg-mint" : "bg-navy animate-pulse"}`} />
            {reportDone ? "Corregido" : "Corrigiendo"}
          </span>
        </div>

        {/* Grafo (tablet y escritorio) */}
        <div className="relative mt-4 hidden aspect-[16/11] sm:block">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {EDGES.map(({ from, to }) => {
              const a = byId[from];
              const b = byId[to];
              const x1 = a.x + W;
              const x2 = b.x;
              const mx = (x1 + x2) / 2;
              const st = edgeState(step, from, to);
              return (
                <path
                  key={`${from}-${to}`}
                  d={`M${x1},${a.y} C${mx},${a.y} ${mx},${b.y} ${x2},${b.y}`}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={st === "run" ? 2.25 : 1.5}
                  stroke={st === "run" ? "#1EC77A" : st === "done" ? "rgba(7,31,68,0.35)" : "rgba(7,31,68,0.18)"}
                  strokeDasharray={st === "done" ? undefined : "5 5"}
                  className={st === "run" ? "pipeline-flow" : undefined}
                />
              );
            })}
          </svg>
          {NODES.map((n) => (
            <div
              key={n.id}
              className="absolute -translate-y-1/2"
              style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${W}%` }}
            >
              <NodeCard title={n.title} sub={n.sub} state={stateOf(step, n.id)} />
            </div>
          ))}
        </div>

        {/* Lista (móvil) */}
        <ol className="mt-4 space-y-2 sm:hidden">
          {NODES.map((n) => (
            <li key={n.id}>
              <NodeCard title={n.title} sub={n.sub} state={stateOf(step, n.id)} />
            </li>
          ))}
        </ol>

        {/* Registro */}
        <div className="mt-4 rounded-xl bg-white/85 px-4 py-3 backdrop-blur" aria-live="off">
          <ul className="space-y-1">
            {LOG.slice(Math.max(0, logCount - 3), logCount).map((line) => (
              <li key={line} className="flex items-start gap-2 text-[11px] leading-snug text-muted">
                <span className="mt-[5px] h-1 w-1 flex-shrink-0 rounded-full bg-navy/40" />
                <span className="truncate">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
