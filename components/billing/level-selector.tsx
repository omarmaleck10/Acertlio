"use client";

import { useState, useTransition } from "react";
import { changeLevelAction } from "@/app/alumno/facturacion/actions";

const LEVELS = [
  { value: "A2", label: "A2 Key" },
  { value: "B1", label: "B1 Preliminary" },
  { value: "B2", label: "B2 First" },
  { value: "C1", label: "C1 Advanced" },
  { value: "C2", label: "C2 Proficiency" },
];

export function LevelSelector({ current }: { current: string | null }) {
  const [level, setLevel] = useState(current ?? "");
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const changed = level && level !== current;

  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
      <select
        value={level}
        onChange={(e) => {
          setLevel(e.target.value);
          setSaved(null);
          setError(null);
        }}
        className="h-11 rounded border border-rule bg-white px-3 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
        aria-label="Nivel que preparas"
      >
        {!current && <option value="">— Elige tu nivel —</option>}
        {LEVELS.map((l) => (
          <option key={l.value} value={l.value}>
            {l.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={!changed || pending}
        onClick={() =>
          start(async () => {
            const r = await changeLevelAction(level);
            if (r.ok) setSaved(level);
            else setError(r.error ?? "No se ha podido guardar.");
          })
        }
        className="h-11 rounded-full bg-mint px-6 font-display text-sm font-semibold text-navy transition hover:bg-mint-600 disabled:opacity-40"
      >
        {pending ? "Guardando…" : "Cambiar nivel"}
      </button>
      {saved && <p className="text-sm text-ok">Listo: ahora preparas {saved}.</p>}
      {error && <p className="text-sm text-bad">{error}</p>}
    </div>
  );
}
