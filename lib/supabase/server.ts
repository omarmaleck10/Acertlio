/**
 * Helper para crear un cliente Supabase en server components y route handlers.
 * Usa @supabase/ssr (la librería actual recomendada por Supabase).
 *
 * Si ya tienes un helper equivalente en tu proyecto (por ejemplo
 * `lib/supabase/server.ts` o `utils/supabase/server.ts`), USA EL TUYO
 * y cambia los imports en los endpoints para apuntarle.
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function createClient() {
  // Next 15: cookies() es asíncrono. Lo resolvemos de forma perezosa para
  // que createClient() siga siendo síncrono en todo el proyecto.
  const cookieStorePromise = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        async get(name: string) {
          return (await cookieStorePromise).get(name)?.value;
        },
        async set(name: string, value: string, options: any) {
          try {
            (await cookieStorePromise).set({ name, value, ...options });
          } catch {
            // Set desde un Server Component falla; es esperado.
          }
        },
        async remove(name: string, options: any) {
          try {
            (await cookieStorePromise).set({ name, value: "", ...options });
          } catch {
            // Igual que arriba.
          }
        },
      },
    }
  );
}
