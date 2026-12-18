# Marca acertlio (manual v1.1, dic 2026)

- `manual-marca-acertlio.pdf`: manual de marca aprobado.
- `logo-acertlio.webp`: imagen original aprobada por Omar (17-12-2026).
- Logos vectoriales (trazados desde la imagen aprobada, no texto): `public/brand/*.svg`
  - `logo-acertlio.svg` (principal), `logo-acertlio-blanco.svg` (fondo oscuro),
    `logo-acertlio-mono*.svg`, `icono-acertlio.svg` (app/favicon), `simbolo-acertlio.svg`.
- PNG: `public/brand/logo-acertlio-2000.png`, `logo-acertlio-blanco-2000.png`,
  `avatar-redes-1080.png` (avatar de redes), `logo-acertlio-email.png` (emails).

## Tokens en código
- Tailwind (`tailwind.config.ts`): `navy` #071F44, `mint` #1EC77A (`mint-ink` #0B7F4C para texto),
  `paper` #F6F9FC, `rule` #E3EAF2, `muted` #5B6B82, `warn` #F5A623, `bad` #E05252.
  `saffron` y `ok` se mantienen como alias del menta.
- Tipografías autoalojadas (`lib/fonts.ts`): Poppins (titulares, botones, cifras) + Inter (texto, examen).
- Botón principal: `<Button>` (menta, píldora, texto azul). Secundario: `variant="secondary"`.
