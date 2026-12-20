import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { LogoutButton } from "@/components/auth/logout-button";

/**
 * Pantalla que ven director, profesores y alumnos cuando la academia está
 * dada de baja (fin de la prueba sin renovar).
 */
export function AcademyAccessEnded({
  role,
  academyName,
  trialEndsAt,
}: {
  role: "academy_admin" | "teacher" | "student";
  academyName: string | null;
  trialEndsAt: string | null;
}) {
  const name = academyName ?? "tu academia";
  const date = trialEndsAt
    ? new Date(trialEndsAt).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Europe/Madrid",
      })
    : null;

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full rounded-lg border border-rule bg-white p-8 md:p-10">
        <Logo />
        <h1 className="mt-8 font-semibold text-2xl md:text-3xl text-ink tracking-tight leading-tight">
          {role === "academy_admin"
            ? `La prueba de ${name} ha terminado.`
            : `El acceso de ${name} a Acertlio está desactivado.`}
        </h1>
        {role === "academy_admin" ? (
          <>
            <p className="mt-4 text-muted leading-relaxed">
              {date ? `La prueba gratis terminó el ${date}` : "La prueba gratis ha terminado"} y la
              cuenta de la academia se ha dado de baja. No se ha cobrado nada y
              los datos de profesores y alumnos siguen guardados.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Si queréis seguir, escríbenos y la reactivamos con vuestro plan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:hola@acertlio.com?subject=${encodeURIComponent(`Renovar ${name}`)}`}
                className="inline-flex items-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy/90"
              >
                Quiero renovar
              </a>
              <Link
                href="/academia/facturacion"
                className="inline-flex items-center rounded-md border border-rule px-5 py-3 text-sm font-semibold text-ink hover:border-navy/40"
              >
                Ver facturación
              </Link>
            </div>
          </>
        ) : (
          <p className="mt-4 text-muted leading-relaxed">
            Tus resultados siguen guardados. Si tu academia renueva, podrás
            volver a entrar con la misma cuenta. Para cualquier duda, habla con
            tu academia.
          </p>
        )}
        <div className="mt-8 max-w-[10rem]">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
