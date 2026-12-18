import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // Manual de marca v1.1 (dic 2026). Los nombres antiguos (saffron, ok…)
      // se mantienen como alias para no tocar cientos de clases.
      colors: {
        ink: "#071F44",
        paper: "#F6F8FB",
        rule: "#E3EAF2",
        muted: "#334155",
        body: "#334155",
        navy: {
          DEFAULT: "#071F44",
          700: "#04152F",
          600: "#12305E",
          50: "#EEF3FA",
        },
        mint: {
          DEFAULT: "#1EC77A",
          600: "#19B36D",
          ink: "#0B7A45", // verde de acierto para texto sobre blanco (5,4:1)
          soft: "#E6F8EF",
        },
        saffron: "#1EC77A", // alias → menta (acento de marca)
        ok: "#1EC77A",
        bad: "#E5484D",
        warn: "#F5A524",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
        // Sin tercera familia: las etiquetas "mono" pasan a Inter con cifras tabulares.
        mono: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.03em",
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "16px",
        xl: "20px",
      },
      maxWidth: {
        site: "1200px",
        prose: "65ch",
      },
    },
  },
  plugins: [],
};

export default config;
