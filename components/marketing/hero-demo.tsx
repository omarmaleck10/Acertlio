"use client";

import { useEffect, useState } from "react";
import { Bookmark, Check, ChevronLeft, ChevronRight, Clock, Flag, Sparkles } from "lucide-react";
import { Logo } from "@/components/shared/logo";

// Animación de la portada: un simulacro B2 First de principio a fin.
// 1) El examen por ordenador  2) El Writing  3) La corrección, con checklist
// 4) El informe final. Las notas son un ejemplo coherente con el corrector
// real (38/52 y 29/40 ≈ 73 % → 170 en la escala de B2, Grade C).

const SCENES = [
  { key: "exam", label: "Examen", ms: 5600 },
  { key: "writing", label: "Writing", ms: 5200 },
  { key: "check", label: "Corrección", ms: 5600 },
  { key: "report", label: "Informe", ms: 6400 },
] as const;

const TICK = 80;

function useTimeline() {
  const [state, setState] = useState<{ scene: number; t: number }>({ scene: 3, t: SCENES[3].ms });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState({ scene: 0, t: 0 });
    const id = setInterval(() => {
      setState(({ scene, t }) => {
        const next = t + TICK;
        return next >= SCENES[scene].ms ? { scene: (scene + 1) % SCENES.length, t: 0 } : { scene, t: next };
      });
    }, TICK);
    return () => clearInterval(id);
  }, []);

  const jump = (i: number) => setState((s) => (s.scene === i ? s : { scene: i, t: 0 }));
  return { scene: state.scene, t: state.t, jump };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, start: number, dur: number) => clamp((t - start) / dur);

/* ───────────────────────── 1 · Examen ───────────────────────── */

const GAPS = [
  { n: 1, options: ["goes", "dates", "comes", "returns"], pick: 1, at: 1500 },
  { n: 2, options: ["experiment", "attempt", "try", "test"], pick: 0, at: 3300 },
];

function ExamScene({ t }: { t: number }) {
  const answered = GAPS.filter((g) => t >= g.at).length;
  const current = Math.min(answered, GAPS.length - 1);
  const gap = GAPS[current];
  const flagged = t >= 4300;
  const cursorRow = t < GAPS[0].at ? (t < 700 ? 3 : 1) : t < 2300 ? 1 : t < GAPS[1].at ? 0 : 0;
  const pressing = Math.abs(t - GAPS[0].at) < 250 || Math.abs(t - GAPS[1].at) < 250;
  const secs = 74 * 60 + 12 - Math.floor(t / 400);
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  const word = (g: (typeof GAPS)[number]) => {
    const done = t >= g.at;
    const active = !done && g.n === gap.n;
    return (
      <span
        className={`mx-0.5 inline-flex min-w-[78px] items-center justify-center rounded-md border px-1.5 py-0.5 align-middle text-[11px] font-semibold transition-all duration-300 ${
          done
            ? "border-navy bg-navy text-white"
            : active
              ? "border-2 border-dashed border-navy bg-navy-50 text-navy"
              : "border-dashed border-rule text-muted"
        }`}
      >
        {done ? g.options[g.pick] : g.n}
      </span>
    );
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-10 items-center justify-between border-b border-rule bg-white px-4">
        <div className="flex items-center gap-3">
          <Logo className="h-4 w-auto" />
          <span className="hidden text-[11px] text-muted sm:inline">B2 First · Reading and Use of English</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-navy/15 bg-navy-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-navy">
          <Clock className="h-3 w-3" /> {mm}:{ss}
        </span>
      </div>
      <div className="border-b border-rule bg-paper px-4 py-2">
        <p className="text-[11px] font-semibold text-ink">Part 1 · Questions 1–8</p>
        <p className="text-[10px] text-muted">For each question, choose the correct answer.</p>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 bg-[#FAFBFD] p-3 sm:grid-cols-[1.35fr_1fr] sm:p-4">
        <div className="rounded-xl border border-rule bg-white p-3.5">
          <p className="font-display text-[13px] font-semibold text-ink">The bicycle</p>
          <p className="mt-2 text-[12px] leading-[2] text-ink">
            The history of the bicycle {word(GAPS[0])} back to the early nineteenth century, when inventors
            began to {word(GAPS[1])} with two-wheeled machines. The first models had no pedals at all
            <span className="hidden sm:inline">, and riders pushed themselves along with their feet</span>.
            It was not until the 1860s that pedals were{" "}
            <span
              className={`mx-0.5 inline-flex min-w-[78px] items-center justify-center rounded-md border px-1.5 py-0.5 align-middle text-[11px] font-semibold transition-all duration-300 ${
                flagged ? "border-warn bg-warn/20 text-navy" : "border-dashed border-rule text-muted"
              }`}
            >
              3
            </span>{" "}
            to the front wheel.
          </p>
        </div>

        <div className="relative">
          <p className="mb-2 text-[11px] font-semibold text-ink">Question {gap.n}</p>
          <div className="space-y-1.5">
            {gap.options.map((o, i) => {
              const chosen = t >= gap.at && i === gap.pick;
              return (
                <div
                  key={o}
                  className={`flex h-[34px] items-center gap-2 rounded-lg border px-2.5 text-[12px] transition-colors duration-200 ${
                    chosen ? "border-navy bg-navy-50 text-ink" : "border-rule bg-white text-body"
                  }`}
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-semibold ${
                      chosen ? "bg-navy text-white" : "bg-paper text-muted"
                    }`}
                  >
                    {"ABCD"[i]}
                  </span>
                  {o}
                </div>
              );
            })}
          </div>
          {/* cursor */}
          <svg
            viewBox="0 0 24 24"
            className="absolute left-[62%] h-5 w-5 drop-shadow transition-all duration-500 ease-out"
            style={{
              top: `${24 + cursorRow * 40 + 10}px`,
              transform: pressing ? "scale(0.85)" : "scale(1)",
            }}
            aria-hidden="true"
          >
            <path d="M4 2l15 8.5-6.4 1.6L9.7 18z" fill="#071F44" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* navegador de preguntas */}
      <div className="flex items-center gap-2 border-t border-rule bg-white px-3 py-2">
        <span className="text-[10px] font-semibold text-ink">Part 1</span>
        <div className="flex flex-1 gap-1">
          {Array.from({ length: 8 }, (_, i) => {
            const n = i + 1;
            const done = n <= answered;
            const isFlag = flagged && n === 3;
            const isCur = n === answered + 1 && !isFlag;
            return (
              <span
                key={n}
                className={`relative grid h-6 flex-1 place-items-center rounded text-[10px] font-semibold tabular-nums transition-colors duration-300 ${
                  done ? "bg-navy text-white" : isFlag ? "bg-warn text-navy" : isCur ? "border border-navy text-navy" : "bg-paper text-muted"
                }`}
              >
                {isFlag ? <Flag className="h-3 w-3" /> : n}
              </span>
            );
          })}
        </div>
        <span className="hidden gap-1 sm:flex">
          <span className="grid h-6 w-6 place-items-center rounded bg-paper"><ChevronLeft className="h-3.5 w-3.5 text-muted" /></span>
          <span className="grid h-6 w-6 place-items-center rounded bg-navy"><ChevronRight className="h-3.5 w-3.5 text-white" /></span>
        </span>
      </div>
      <div className={`pointer-events-none absolute right-4 top-[92px] flex items-center gap-1.5 rounded-full bg-warn px-2.5 py-1 text-[10px] font-semibold text-navy shadow transition-all duration-300 ${flagged ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}>
        <Bookmark className="h-3 w-3" /> Pregunta 3 marcada para revisar
      </div>
    </div>
  );
}

/* ───────────────────────── 2 · Writing ───────────────────────── */

const ESSAY = `Many people believe that cars should be banned from city centres. In my opinion, this would be a positive change, although it is not without problems.

Firstly, pollution would fall considerably. Fewer cars means cleaner air, which would benefit everyone, especially children and older people who walk around the centre every day.

Secondly, the cost of the change could be high. Cities would need to invest in buses, trams and cycle lanes, and some shops worry that customers would stop coming.

However, I think the biggest advantage is that streets would become more pleasant places to live in. Without traffic, people could meet, sit outside and enjoy their neighbourhood.

To sum up, banning cars has some disadvantages, but the benefits for our health and quality of life are much greater. Therefore, I believe it is a step that every city should take.`;

const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const TOTAL_WORDS = words(ESSAY);

function WritingScene({ t }: { t: number }) {
  const p = prog(t, 300, 3900);
  const typed = ESSAY.slice(0, Math.floor(ESSAY.length * p));
  const wc = words(typed);
  const ok = wc >= 140 && wc <= 190;
  const sent = t > 4500;

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-10 items-center justify-between border-b border-rule bg-white px-4">
        <div className="flex items-center gap-3">
          <Logo className="h-4 w-auto" />
          <span className="hidden text-[11px] text-muted sm:inline">B2 First · Writing</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-navy/15 bg-navy-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-navy">
          <Clock className="h-3 w-3" /> 61:{String(40 - Math.floor(t / 200)).padStart(2, "0")}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-1 gap-3 bg-[#FAFBFD] p-3 sm:grid-cols-[1fr_1.4fr] sm:p-4">
        <div className="hidden rounded-xl border border-rule bg-white p-3.5 sm:block">
          <p className="text-[11px] font-semibold text-ink">Part 1 · Essay</p>
          <p className="mt-2 text-[11px] leading-relaxed text-body">
            In your English class you have been talking about transport. Write an essay using all the notes.
          </p>
          <p className="mt-3 rounded-lg bg-paper p-2.5 text-[11px] font-semibold leading-snug text-ink">
            Should cities ban cars from their centres?
          </p>
          <ol className="mt-2 space-y-0.5 text-[11px] text-body">
            <li>1. pollution</li>
            <li>2. cost</li>
            <li>3. ……… (your own idea)</li>
          </ol>
          <p className="mt-2 text-[10px] text-muted">Write 140–190 words.</p>
        </div>
        <div className="flex min-h-0 flex-col rounded-xl border border-navy/30 bg-white">
          <div className="relative min-h-[180px] flex-1 overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 max-h-full whitespace-pre-wrap p-3.5 text-[12px] leading-relaxed text-ink">
              {typed}
              {!sent && <span className="ml-px inline-block h-3.5 w-[2px] animate-pulse bg-navy align-middle" />}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white to-transparent" />
          </div>
          <div className="flex items-center justify-between border-t border-rule px-3 py-2">
            <span className={`text-[11px] font-semibold tabular-nums ${ok ? "text-ok" : "text-muted"}`}>
              Words: {wc}
              {ok && <span className="ml-1.5 font-normal">· dentro de 140–190</span>}
            </span>
            <span
              className={`rounded-full px-3 py-1 font-display text-[11px] font-semibold transition-all duration-300 ${
                sent ? "bg-mint text-navy" : p >= 1 ? "scale-105 bg-navy text-white" : "bg-paper text-muted"
              }`}
            >
              {sent ? "✓ Enviado" : "Enviar Writing"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── 3 · Corrección ─────────────────────── */

const PARTS = [
  { p: "Part 1", s: "6/8" },
  { p: "Part 2", s: "7/8" },
  { p: "Part 3", s: "5/8" },
  { p: "Part 4", s: "4/6" },
  { p: "Part 5", s: "5/6" },
  { p: "Part 6", s: "4/6" },
  { p: "Part 7", s: "7/10" },
];

const WRITINGS = [
  { name: "Writing Part 1 · Essay", score: 15, crit: [4, 4, 4, 3] },
  { name: "Writing Part 2 · Article", score: 14, crit: [4, 3, 4, 3] },
];

function Mark({ state }: { state: "wait" | "run" | "done" }) {
  if (state === "done")
    return (
      <span className="grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-mint text-navy">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    );
  if (state === "run")
    return (
      <span className="relative h-5 w-5 flex-shrink-0">
        <span className="absolute inset-0 rounded-full border-2 border-rule" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-navy" />
      </span>
    );
  return <span className="h-5 w-5 flex-shrink-0 rounded-full border-2 border-dashed border-rule" />;
}

function CheckScene({ t }: { t: number }) {
  const partDone = (i: number) => t > 350 + i * 260;
  const wStart = (i: number) => 2300 + i * 1300;
  const wState = (i: number): "wait" | "run" | "done" =>
    t < wStart(i) ? "wait" : t < wStart(i) + 1100 ? "run" : "done";
  const total = PARTS.length + WRITINGS.length;
  const doneCount = PARTS.filter((_, i) => partDone(i)).length + WRITINGS.filter((_, i) => wState(i) === "done").length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <div>
          <p className="font-display text-[13px] font-semibold text-ink">Corrigiendo tu simulacro</p>
          <p className="text-[10px] text-muted">B2 First · Mock 02</p>
        </div>
        <span className="font-display text-[13px] font-semibold tabular-nums text-ink">{pct}%</span>
      </div>
      <div className="h-1 bg-paper">
        <div className="h-full bg-mint transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>

      <div className="flex-1 space-y-3 overflow-hidden p-3 sm:p-4">
        <div>
          <p className="mb-2 flex items-center justify-between text-[11px] font-semibold text-ink">
            Reading and Use of English
            <span className="font-normal text-muted">corrección automática</span>
          </p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {PARTS.map((x, i) => {
              const d = partDone(i);
              return (
                <div
                  key={x.p}
                  className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 transition-all duration-300 ${
                    d ? "border-mint/50 bg-mint-soft" : "border-rule bg-white"
                  }`}
                >
                  <Mark state={d ? "done" : "wait"} />
                  <span className="text-[11px] text-ink">{x.p}</span>
                  <span className={`ml-auto text-[11px] font-semibold tabular-nums ${d ? "text-ink" : "text-transparent"}`}>{x.s}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
            <Sparkles className="h-3.5 w-3.5 text-navy" /> Writing · corrección IA con los 4 criterios
          </p>
          {WRITINGS.map((w, i) => {
            const st = wState(i);
            const fill = st === "done" ? 1 : st === "run" ? prog(t, wStart(i), 1100) : 0;
            return (
              <div key={w.name} className={`rounded-lg border p-2.5 transition-colors duration-300 ${st === "done" ? "border-mint/50 bg-mint-soft" : "border-rule"}`}>
                <div className="flex items-center gap-2">
                  <Mark state={st} />
                  <span className="text-[11px] text-ink">{w.name}</span>
                  <span className={`ml-auto font-display text-[13px] font-semibold tabular-nums ${st === "done" ? "text-ink" : "text-transparent"}`}>
                    {w.score}/20
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {["Content", "Comm.", "Organis.", "Language"].map((c, j) => (
                    <div key={c}>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white">
                        <div className="h-full rounded-full bg-navy transition-[width] duration-200" style={{ width: `${w.crit[j] * 20 * fill}%` }} />
                      </div>
                      <p className="mt-0.5 text-[9px] text-muted">{c}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────── 4 · Informe ──────────────────────── */

function ReportScene({ t }: { t: number }) {
  const p = prog(t, 200, 1600);
  const ease = 1 - Math.pow(1 - p, 3);
  const score = Math.round(140 + 30 * ease);
  const marker = ((score - 140) / 50) * 100;
  const tips = t > 2000;

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <div>
          <p className="font-display text-[13px] font-semibold text-ink">Informe del simulacro</p>
          <p className="text-[10px] text-muted">B2 First · Mock 02</p>
        </div>
        <span className="rounded-full bg-paper px-2 py-0.5 text-[10px] text-muted">Ejemplo</span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 p-3 sm:grid-cols-[1fr_1.15fr] sm:p-4">
        <div className="relative overflow-hidden rounded-xl bg-navy p-4 text-white">
          <p className="text-[11px] text-white/60">Cambridge English Scale</p>
          <p className="mt-1 font-display text-5xl font-semibold tracking-[-0.03em] tabular-nums">{score}</p>
          <span
            className={`mt-2 inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-0.5 font-display text-[11px] font-semibold text-navy transition-all duration-500 ${
              p >= 1 ? "opacity-100" : "opacity-0"
            }`}
          >
            <Check className="h-3 w-3" strokeWidth={3} /> Grade C · nivel B2
          </span>
          <div className="mt-5">
            <div className="relative h-2 rounded-full bg-white/15">
              <div className="absolute inset-y-0 left-0 rounded-full bg-mint" style={{ width: `${marker}%` }} />
              <div className="absolute -top-1 h-4 w-px bg-white/70" style={{ left: "40%" }} />
            </div>
            <div className="relative mt-1.5 h-3 text-[9px] text-white/60 tabular-nums">
              <span className="absolute left-0">140</span>
              <span className="absolute -translate-x-1/2" style={{ left: "40%" }}>160 · aprobado</span>
              <span className="absolute right-0">190</span>
            </div>
          </div>
          <div className="mt-6 border-t border-white/10 pt-3">
            <p className="text-[10px] text-white/60">Tus simulacros B2 First</p>
            <div className="mt-2 flex items-end gap-3">
              {[
                { m: "Mock 01", v: 162 },
                { m: "Mock 02", v: score },
              ].map((x, i) => (
                <div key={x.m} className="flex flex-1 flex-col gap-1">
                  <div className="h-12 overflow-hidden rounded-md bg-white/10">
                    <div
                      className={`h-full origin-bottom rounded-md ${i === 1 ? "bg-mint" : "bg-white/35"}`}
                      style={{ transform: `scaleY(${(x.v - 130) / 60})` }}
                    />
                  </div>
                  <span className="flex justify-between text-[9px] text-white/60 tabular-nums">
                    {x.m} <span className="text-white">{x.v}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {[
            { l: "Reading and Use of English", v: 38, of: 52 },
            { l: "Writing", v: 29, of: 40 },
          ].map((r, i) => {
            const f = prog(t, 400 + i * 300, 1200);
            return (
              <div key={r.l} className="rounded-xl border border-rule p-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-ink">{r.l}</span>
                  <span className="font-display text-[13px] font-semibold tabular-nums text-ink">
                    {Math.round(r.v * f)}/{r.of}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper">
                  <div className="h-full rounded-full bg-navy" style={{ width: `${(r.v / r.of) * 100 * f}%` }} />
                </div>
              </div>
            );
          })}
          <div className={`rounded-xl bg-mint-soft p-3 transition-all duration-500 ${tips ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>
            <p className="text-[11px] font-semibold text-ink">Qué repasar</p>
            <ul className="mt-1 space-y-0.5 text-[11px] leading-snug text-body">
              <li>· Part 4: transformaciones con pasiva</li>
              <li>· Writing: más conectores de contraste</li>
            </ul>
          </div>
          <div className={`mt-auto flex items-center justify-between rounded-xl border border-rule px-3 py-2.5 transition-all duration-500 ${t > 2800 ? "opacity-100" : "opacity-0"}`}>
            <span className="text-[11px] text-ink">Siguiente paso: Práctica · Part 4</span>
            <span className="rounded-full bg-mint px-3 py-1 font-display text-[11px] font-semibold text-navy">Practicar</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Marco ───────────────────────── */

export function HeroDemo() {
  const { scene, t, jump } = useTimeline();
  const S = SCENES[scene];

  return (
    <div>
      {/* pasos */}
      <div className="mb-3 grid grid-cols-4 gap-1.5" role="tablist" aria-label="Pasos del simulacro">
        {SCENES.map((s, i) => {
          const fill = i < scene ? 1 : i === scene ? t / s.ms : 0;
          return (
            <button
              key={s.key}
              role="tab"
              aria-selected={i === scene}
              onClick={() => jump(i)}
              className="group text-left"
            >
              <div className="h-1 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full bg-mint" style={{ width: `${fill * 100}%` }} />
              </div>
              <p className={`mt-2 text-[12px] font-medium transition-colors ${i === scene ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                <span className="font-display font-semibold">{i + 1}</span> {s.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* ventana */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-30px_rgba(0,8,20,0.7)] ring-1 ring-white/10">
        <div className="flex h-8 items-center gap-1.5 border-b border-rule bg-paper px-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3EAF2]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3EAF2]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E3EAF2]" />
          <span className="mx-auto rounded-md bg-white px-3 py-0.5 text-[10px] text-muted">acertlio.com/alumno/examen</span>
        </div>
        <div key={S.key} className="hero-scene relative h-[540px] sm:h-[420px]">
          {S.key === "exam" && <ExamScene t={t} />}
          {S.key === "writing" && <WritingScene t={t} />}
          {S.key === "check" && <CheckScene t={t} />}
          {S.key === "report" && <ReportScene t={t} />}
        </div>
      </div>
    </div>
  );
}
