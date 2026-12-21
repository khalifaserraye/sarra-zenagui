/**
 * Double hélice d'ADN. 4 périodes dessinées ; la translation d'exactement une période
 * en boucle (−25 %) donne l'illusion d'une rotation continue, sans calcul JavaScript.
 */
const W = 120;
const P = 160; // hauteur d'une période
const PERIODS = 4;
const AMP = 38;

function strand(phase: number) {
  let d = '';
  for (let y = 0; y <= P * PERIODS; y += 4) {
    const x = W / 2 + AMP * Math.sin((2 * Math.PI * y) / P + phase);
    d += `${y === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y}`;
  }
  return d;
}

const rungs = Array.from({ length: PERIODS * 10 }, (_, i) => {
  const y = (i + 0.5) * (P / 10);
  const t = (2 * Math.PI * y) / P;
  return { y, x1: W / 2 + AMP * Math.sin(t), x2: W / 2 + AMP * Math.sin(t + Math.PI), depth: Math.abs(Math.cos(t)) };
});

export function Helix({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="h-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
        <svg viewBox={`0 0 ${W} ${P * PERIODS}`} className="animate-helix block h-[133.333%] w-full" preserveAspectRatio="xMidYMin meet" fill="none">
          {rungs.map((r, i) => (
            <line
              key={i}
              x1={r.x1}
              x2={r.x2}
              y1={r.y}
              y2={r.y}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              opacity={0.15 + r.depth * 0.45}
            />
          ))}
          <path d={strand(0)} stroke="var(--color-mint)" strokeWidth="3.2" strokeLinecap="round" />
          <path d={strand(Math.PI)} stroke="var(--color-glow)" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />
        </svg>
      </div>
    </div>
  );
}
