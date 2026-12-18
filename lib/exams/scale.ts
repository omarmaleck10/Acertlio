import type { CambridgeLevel } from "@/lib/supabase/types";

/**
 * Calificación oficial de Cambridge a partir de la nota en la Cambridge
 * English Scale (tablas de cambridgeenglish.org, "Results"):
 *
 *            Grade A    Grade B    Grade C    por debajo
 *  A2 Key    140–150    133–139    120–132    Nivel A1
 *  B1 Prel.  160–170    153–159    140–152    Nivel A2
 *  B2 First  180–190    173–179    160–172    Nivel B1
 *  C1 Adv.   200–210    193–199    180–192    Nivel B2
 *  C2 Prof.  220–230    213–219    200–212    Nivel C1
 */
const BANDS: Record<CambridgeLevel, { a: number; b: number; c: number; below: string }> = {
  A2: { a: 140, b: 133, c: 120, below: "A1" },
  B1: { a: 160, b: 153, c: 140, below: "A2" },
  B2: { a: 180, b: 173, c: 160, below: "B1" },
  C1: { a: 200, b: 193, c: 180, below: "B2" },
  C2: { a: 220, b: 213, c: 200, below: "C1" },
};

export function officialGrade(level: CambridgeLevel, scaleScore: number): string {
  const band = BANDS[level];
  if (scaleScore >= band.a) return "Grade A";
  if (scaleScore >= band.b) return "Grade B";
  if (scaleScore >= band.c) return "Grade C";
  return `Nivel ${band.below}`;
}
