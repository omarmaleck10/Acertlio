// Fondo animado de la portada: curvas de nivel en línea fina que giran muy
// despacio, una cresta menta que "recorre" su contorno y dos luces difusas.
// Todo con transformaciones CSS (barato para el navegador) y quieto si el
// sistema pide reducir el movimiento.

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

function contourPaths(seed: number, rings: number, spread: number) {
  const rand = prng(seed);
  const h = Array.from({ length: 5 }, (_, i) => ({
    k: i + 2,
    amp: (0.08 / (i + 1)) * (0.6 + rand() * 0.8),
    ph: rand() * Math.PI * 2,
  }));
  return Array.from({ length: rings }, (_, i) => {
    const base = spread * (1 - i / rings) + 3;
    const pts: string[] = [];
    for (let s = 0; s <= 120; s++) {
      const th = (s / 120) * Math.PI * 2;
      let r = 1;
      for (const x of h) r += x.amp * Math.sin(x.k * th + x.ph + i * 0.21);
      const R = base * r;
      pts.push(`${(R * Math.cos(th)).toFixed(1)},${(R * Math.sin(th)).toFixed(1)}`);
    }
    return `M${pts.join("L")}Z`;
  });
}

const A = contourPaths(17, 18, 96);
const B = contourPaths(29, 12, 60);

export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* luces */}
      <div className="hero-orb-a absolute -left-[10%] top-[-20%] h-[70%] w-[55%] rounded-full bg-[#1E4A8C] opacity-70 blur-[110px]" />
      <div className="hero-orb-b absolute bottom-[-25%] right-[-5%] h-[70%] w-[50%] rounded-full bg-mint opacity-[0.22] blur-[120px]" />

      {/* curvas de nivel */}
      <svg viewBox="-100 -100 200 200" className="absolute right-[-18%] top-[-30%] h-[150%] w-auto opacity-40 sm:opacity-90 lg:right-[-8%]">
        <g className="hero-spin">
          {A.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i === 7 ? "#1EC77A" : "rgba(255,255,255,0.09)"}
              strokeWidth={i === 7 ? 0.55 : 0.25}
              className={i === 7 ? "hero-ridge" : undefined}
            />
          ))}
        </g>
      </svg>
      <svg viewBox="-100 -100 200 200" className="absolute bottom-[-45%] left-[-20%] h-[95%] w-auto opacity-70">
        <g className="hero-spin-rev">
          {B.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={0.3} />
          ))}
        </g>
      </svg>

      {/* rejilla de puntos muy suave */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>
  );
}
