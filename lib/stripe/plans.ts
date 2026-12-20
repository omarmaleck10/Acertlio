/**
 * Configuración central de planes y precios de Acertlio.
 *
 * Los precios se muestran en euros SIN IVA en la landing (con nota "+ IVA").
 * El IVA (21 %) se suma en Stripe con una Tax Rate fija: STRIPE_TAX_RATE_IVA
 * (ver lib/stripe/client.ts).
 *
 * IDs de Stripe (STRIPE_PRICE_*) se rellenan en variables de entorno
 * después de crear los productos en el dashboard de Stripe.
 */

export type BillingInterval = "monthly" | "yearly";

// ─── Planes de academia ─────────────────────────────────────────────
export const ACADEMY_PLANS = {
  starter: {
    key: "starter",
    name: "Starter",
    description: "Ideal para academias pequeñas o proyectos que empiezan.",
    monthly: {
      price: 49.95,
      priceId: process.env.STRIPE_PRICE_ACADEMY_STARTER_MONTHLY ?? "",
    },
    yearly: {
      price: 499.5, // 10 meses (2 gratis)
      priceId: process.env.STRIPE_PRICE_ACADEMY_STARTER_YEARLY ?? "",
    },
    seats: 20,
    features: [
      "Hasta 20 alumnos a la vez: la plaza se libera cuando un alumno termina",
      "Todos los simulacros tipo Cambridge de A2 a C2, por ordenador",
      "250 ejercicios de práctica interactivos, sin límite",
      "Reading y Use of English corregidos al instante",
      "Writing: aviso al profesor, propuesta de nota de la IA y corrección del profesor",
      "Si el profesor no llega, la IA publica la corrección en el plazo que elijas",
      "Profesores sin límite, grupos y asignaciones por grupo o por alumno",
      "Informes por alumno, por grupo y por parte del examen",
      "Datos alojados en la UE (Frankfurt), según el RGPD",
      "Soporte por email en un día laborable",
    ],
    popular: false,
  },
  pro: {
    key: "pro",
    name: "Pro",
    description: "Para academias en crecimiento con varios grupos activos.",
    monthly: {
      price: 89.95,
      priceId: process.env.STRIPE_PRICE_ACADEMY_PRO_MONTHLY ?? "",
    },
    yearly: {
      price: 899.5,
      priceId: process.env.STRIPE_PRICE_ACADEMY_PRO_YEARLY ?? "",
    },
    seats: 50,
    features: [
      "Hasta 50 alumnos a la vez",
      "Todo lo del plan Starter",
      "Sesión de bienvenida de 30 minutos por videollamada para tus profesores",
      "Soporte prioritario por email",
    ],
    popular: true,
  },
  business: {
    key: "business",
    name: "Business",
    description: "Para centros con volumen importante de alumnos Cambridge.",
    monthly: {
      price: 149.95,
      priceId: process.env.STRIPE_PRICE_ACADEMY_BUSINESS_MONTHLY ?? "",
    },
    yearly: {
      price: 1499.5,
      priceId: process.env.STRIPE_PRICE_ACADEMY_BUSINESS_YEARLY ?? "",
    },
    seats: 100,
    features: [
      "Hasta 100 alumnos a la vez",
      "Todo lo del plan Pro",
      "Puesta en marcha acompañada: te ayudamos a dar de alta grupos y alumnos",
      "Formación por videollamada para el claustro",
      "Revisión trimestral de resultados con la dirección",
      "Soporte prioritario por email y teléfono",
    ],
    popular: false,
  },
} as const;

export const ENTERPRISE_PLAN = {
  key: "enterprise",
  name: "Enterprise",
  description: "Para redes de academias o instituciones grandes.",
  priceFrom: 250,
  features: [
      "Más de 100 alumnos a la vez",
      "Todo lo del plan Business",
      "Precio y condiciones a medida, con facturación anual",
      "Varias sedes o academias de una misma red, cada una con su panel",
      "Contrato y acuerdo de encargado del tratamiento (RGPD) firmados",
      "Integraciones con vuestro sistema, a estudiar caso por caso",
    ],
} as const;

// ─── Plan de alumno individual ─────────────────────────────────────
export const INDIVIDUAL_PLAN = {
  key: "individual",
  name: "Alumno individual",
  description: "Prepárate por tu cuenta al ritmo que quieras, sin permanencia.",
  monthly: {
    price: 9.95,
    priceId: process.env.STRIPE_PRICE_INDIVIDUAL_MONTHLY ?? "",
  },
  yearly: {
    price: 99.5, // 10 meses
    priceId: process.env.STRIPE_PRICE_INDIVIDUAL_YEARLY ?? "",
  },
  features: [
      "Todos los simulacros de tu nivel, por ordenador",
      "Reading y Use of English corregidos al instante",
      "Writing corregido con IA en menos de un minuto, hasta 10 al día",
      "Feedback en español en cada intento",
      "Nota estimada en la Cambridge English Scale",
      "Estadísticas de tu progreso por parte del examen",
      "Repite los simulacros tantas veces como necesites",
      "250 ejercicios de práctica interactivos, sin límite",
      "Sin permanencia: cancela cuando quieras",
    ],
} as const;

// ─── Constantes de facturación ─────────────────────────────────────
export const VAT_RATE = 0.21; // España
export const TRIAL_DAYS_ACADEMY = 14;
export const TRIAL_DAYS_INDIVIDUAL = 7;

/**
 * Añade IVA a un precio.
 */
export function withVAT(priceExcludingVAT: number): number {
  return Math.round(priceExcludingVAT * (1 + VAT_RATE) * 100) / 100;
}

/**
 * Precio equivalente mensual para un plan anual (para mostrar en la landing).
 */
export function monthlyEquivalent(yearlyPrice: number): number {
  return Math.round((yearlyPrice / 12) * 100) / 100;
}

/**
 * % de descuento del plan anual respecto al mensual × 12.
 */
export function yearlyDiscount(monthlyPrice: number, yearlyPrice: number): number {
  const yearlyIfMonthly = monthlyPrice * 12;
  return Math.round(((yearlyIfMonthly - yearlyPrice) / yearlyIfMonthly) * 100);
}

// ─── Helpers para lookup de plan ────────────────────────────────────
export type AcademyPlanKey = keyof typeof ACADEMY_PLANS;

export function getAcademyPlan(key: AcademyPlanKey) {
  return ACADEMY_PLANS[key];
}

export function findPlanByPriceId(priceId: string): {
  planType: "academy" | "individual";
  planKey: string;
  interval: BillingInterval;
} | null {
  for (const [key, plan] of Object.entries(ACADEMY_PLANS)) {
    if (plan.monthly.priceId === priceId)
      return { planType: "academy", planKey: key, interval: "monthly" };
    if (plan.yearly.priceId === priceId)
      return { planType: "academy", planKey: key, interval: "yearly" };
  }
  if (INDIVIDUAL_PLAN.monthly.priceId === priceId)
    return { planType: "individual", planKey: "individual", interval: "monthly" };
  if (INDIVIDUAL_PLAN.yearly.priceId === priceId)
    return { planType: "individual", planKey: "individual", interval: "yearly" };
  return null;
}

/** Formato de precio en español: 49,95 · 9,95 · 250 */
export function formatPrice(value: number): string {
  return value.toLocaleString("es-ES", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}
