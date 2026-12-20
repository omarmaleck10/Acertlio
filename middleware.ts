import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import {
  dashboardPathForRole,
  allowedPathPrefixForRole,
} from "@/lib/supabase/user";
import type { UserRole } from "@/lib/supabase/types";

/**
 * Rutas públicas: no requieren autenticación.
 * Todo lo demás requiere sesión activa.
 */
const PUBLIC_PATHS = [
  "/",
  "/precios",
  "/academias",
  "/alumnos",
  "/contacto",
  "/empezar",
  "/empezar/alumno",
  "/empezar/academia",
  "/individual",
  "/individual/empezar",
  "/individual/gracias",
  "/activar",
  "/legal/aviso",
  "/legal/privacidad",
  "/legal/cookies",
  "/legal/terminos",
  "/login",
  "/recuperar",
  // ─── Blog y sus posts ───
  "/blog",
  // ─── Landings SEO ───
  "/correccion-writing-ia",
  "/examen-cambridge-computer-based",
  "/que-es-acertlio",
  // Prueba rápida sin registro (tráfico de redes)
  "/prueba",
  // Invitaciones privadas para academias (no indexables)
  "/invitacion",
  "/preparacion-a2-key-online",
  "/preparacion-b1-preliminary-online",
  "/preparacion-b2-first-online",
  "/preparacion-c1-advanced-online",
  "/preparacion-c2-proficiency-online",
];

/**
 * Comprueba si una ruta es pública.
 */
function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
}

/**
 * Middleware Next.js — se ejecuta en cada request antes de las rutas.
 *
 * Hace 3 cosas:
 *  1. Refresca la cookie de sesión Supabase (si expiró se renueva)
 *  2. Bloquea rutas privadas a usuarios no autenticados (redirect a /login)
 *  3. Redirige a un rol X que intente acceder a rutas de otro rol Y
 */
// Dominios que sirven la misma web y deben mandar a acertlio.com (SEO: una sola versión).
const REDIRECT_HOSTS = new Set(["acertlio.vercel.app", "www.acertlio.com"]);

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() ?? "";
  if (REDIRECT_HOSTS.has(host)) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://acertlio.com");
    return NextResponse.redirect(url, 308);
  }

  // La ruta viaja en una cabecera para que los layouts sepan en qué página
  // están (p. ej. dejar Facturación abierta a una academia dada de baja).
  const forwardHeaders = () => {
    const h = new Headers(request.headers);
    h.set("x-pathname", request.nextUrl.pathname);
    return h;
  };

  let supabaseResponse = NextResponse.next({ request: { headers: forwardHeaders() } });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: { name: string; value: string; options?: CookieOptions }[]
        ) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request: { headers: forwardHeaders() } });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Validar JWT (más seguro que getSession())
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isPublic = isPublicPath(pathname);

  // ─── Caso 1: usuario NO autenticado en ruta privada ───
  if (!user && !isPublic) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ─── Caso 2: usuario autenticado en /login → mándalo a su dashboard ───
  if (user && pathname === "/login") {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.is_active) {
      const dest = dashboardPathForRole(profile.role as UserRole);
      return NextResponse.redirect(new URL(dest, request.url));
    }
  }

  // ─── Caso 3: usuario autenticado accediendo a un dashboard ───
  // Verificamos que el rol del usuario tenga permiso para ese prefijo.
  if (user && !isPublic) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile || !profile.is_active) {
      // Sin profile o desactivado → forzar logout
      await supabase.auth.signOut();
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const allowedPrefixes = allowedPathPrefixForRole(profile.role as UserRole);
    const isAllowed = allowedPrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );

    if (!isAllowed) {
      // Rol equivocado para esta ruta → mándalo a su dashboard
      const dest = dashboardPathForRole(profile.role as UserRole);
      return NextResponse.redirect(new URL(dest, request.url));
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Excluir de este middleware:
     * - api/* (los endpoints tienen su propia autenticación)
     * - _next/static, _next/image
     * - ficheros estáticos de marca e iconos (/brand/*, favicon, iconos, manifest)
     * - opengraph/twitter image, sitemap.xml, robots.txt
     */
    "/((?!api|_next/static|_next/image|brand/|favicon\\.|apple-touch-icon|icon-|manifest\\.webmanifest|og-image\\.png|sitemap\\.xml|robots\\.txt).*)",
  ],
};
