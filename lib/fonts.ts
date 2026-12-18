import localFont from "next/font/local";

/**
 * Tipografías de marca (manual v1.1): Poppins para logo, titulares, botones
 * y cifras; Inter para texto, paneles y el examen. Autoalojadas (sin llamadas
 * a Google Fonts) desde los paquetes @fontsource, licencia OFL.
 */
export const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-body",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});

export const poppins = localFont({
  src: [
    { path: "../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-display",
  fallback: ["Inter", "system-ui", "Arial", "sans-serif"],
});
