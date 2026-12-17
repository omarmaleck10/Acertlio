/**
 * Tipos de la modalidad "Práctica": ejercicios interactivos por nivel.
 * El contenido de cada ejercicio vive en practice_exercises.content (jsonb)
 * y su forma depende del formato.
 */

export type PracticeLevel = "A2" | "B1" | "B2" | "C1" | "C2";

export type PracticeFormat =
  | "choice"     // elegir la opción correcta (una pregunta cada vez)
  | "bank"       // completar un texto con un banco de palabras
  | "type"       // escribir la palabra que falta
  | "pairs"      // unir parejas
  | "order"      // ordenar palabras para formar la frase
  | "tf"         // verdadero o falso sobre un texto
  | "error"      // encontrar la palabra incorrecta
  | "sort"       // clasificar en grupos
  | "sequence"   // ordenar frases o párrafos
  | "transform"; // reescribir con una palabra clave

export interface ChoiceContent {
  passage?: string;
  items: { q: string; options: string[]; answer: number; why?: string }[];
}

/** Texto con huecos [[0]], [[1]]...; answers[n] es la palabra del hueco n. */
export interface BankContent {
  text: string;
  answers: string[];
  extras: string[];
}

/** Texto con huecos [[0]]...; answers[n] son las respuestas aceptadas. hints[n]: palabra base opcional. */
export interface TypeContent {
  text: string;
  answers: string[][];
  hints?: (string | null)[];
}

export interface PairsContent {
  left: string[];
  right: string[]; // right[i] es la pareja de left[i]
  left_label?: string;
  right_label?: string;
}

export interface OrderContent {
  items: { words: string[]; alt?: string[]; hint?: string }[];
}

export interface TfContent {
  passage: string;
  items: { s: string; answer: boolean; why?: string }[];
}

export interface ErrorContent {
  items: { tokens: string[]; wrong: number; fix: string; why?: string }[];
}

export interface SortContent {
  categories: string[];
  items: { text: string; cat: number }[];
}

export interface SequenceContent {
  intro?: string;
  parts: string[]; // en el orden correcto
}

export interface TransformContent {
  items: { original: string; key: string; lead_in: string; lead_out: string; answers: string[] }[];
}

export type PracticeContent =
  | ChoiceContent
  | BankContent
  | TypeContent
  | PairsContent
  | OrderContent
  | TfContent
  | ErrorContent
  | SortContent
  | SequenceContent
  | TransformContent;

export interface PracticeExercise {
  id: string;
  slug: string;
  level: PracticeLevel;
  part_key: string;
  position: number;
  format: PracticeFormat;
  title: string;
  focus: string | null;
  instructions: string;
  content: PracticeContent;
}

/** Lo que cada formato devuelve al terminar. */
export type FinishHandler = (score: number, total: number) => void;
