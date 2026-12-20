import Link from "next/link";
import { Logo } from "@/components/shared/logo";

const cols = [
  {
    title: "Producto",
    items: [
      { label: "Cómo funciona", href: "/#producto" },
      { label: "Precios", href: "/precios" },
      { label: "Para academias", href: "/academias" },
      { label: "Corrección Writing IA", href: "/correccion-writing-ia" },
      { label: "Examen por ordenador", href: "/examen-cambridge-computer-based" },
      { label: "Prueba rápida gratis", href: "/prueba" },
    ],
  },
  {
    title: "Compañía",
    items: [
      { label: "Qué es Acertlio", href: "/que-es-acertlio" },
      { label: "Blog", href: "/blog" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Aviso legal", href: "/legal/aviso" },
      { label: "Privacidad", href: "/legal/privacidad" },
      { label: "Cookies", href: "/legal/cookies" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="bg-white">
      <div className="max-w-site mx-auto px-6 pb-12 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-3 text-sm text-muted max-w-xs">
              Acertlio: simulacros tipo Cambridge por ordenador, de A2 a C2,
              con corrección IA del Writing. Para alumnos y academias.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: "https://www.instagram.com/acertlio" },
                { label: "TikTok", href: "https://www.tiktok.com/@acertlio" },
                { label: "LinkedIn", href: "https://www.linkedin.com/company/acertlio/" },
                { label: "YouTube", href: "https://www.youtube.com/@acertlio" },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={`Acertlio en ${s.label}`}
                  className="rounded-full border border-rule px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-navy/40 hover:text-navy"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm text-muted mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink hover:text-mint-ink transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted">
          <p>© {new Date().getFullYear()} Marave Web Studio. Todos los derechos reservados.</p>
          <p>Plataforma independiente, sin afiliación con Cambridge University Press &amp; Assessment. Hecho en España.</p>
        </div>
      </div>
    </footer>
  );
}
