/**
 * Configuración central del sitio.
 * Cambia aquí la URL base si despliegas en otro dominio temporalmente.
 */
export const siteConfig = {
  name: "Acertlio",
  legalName: "Acertlio",
  url: "https://acertlio.com",
  email: "hola@acertlio.com",
  locale: "es_ES",
  country: "ES",
  /**
   * Perfiles oficiales de la marca (Instagram, TikTok, LinkedIn, YouTube…).
   * Añadir aquí cada URL en cuanto exista: Google los usa para entender que
   * "Acertlio" es una marca y no una errata.
   */
  sameAs: [
    "https://www.instagram.com/acertlio",
    "https://www.tiktok.com/@acertlio",
    "https://www.linkedin.com/company/acertlio/",
    "https://www.youtube.com/@acertlio",
    "https://www.youtube.com/channel/UCG4g8RSK7hI7wdzGF-9rhmg",
  ] as string[],
  description:
    "Simulacros tipo Cambridge por ordenador de A2 Key a C2 Proficiency, con corrección del Writing con IA. Para academias de inglés y alumnos que se preparan por su cuenta.",
  shortDescription:
    "Simulacros tipo Cambridge por ordenador de A2 a C2, con corrección del Writing con IA.",
  keywords: [
    "simulacros Cambridge",
    "Cambridge Computer-Based",
    "A2 Key",
    "B1 Preliminary",
    "B2 First",
    "C1 Advanced",
    "C2 Proficiency",
    "FCE",
    "CAE",
    "PET",
    "preparación Cambridge",
    "academia de inglés",
    "examen Cambridge online",
    "mock Cambridge",
    "plataforma academias inglés",
    "preparar Cambridge España",
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Imagen para compartir (WhatsApp, LinkedIn…). Las páginas que definen su
 *  propio openGraph deben incluirla: Next no hereda openGraph.images. */
export const OG_IMAGES = [
  {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "acertlio — simulacros tipo Cambridge por ordenador de A2 a C2, con corrección de Writing con IA",
  },
];
