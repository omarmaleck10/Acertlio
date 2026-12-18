import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "light";
}

/**
 * Wordmark acertlio (manual de marca v1.1): minúsculas, azul marino #071F44
 * y el punto de la i en menta #1EC77A. Es el logo aprobado vectorizado, no
 * texto. En fondos oscuros usa variant="light" (blanco con punto menta).
 * Tamaño mínimo en pantalla: 90 px de ancho (h-6 ≈ 102 px).
 */
export function Logo({ className, variant = "default" }: LogoProps) {
  const src = variant === "light" ? "/brand/logo-acertlio-blanco.svg" : "/brand/logo-acertlio.svg";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="acertlio"
      width={117}
      height={28}
      className={cn("h-7 w-auto select-none", className)}
      draggable={false}
    />
  );
}
