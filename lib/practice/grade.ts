/**
 * Corrección de respuestas escritas: tolerante con mayúsculas, espacios,
 * apóstrofos tipográficos, puntuación final y contracciones (don't = do not).
 */
export function normalizeAnswer(raw: string): string {
  let s = raw
    .toLowerCase()
    .replace(/[\u2018\u2019\u00b4`]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.,!?;:]+$/g, "")
    .trim();
  s = s
    .replace(/\bwon't\b/g, "will not")
    .replace(/\bshan't\b/g, "shall not")
    .replace(/\bcan't\b/g, "can not")
    .replace(/\bcannot\b/g, "can not")
    .replace(/n't\b/g, " not")
    .replace(/'ll\b/g, " will")
    .replace(/'re\b/g, " are")
    .replace(/'ve\b/g, " have")
    .replace(/\bi'm\b/g, "i am");
  return s.replace(/\s+/g, " ").trim();
}

export function isAccepted(given: string, accepted: string[]): boolean {
  const g = normalizeAnswer(given);
  if (!g) return false;
  return accepted.some((a) => normalizeAnswer(a) === g);
}

/** Barajado estable para una semilla (para que no cambie en cada render). */
export function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = arr.slice();
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Baraja garantizando (si se puede) que el orden no coincide con el original. */
export function shuffleNotIdentity<T>(arr: T[], seed: number): T[] {
  if (arr.length < 2) return arr.slice();
  for (let k = 0; k < 8; k++) {
    const r = seededShuffle(arr, seed + k * 7919);
    if (r.some((v, i) => v !== arr[i])) return r;
  }
  return arr.slice().reverse();
}
