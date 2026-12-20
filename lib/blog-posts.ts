/**
 * Metadatos de posts del blog.
 *
 * Cada post se implementa como su propio page.tsx en:
 * app/blog/{slug}/page.tsx
 *
 * Este archivo mantiene la lista centralizada para:
 *  · Índice del blog (/blog)
 *  · Sitemap (SEO)
 *  · Posts relacionados
 *  · RSS futuro
 */

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  keyword: string; // Keyword SEO principal
  category:
    | "Cómo Aprobar"
    | "Info Niveles"
    | "Writing"
    | "Writing IA"
    | "Computer-Based"
    | "Academias";
  publishedAt: string; // ISO date
  readingMinutes: number;
  featured?: boolean;
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "cambridge-english-scale-como-se-calcula-la-nota",
    title: "Cambridge English Scale: cómo se calcula tu nota en los exámenes Cambridge (tablas 2026)",
    excerpt:
      "Qué nota necesitas para aprobar cada examen, de A2 Key a C2 Proficiency, cómo se calcula la media y qué significan los Grade A, B y C.",
    keyword: "cambridge english scale",
    category: "Info Niveles",
    publishedAt: "2026-12-18",
    readingMinutes: 9,
    featured: true,
  },
  {
    slug: "use-of-english-b2-first-partes-y-trucos",
    title: "Use of English del B2 First: las 4 partes explicadas con ejemplos y trucos",
    excerpt:
      "Multiple-choice cloze, open cloze, word formation y key word transformations: cuánto puntúa cada parte y cómo prepararla, con ejemplos resueltos.",
    keyword: "use of english b2",
    category: "Cómo Aprobar",
    publishedAt: "2026-12-18",
    readingMinutes: 12,
  },
  {
    slug: "examen-cambridge-ordenador-o-papel",
    title: "Examen Cambridge por ordenador o en papel: diferencias y cuál elegir (2026)",
    excerpt:
      "Resultados en días o en semanas, inscripción, herramientas en pantalla y Listening con auriculares: qué cambia y cómo prepararte para el formato digital.",
    keyword: "examen cambridge por ordenador",
    category: "Computer-Based",
    publishedAt: "2026-12-18",
    readingMinutes: 9,
  },
  {
    slug: "b1-preliminary-pet-estructura-y-como-aprobar",
    title: "B1 Preliminary (PET): estructura del examen, notas y cómo aprobarlo (2026)",
    excerpt:
      "Las 6 partes del Reading, el Writing de email y artículo o historia, Listening y Speaking, la nota para aprobar y un plan de 8 semanas.",
    keyword: "b1 preliminary",
    category: "Info Niveles",
    publishedAt: "2026-12-18",
    readingMinutes: 12,
  },
  {
    slug: "a2-key-ket-estructura-y-como-aprobar",
    title: "A2 Key (KET): qué es, estructura del examen y cómo aprobarlo (2026)",
    excerpt:
      "Las 7 partes de Reading and Writing, Listening y Speaking, cómo se calcula la nota, qué necesitas para aprobar y un plan de 6 semanas.",
    keyword: "a2 key",
    category: "Info Niveles",
    publishedAt: "2026-12-18",
    readingMinutes: 11,
  },
  {
    slug: "c2-proficiency-cpe-guia-completa",
    title: "C2 Proficiency (CPE): qué es, estructura del examen y cómo prepararlo (2026)",
    excerpt:
      "Reading and Use of English en 7 partes, el essay obligatorio que resume dos textos, Listening, Speaking y la nota para aprobar el examen más alto de Cambridge.",
    keyword: "c2 proficiency",
    category: "Info Niveles",
    publishedAt: "2026-12-18",
    readingMinutes: 13,
  },
  {
    slug: "como-aprobar-c1-advanced-a-la-primera",
    title: "Cómo aprobar el C1 Advanced a la primera: guía completa 2026",
    excerpt:
      "Estructura del examen, plan de estudio realista de 3 meses, estrategias por parte y los 5 errores que hacen suspender el C1 Advanced a la primera.",
    keyword: "aprobar c1 advanced",
    category: "Cómo Aprobar",
    publishedAt: "2026-12-17",
    readingMinutes: 17,
    featured: true,
  },
  {
    slug: "writing-c1-advanced-5-ejemplos-corregidos",
    title: "Writing C1 Advanced: 5 ejemplos corregidos con nota y feedback (2026)",
    excerpt:
      "Cinco Writings de C1 Advanced con nota por criterio, errores concretos y qué habría necesitado cada uno para subir de grade.",
    keyword: "writing c1 advanced ejemplos",
    category: "Writing",
    publishedAt: "2026-12-17",
    readingMinutes: 15,
  },
  {
    slug: "writing-b2-first-5-ejemplos-corregidos",
    title: "Writing B2 First: 5 ejemplos de ensayos corregidos con nota (2026)",
    excerpt:
      "Un essay y cuatro textos de Part 2 (email, article, report y review) corregidos por los 4 criterios públicos de Cambridge, con feedback y cómo subir de grade.",
    keyword: "writing b2 ejemplos",
    category: "Writing",
    publishedAt: "2026-12-17",
    readingMinutes: 14,
  },
  {
    slug: "errores-comunes-writing-b2-first",
    title: "Errores comunes en el Writing del B2 First (y cómo evitarlos)",
    excerpt:
      "Los 10 errores que más bajan la nota del Writing del B2 First: ejemplos, por qué los penaliza la rúbrica y cómo corregirlos antes del examen.",
    keyword: "errores writing b2 first",
    category: "Writing",
    publishedAt: "2026-12-17",
    readingMinutes: 13,
  },
  {
    slug: "que-es-el-b2-first-guia-completa",
    title: "Qué es el B2 First: estructura, usos y cómo prepararlo (guía 2026)",
    excerpt:
      "El B2 First (antes FCE) es uno de los exámenes Cambridge más pedidos en España. Explicamos qué es, qué acredita, cómo se estructura y para qué sirve — universidad, becas, oposiciones o trabajo.",
    keyword: "que es el b2 first",
    category: "Info Niveles",
    publishedAt: "2026-08-06",
    readingMinutes: 11,
  },
  {
    slug: "como-aprobar-b2-first-a-la-primera",
    title: "Cómo aprobar el B2 First a la primera: guía completa 2026",
    excerpt:
      "Estructura del examen, plan de estudio realista, estrategias por parte y los errores que hacen que se suspenda a la primera.",
    keyword: "como aprobar b2 first",
    category: "Cómo Aprobar",
    publishedAt: "2026-08-05",
    readingMinutes: 14,
    featured: true,
  },
];
