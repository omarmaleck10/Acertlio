import { NextRequest, NextResponse } from "next/server";
import { releaseDueWritings, retryMissingDrafts } from "@/lib/writing/review";

/**
 * Cron diario (vercel.json): Writings de alumnos de academia.
 *   1. Publica la corrección de la IA de los Writings cuyo plazo de revisión
 *      del profesor ha vencido (y avisa al alumno).
 *   2. Reintenta las propuestas de la IA que no llegaron a generarse.
 * La lógica está en lib/writing/review.ts. Autenticación: CRON_SECRET.
 */
export const maxDuration = 300;

export async function GET(request: NextRequest) {
  const expectedSecret = process.env.CRON_SECRET;
  if (!expectedSecret) {
    return NextResponse.json({ error: "CRON_SECRET no está configurada" }, { status: 500 });
  }
  if (request.headers.get("authorization") !== `Bearer ${expectedSecret}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const released = await releaseDueWritings({ limit: 30 });
  const drafts = await retryMissingDrafts(10);
  return NextResponse.json({ ok: true, ...released, draftsGenerated: drafts.generated });
}
