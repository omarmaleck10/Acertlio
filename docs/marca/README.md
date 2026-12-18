# Marca Acertlio (manual v1.1, versión definitiva del 18-12-2026)

- `manual-marca-acertlio.pdf`: manual de marca aprobado.
- `COLORES-Y-TIPOGRAFIA.md` y `tokens.css`: valores exactos y reglas de contraste.
- `logo-referencia-aprobada.webp`: lámina aprobada por Omar. Es solo referencia, no se usa como logo.
- Logos de producción (SVG entregados por Omar, texto convertido a trazados de Poppins SemiBold): `public/brand/`
  - `logo-acertlio.svg` (principal), `logo-acertlio-blanco.svg` (fondo oscuro), `logo-acertlio-mono.svg`
  - `icono-acertlio.svg` (símbolo sobre cuadrado marino: favicon e icono de app)
  - `simbolo-acertlio.svg` (símbolo sin fondo)
- PNG derivados: `public/brand/*.png`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-*.png`, `public/og-image.png`.

## Tokens en código (`tailwind.config.ts`, `app/globals.css`)
| Token | Valor | Uso |
|---|---|---|
| `navy` / `ink` | #071F44 | Texto, fondos oscuros, botón secundario |
| `mint` | #1EC77A | Acento, botón principal (con texto marino), barras, iconos de acierto |
| `mint-ink`, `.text-ok`, `.text-saffron` | #0B7A45 | Texto de acierto o etiquetas verdes sobre blanco |
| `muted` / `body` | #334155 | Texto secundario |
| `paper` | #F6F8FB | Fondo suave |
| `bad` (texto `.text-bad` #B42318) | #E5484D | Error |
| `warn` (texto `.text-warn` #B54708) | #F5A524 | Avisos |

`saffron` y `ok` son alias antiguos del menta para no tocar cientos de clases.
Tipografías autoalojadas en `lib/fonts.ts` (mismos archivos de Google Fonts vía @fontsource): Poppins 500/600/700 para titulares, botones y cifras; Inter para texto, paneles y examen.
