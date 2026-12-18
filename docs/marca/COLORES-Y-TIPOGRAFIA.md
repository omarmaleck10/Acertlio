# Acertlio — colores y tipografía

## Colores de marca (muestreados del logo aprobado)

| Uso | HEX | Contraste |
|---|---|---|
| Principal / texto / fondos oscuros | `#071F44` marino | 16,3:1 sobre blanco |
| Acento (punto de la i, destacados) | `#1EC77A` menta | 2,2:1 sobre blanco · 7,4:1 sobre marino |
| Fondo | `#FFFFFF` y `#F6F8FB` | — |
| Texto secundario | `#334155` | 10,4:1 sobre blanco |
| Error (derivado) | `#E5484D` | 3,9:1 sobre blanco: solo iconos y texto grande |
| Aviso (derivado) | `#F5A524` | 2,0:1 sobre blanco: solo fondos e iconos, con texto marino |

## Reglas de contraste (WCAG AA, texto normal ≥ 4,5:1)

- El menta `#1EC77A` **no** sirve para texto sobre blanco ni con texto blanco
  encima (2,2:1). Úsalo como acento gráfico, punto de la i, bordes y fondos
  de botón **con texto marino** (7,4:1).
- Para texto de acierto y botones verdes con texto blanco, usa el verde
  oscuro derivado `#0B7A45` (5,4:1 sobre blanco). Es el mismo tono, oscurecido
  solo para texto pequeño.
- Para texto de error usa `#B42318` (6,6:1); para texto de aviso, `#B54708`
  (5,4:1). Los derivados claros quedan para fondos suaves e iconos.
- Sobre marino: texto blanco (16,3:1) y acentos en menta (7,4:1).

Tokens listos en `tokens.css`.

## Tipografía

- **Logo: Poppins SemiBold (600)**, minúsculas, `letter-spacing: -0.04em`,
  marino `#071F44` y punto de la i en menta. Matiz: el logo aprobado es una
  imagen generada sin fuente nombrada; Poppins SemiBold es la familia libre
  más parecida y la oficial para reproducirlo en código. Los SVG de `logo/`
  ya van convertidos a trazados, no necesitan la fuente.
- **Titulares, botones y cifras: Poppins 600/700.**
- **Texto, preguntas del simulacro y paneles: Inter 400/600.**

Ambas gratuitas en Google Fonts, sin archivos ni licencias que aportar:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap');
```

En Next.js, cargarlas con `next/font/google` en vez del import. Nunca Poppins
para párrafos largos del examen: para eso está Inter.

## Estilo de imágenes e iconos

- Iconos de línea redondeada, trazo consistente, en marino; menta solo para
  el elemento de acierto o el destacado de la pieza.
- Capturas reales del producto antes que maquetas inventadas; si una captura
  muestra notas o resultados, que sean de un simulacro real.
- Nada de logotipos, escudos ni material oficial de Cambridge, y nada de
  testimonios o cifras que no sean reales y verificables.
- En social (TikTok/Instagram): fondo marino o blanco, titular grande en
  Poppins, un solo acento menta por pieza, símbolo `a` como firma.
