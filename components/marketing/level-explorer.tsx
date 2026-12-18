"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { ContourRings } from "@/components/marketing/relief";

// Bloque 46:54: relieve con un gráfico flotante a la izquierda y pestañas por
// nivel a la derecha. El gráfico muestra los ejercicios de Práctica publicados
// por parte del examen en el nivel elegido.

export function LevelExplorer() {
  const [idx, setIdx] = useState(2);
  const lvl = CATALOG[idx];
  const max = Math.max(...CATALOG.flatMap((l) => l.practice.map((p) => p.count)));
  const total = lvl.practice.reduce((a, p) => a + p.count, 0);

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[46fr_54fr] lg:gap-16">
      {/* Relieve + gráfico flotante */}
      <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-paper lg:aspect-[4/4.2]">
        <ContourRings seed={23} rings={16} accent={9} cx={50} cy={50} spread={74} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/90 p-5 shadow-[0_20px_50px_-24px_rgba(7,31,68,0.35)] backdrop-blur sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[300px]">
          <div className="flex items-baseline justify-between">
            <p className="text-xs text-muted">Ejercicios de práctica · {lvl.code}</p>
            <p className="font-display text-sm font-semibold text-ink tabular-nums">{total}</p>
          </div>
          <div className="mt-4 space-y-3">
            {lvl.practice.map((p) => (
              <div key={p.label}>
                <div className="mb-1 flex justify-between text-[11px] text-muted">
                  <span>{p.label}</span>
                  <span className="tabular-nums text-ink">{p.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-paper">
                  <div
                    className="h-full rounded-full bg-navy transition-[width] duration-500 ease-out"
                    style={{ width: `${(p.count / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-rule pt-3 text-[11px] text-muted">
            <span>Simulacros completos</span>
            <span className="flex gap-1">
              {Array.from({ length: 4 }, (_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${i < lvl.mocks ? "bg-mint" : "border border-rule"}`}
                />
              ))}
            </span>
          </div>
        </div>
      </div>

      {/* Texto + pestañas */}
      <div className="min-w-0">
        <p className="text-sm text-muted">
          <span className="font-display font-semibold text-ink">02</span>
          <span className="mx-2 text-rule">/</span>
          Contenido por nivel
        </p>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
          Cinco niveles. Cada uno con su examen.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Cada nivel tiene sus propios simulacros y ejercicios, con las partes y
          los tipos de pregunta de ese examen.
        </p>

        <div
          role="tablist"
          aria-label="Nivel"
          className="mt-8 inline-flex rounded-full border border-rule bg-white p-1"
        >
          {CATALOG.map((l, i) => (
            <button
              key={l.code}
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors sm:px-5 ${
                i === idx ? "bg-navy text-white" : "text-muted hover:text-ink"
              }`}
            >
              {l.code}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-8 border-t border-rule pt-6">
          <p className="font-display text-xl font-semibold text-ink">
            {lvl.exam} <span className="font-normal text-muted">({lvl.short})</span>
          </p>
          <p className="mt-2 max-w-lg leading-relaxed text-muted">{lvl.blurb}</p>
          <dl className="mt-6 grid max-w-md grid-cols-2 gap-6">
            <div>
              <dt className="text-xs text-muted">Simulacros completos</dt>
              <dd className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">{lvl.mocks}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Ejercicios de práctica</dt>
              <dd className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">{total}</dd>
            </div>
          </dl>
          <Link
            href={lvl.href}
            className="mt-7 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-navy hover:gap-2.5 transition-all"
          >
            Ver la preparación de {lvl.exam}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
