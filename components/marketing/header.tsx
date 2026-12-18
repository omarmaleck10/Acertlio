import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Producto", href: "/#producto" },
  { label: "Precios", href: "/precios" },
  { label: "Para academias", href: "/academias" },
  { label: "Corrección IA", href: "/correccion-writing-ia" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <div className="max-w-site mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Inicio Acertlio">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted hover:bg-paper hover:text-ink transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm">Iniciar sesión</Button>
          </Link>
          <Link href="/empezar" className="hidden sm:inline-flex">
            <Button size="sm">Empezar</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
