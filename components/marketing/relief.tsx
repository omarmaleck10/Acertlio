// Relieve topográfico "de papel" de la marca: capas blancas con sombra suave
// y una única línea de cresta en menta. Generado con una semilla fija, así que
// servidor y cliente pintan exactamente lo mismo.

type Tone = "light" | "dark" | "mint" | "mintSoft";

function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

const palette = {
  light: {
    fills: ["#FFFFFF", "#F6F8FB"],
    line: "rgba(7,31,68,0.10)",
    shadow: "#071F44",
    shadowOpacity: 0.09,
  },
  dark: {
    fills: ["#0B2650", "#08214A"],
    line: "rgba(255,255,255,0.07)",
    shadow: "#000814",
    shadowOpacity: 0.45,
  },
  mint: {
    fills: ["#25CE82", "#1EC77A"],
    line: "rgba(7,31,68,0.10)",
    shadow: "#064D2C",
    shadowOpacity: 0.28,
  },
  mintSoft: {
    fills: ["#F1FBF6", "#E6F8EF"],
    line: "rgba(7,31,68,0.07)",
    shadow: "#0B7A45",
    shadowOpacity: 0.14,
  },
};

// Color de la línea de cresta: menta, salvo sobre fondo menta (marino).
const ridge = (tone: Tone) => (tone === "mint" ? "#071F44" : "#1EC77A");

/** Anillos concéntricos vistos desde arriba (una "cumbre"). */
export function ContourRings({
  seed = 7,
  rings = 13,
  accent = 5,
  tone = "light",
  cx = 50,
  cy = 50,
  spread = 62,
  className,
}: {
  seed?: number;
  rings?: number;
  accent?: number;
  tone?: Tone;
  cx?: number;
  cy?: number;
  spread?: number;
  className?: string;
}) {
  const rand = prng(seed);
  const harmonics = Array.from({ length: 5 }, (_, i) => ({
    k: i + 2,
    amp: (0.07 / (i + 1)) * (0.6 + rand() * 0.8),
    ph: rand() * Math.PI * 2,
  }));
  const drift = { x: (rand() - 0.5) * 10, y: (rand() - 0.5) * 10 };
  const p = palette[tone];
  const id = `rings-${tone}-${seed}`;

  const paths = Array.from({ length: rings }, (_, i) => {
    const t = 1 - i / rings; // 1 = exterior
    const base = spread * t + 2;
    // el centro se desplaza hacia la cima, así las curvas no son concéntricas perfectas
    const ox = cx + drift.x * (1 - t);
    const oy = cy + drift.y * (1 - t);
    const pts: string[] = [];
    const steps = 96;
    for (let s = 0; s <= steps; s++) {
      const th = (s / steps) * Math.PI * 2;
      let r = 1;
      for (const h of harmonics) r += h.amp * Math.sin(h.k * th + h.ph + i * 0.18);
      const R = base * r;
      pts.push(`${r1(ox + R * Math.cos(th))},${r1(oy + R * Math.sin(th))}`);
    }
    return `M${pts.join("L")}Z`;
  });

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0.35"
            dy="0.55"
            stdDeviation="0.6"
            floodColor={p.shadow}
            floodOpacity={p.shadowOpacity}
          />
        </filter>
      </defs>
      <rect width="100" height="100" fill={p.fills[1]} />
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={p.fills[i % 2]}
          stroke={i === accent ? ridge(tone) : p.line}
          strokeWidth={i === accent ? 0.45 : 0.12}
          filter={`url(#${id})`}
        />
      ))}
    </svg>
  );
}

/** Ondas de papel en capas, para fondos de tarjeta. */
export function PaperWaves({
  seed = 3,
  layers = 9,
  accent = 3,
  tone = "light",
  className,
}: {
  seed?: number;
  layers?: number;
  accent?: number;
  tone?: Tone;
  className?: string;
}) {
  const rand = prng(seed);
  const p = palette[tone];
  const id = `waves-${tone}-${seed}`;
  const W = 200;
  const H = 100;

  const paths = Array.from({ length: layers }, (_, i) => {
    const y0 = 18 + (i / layers) * 92;
    const a1 = 4 + rand() * 6;
    const a2 = 2 + rand() * 3;
    const f1 = 1 + rand() * 1.2;
    const f2 = 2.5 + rand() * 2;
    const ph = rand() * Math.PI * 2;
    const pts: string[] = [];
    for (let s = 0; s <= 60; s++) {
      const x = (s / 60) * W;
      const u = (s / 60) * Math.PI * 2;
      const y = y0 + a1 * Math.sin(f1 * u + ph) + a2 * Math.sin(f2 * u + ph * 1.7);
      pts.push(`${r1(x)},${r1(y)}`);
    }
    return `M0,${H + 10}L${pts.join("L")}L${W},${H + 10}Z`;
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id={id} x="-10%" y="-30%" width="120%" height="160%">
          <feDropShadow
            dx="0"
            dy="-0.6"
            stdDeviation="0.9"
            floodColor={p.shadow}
            floodOpacity={p.shadowOpacity}
          />
        </filter>
      </defs>
      <rect width={W} height={H} fill={p.fills[1]} />
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={p.fills[i % 2]}
          stroke={i === accent ? ridge(tone) : p.line}
          strokeWidth={i === accent ? 2 : 1}
          vectorEffect="non-scaling-stroke"
          filter={`url(#${id})`}
        />
      ))}
    </svg>
  );
}
