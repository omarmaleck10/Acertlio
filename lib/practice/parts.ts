import type { PracticeFormat, PracticeLevel } from "./types";

export const PRACTICE_LEVELS: PracticeLevel[] = ["A2", "B1", "B2", "C1", "C2"];

export const LEVEL_NAMES: Record<PracticeLevel, string> = {
  A2: "A2 Key",
  B1: "B1 Preliminary",
  B2: "B2 First",
  C1: "C1 Advanced",
  C2: "C2 Proficiency",
};

export interface PartInfo {
  key: string;
  label: string;    // nombre en el panel
  exam: string;     // a qué parte del examen prepara
}

const A2: PartInfo[] = [
  { key: "r_notices", label: "Avisos y mensajes cortos", exam: "Reading Part 1" },
  { key: "r_matching", label: "Relacionar información", exam: "Reading Part 2" },
  { key: "r_long", label: "Comprensión de textos", exam: "Reading Part 3" },
  { key: "r_vocab", label: "Vocabulario en contexto", exam: "Reading Part 4" },
  { key: "r_grammar", label: "Gramática: palabras que faltan", exam: "Reading Part 5" },
  { key: "w_email", label: "Escribir un email", exam: "Writing Part 6" },
  { key: "w_story", label: "Escribir una historia", exam: "Writing Part 7" },
];

const B1: PartInfo[] = [
  { key: "r_notices", label: "Avisos y mensajes cortos", exam: "Reading Part 1" },
  { key: "r_matching", label: "Relacionar información", exam: "Reading Part 2" },
  { key: "r_long", label: "Comprensión de textos", exam: "Reading Part 3" },
  { key: "r_gapped", label: "Coherencia del texto", exam: "Reading Part 4" },
  { key: "r_vocab", label: "Vocabulario y colocaciones", exam: "Reading Part 5" },
  { key: "r_grammar", label: "Gramática: palabras que faltan", exam: "Reading Part 6" },
  { key: "w_email", label: "Escribir un email", exam: "Writing Part 1" },
  { key: "w_part2", label: "Artículo o historia", exam: "Writing Part 2" },
];

function upper(level: "B2" | "C1" | "C2"): PartInfo[] {
  const p = level === "C1"
    ? { long: "Reading Part 5", gapped: "Reading Part 7", matching: "Reading Parts 6 y 8" }
    : level === "C2"
    ? { long: "Reading Part 5", gapped: "Reading Part 6", matching: "Reading Part 7" }
    : { long: "Reading Part 5", gapped: "Reading Part 6", matching: "Reading Part 7" };
  return [
    { key: "uoe_vocab", label: "Vocabulario y colocaciones", exam: "Use of English Part 1" },
    { key: "uoe_grammar", label: "Gramática: palabras que faltan", exam: "Use of English Part 2" },
    { key: "uoe_wordform", label: "Formación de palabras", exam: "Use of English Part 3" },
    { key: "uoe_transform", label: "Transformaciones", exam: "Use of English Part 4" },
    { key: "r_long", label: "Comprensión de textos", exam: p.long },
    { key: "r_gapped", label: "Coherencia del texto", exam: p.gapped },
    { key: "r_matching", label: "Relacionar información", exam: p.matching },
    { key: "w_essay", label: "Escribir un essay", exam: "Writing Part 1" },
    { key: "w_part2", label: "Artículo, carta, informe o review", exam: "Writing Part 2" },
  ];
}

export const PARTS: Record<PracticeLevel, PartInfo[]> = {
  A2,
  B1,
  B2: upper("B2"),
  C1: upper("C1"),
  C2: upper("C2"),
};

export function partInfo(level: PracticeLevel, key: string): PartInfo {
  return PARTS[level].find((p) => p.key === key) ?? { key, label: key, exam: "" };
}

export const FORMAT_LABELS: Record<PracticeFormat, string> = {
  choice: "Elige la respuesta",
  bank: "Banco de palabras",
  type: "Escribe la palabra",
  pairs: "Une las parejas",
  order: "Ordena la frase",
  tf: "Verdadero o falso",
  error: "Caza el error",
  sort: "Clasifica",
  sequence: "Ordena el texto",
  transform: "Reescribe la frase",
};

export const FREE_PRACTICE_LIMIT = 20;
