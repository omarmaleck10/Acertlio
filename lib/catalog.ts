// Contenido publicado por nivel (comprobado en la base de datos el 18-12-2026).
// Si se añaden mocks o ejercicios, actualizar aquí.
export type CatalogLevel = {
  code: "A2" | "B1" | "B2" | "C1" | "C2";
  exam: string;
  short: string;
  href: string;
  blurb: string;
  mocks: number;
  practice: { label: string; count: number }[];
};

export const CATALOG: CatalogLevel[] = [
  {
    code: "A2",
    exam: "A2 Key",
    short: "KET",
    href: "/preparacion-a2-key-online",
    blurb: "Primer certificado. Reading y Writing en una sola prueba, con textos cortos y tareas guiadas.",
    mocks: 4,
    practice: [
      { label: "Reading", count: 38 },
      { label: "Writing", count: 12 },
    ],
  },
  {
    code: "B1",
    exam: "B1 Preliminary",
    short: "PET",
    href: "/preparacion-b1-preliminary-online",
    blurb: "Nivel intermedio. Reading con seis partes y Writing con email y artículo o historia.",
    mocks: 4,
    practice: [
      { label: "Reading", count: 39 },
      { label: "Writing", count: 11 },
    ],
  },
  {
    code: "B2",
    exam: "B2 First",
    short: "FCE",
    href: "/preparacion-b2-first-online",
    blurb: "El más pedido en España. Reading y Use of English juntos, y dos Writings con corrección IA.",
    mocks: 4,
    practice: [
      { label: "Reading", count: 15 },
      { label: "Use of English", count: 26 },
      { label: "Writing", count: 9 },
    ],
  },
  {
    code: "C1",
    exam: "C1 Advanced",
    short: "CAE",
    href: "/preparacion-c1-advanced-online",
    blurb: "Nivel avanzado. Textos largos, key word transformations y essay obligatorio.",
    mocks: 4,
    practice: [
      { label: "Reading", count: 15 },
      { label: "Use of English", count: 26 },
      { label: "Writing", count: 9 },
    ],
  },
  {
    code: "C2",
    exam: "C2 Proficiency",
    short: "CPE",
    href: "/preparacion-c2-proficiency-online",
    blurb: "Nivel de dominio. Use of English exigente y un essay que resume y valora dos textos.",
    mocks: 2,
    practice: [
      { label: "Reading", count: 15 },
      { label: "Use of English", count: 26 },
      { label: "Writing", count: 9 },
    ],
  },
];
