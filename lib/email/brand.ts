/**
 * Marca en los emails (manual v1.1). Los clientes de correo no muestran SVG,
 * así que el logo va en PNG alojado en la web (2x para pantallas retina).
 */
const ORIGIN = "https://acertlio.com";

export const EMAIL_LOGO_HTML =
  `<img src="${ORIGIN}/brand/logo-acertlio-email.png" width="132" height="31" alt="acertlio" ` +
  `style="display:block;border:0;outline:none;width:132px;height:31px;" />`;

export const EMAIL_COLORS = {
  navy: "#071F44",
  mint: "#1EC77A",
  mintInk: "#0B7F4C",
  text: "#33465E",
  muted: "#5B6B82",
  bg: "#F6F9FC",
  rule: "#E3EAF2",
} as const;
