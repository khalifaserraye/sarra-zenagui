/**
 * Signature du site : croix de pharmacie « à LED » (9 × 9 points), version fixe de l'enseigne animée.
 * Couleurs fixes (vert pharmacie) : lisible sur fond clair comme sur fond sombre.
 */
const ARM = 3;
const N = ARM * 3;
const DOTS: { x: number; y: number }[] = [];
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) if ((x >= ARM && x < 2 * ARM) || (y >= ARM && y < 2 * ARM)) DOTS.push({ x, y });

export function Monogram({ className }: { className?: string }) {
  const s = 48 / N;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="14.4" y="0.5" width="19.2" height="47" rx="3.2" fill="#0e3b27" />
      <rect x="0.5" y="14.4" width="47" height="19.2" rx="3.2" fill="#0e3b27" />
      {DOTS.map((d) => (
        <circle key={`${d.x}-${d.y}`} cx={(d.x + 0.5) * s} cy={(d.y + 0.5) * s} r={s * 0.36} fill="#3ee68a" />
      ))}
    </svg>
  );
}
