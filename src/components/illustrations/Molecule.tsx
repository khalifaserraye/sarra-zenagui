'use client';

import { motion } from 'motion/react';
import { useId } from 'react';
import { EASE } from '@/lib/motion';

/**
 * Formules topologiques (squelettiques) exactes, dessinées en SVG.
 * Coordonnées en « longueurs de liaison » ; cycles hexagonaux pointe en haut.
 *   - paracétamol : 4-hydroxyacétanilide (OH et NH-CO-CH3 en para) ;
 *   - sérotonine : 5-hydroxytryptamine (indole, OH en 5, chaîne aminoéthyle en 3) ;
 *   - dopamine : 4-(2-aminoéthyl)benzène-1,2-diol (catéchol).
 */
type Atom = { x: number; y: number; label?: string };
type Bond = { a: number; b: number; double?: 'in' | 'left' | 'right'; ring?: [number, number] };
type Structure = { atoms: Atom[]; bonds: Bond[]; title: string };

const H = 0.866;

const ringHex = (cx = 0, cy = 0): Atom[] => [
  { x: cx, y: cy - 1 },
  { x: cx + H, y: cy - 0.5 },
  { x: cx + H, y: cy + 0.5 },
  { x: cx, y: cy + 1 },
  { x: cx - H, y: cy + 0.5 },
  { x: cx - H, y: cy - 0.5 },
];

export const STRUCTURES: Record<'paracetamol' | 'serotonine' | 'dopamine', Structure> = {
  paracetamol: {
    title: 'Paracétamol',
    atoms: [
      ...ringHex(), // 0-5
      { x: 0, y: -2, label: 'OH' }, // 6
      { x: 0, y: 2, label: 'NH' }, // 7
      { x: H, y: 2.5 }, // 8 C=O
      { x: H, y: 3.5, label: 'O' }, // 9
      { x: 2 * H, y: 2 }, // 10 CH3
    ],
    bonds: [
      { a: 0, b: 1, double: 'in', ring: [0, 0] },
      { a: 1, b: 2 },
      { a: 2, b: 3, double: 'in', ring: [0, 0] },
      { a: 3, b: 4 },
      { a: 4, b: 5, double: 'in', ring: [0, 0] },
      { a: 5, b: 0 },
      { a: 0, b: 6 },
      { a: 3, b: 7 },
      { a: 7, b: 8 },
      { a: 8, b: 9, double: 'left' },
      { a: 8, b: 10 },
    ],
  },
  serotonine: {
    title: 'Sérotonine',
    atoms: [
      ...ringHex(), // 0 C4, 1 C3a, 2 C7a, 3 C7, 4 C6, 5 C5
      { x: 1.817, y: 0.809, label: 'NH' }, // 6 N1
      { x: 2.405, y: 0 }, // 7 C2
      { x: 1.817, y: -0.809 }, // 8 C3
      { x: -1.732, y: -1, label: 'HO' }, // 9
      { x: 2.126, y: -1.76 }, // 10
      { x: 3.104, y: -1.968 }, // 11
      { x: 3.413, y: -2.919, label: 'NH₂' }, // 12
    ],
    bonds: [
      { a: 0, b: 1 },
      { a: 1, b: 2, double: 'in', ring: [0, 0] },
      { a: 2, b: 3 },
      { a: 3, b: 4, double: 'in', ring: [0, 0] },
      { a: 4, b: 5 },
      { a: 5, b: 0, double: 'in', ring: [0, 0] },
      { a: 2, b: 6 },
      { a: 6, b: 7 },
      { a: 7, b: 8, double: 'in', ring: [1.554, 0] },
      { a: 8, b: 1 },
      { a: 5, b: 9 },
      { a: 8, b: 10 },
      { a: 10, b: 11 },
      { a: 11, b: 12 },
    ],
  },
  dopamine: {
    title: 'Dopamine',
    atoms: [
      ...ringHex(), // 0 C2, 1 C1, 2 C6, 3 C5, 4 C4, 5 C3
      { x: 2 * H, y: -1 }, // 6
      { x: 3 * H, y: -0.5 }, // 7
      { x: 4 * H, y: -1, label: 'NH₂' }, // 8
      { x: -2 * H, y: -1, label: 'HO' }, // 9
      { x: -2 * H, y: 1, label: 'HO' }, // 10
    ],
    bonds: [
      { a: 0, b: 1, double: 'in', ring: [0, 0] },
      { a: 1, b: 2 },
      { a: 2, b: 3, double: 'in', ring: [0, 0] },
      { a: 3, b: 4 },
      { a: 4, b: 5, double: 'in', ring: [0, 0] },
      { a: 5, b: 0 },
      { a: 1, b: 6 },
      { a: 6, b: 7 },
      { a: 7, b: 8 },
      { a: 5, b: 9 },
      { a: 4, b: 10 },
    ],
  },
};

const S = 40; // px par longueur de liaison
const LABEL_R = 0.34;

function shorten(x1: number, y1: number, x2: number, y2: number, d1: number, d2: number) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  return [x1 + ux * d1, y1 + uy * d1, x2 - ux * d2, y2 - uy * d2];
}

export function Molecule({
  name,
  className,
  draw = true,
  showName = false,
  strokeWidth = 2,
}: {
  name: keyof typeof STRUCTURES;
  className?: string;
  draw?: boolean;
  showName?: boolean;
  strokeWidth?: number;
}) {
  const { atoms, bonds, title } = STRUCTURES[name];
  const id = useId();
  const xs = atoms.map((a) => a.x);
  const ys = atoms.map((a) => a.y);
  const pad = 0.75;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const w = Math.max(...xs) - Math.min(...xs) + pad * 2;
  const h = Math.max(...ys) - Math.min(...ys) + pad * 2 + (showName ? 0.7 : 0);

  const lines: { x1: number; y1: number; x2: number; y2: number; key: string; thin?: boolean }[] = [];
  bonds.forEach((bd, i) => {
    const A = atoms[bd.a];
    const B = atoms[bd.b];
    const [x1, y1, x2, y2] = shorten(A.x, A.y, B.x, B.y, A.label ? LABEL_R : 0, B.label ? LABEL_R : 0);
    lines.push({ x1, y1, x2, y2, key: `b${i}` });
    if (bd.double) {
      let ox: number;
      let oy: number;
      if (bd.double === 'in' && bd.ring) {
        // décalage vers le centre du cycle, liaison raccourcie
        const mx = (A.x + B.x) / 2;
        const my = (A.y + B.y) / 2;
        const len = Math.hypot(bd.ring[0] - mx, bd.ring[1] - my);
        ox = ((bd.ring[0] - mx) / len) * 0.17;
        oy = ((bd.ring[1] - my) / len) * 0.17;
        const [a1, b1, a2, b2] = shorten(x1 + ox, y1 + oy, x2 + ox, y2 + oy, 0.16, 0.16);
        lines.push({ x1: a1, y1: b1, x2: a2, y2: b2, key: `d${i}`, thin: true });
      } else {
        const len = Math.hypot(x2 - x1, y2 - y1);
        const nx = -(y2 - y1) / len;
        const ny = (x2 - x1) / len;
        const sgn = bd.double === 'left' ? 1 : -1;
        ox = nx * 0.15 * sgn;
        oy = ny * 0.15 * sgn;
        lines.push({ x1: x1 + ox, y1: y1 + oy, x2: x2 + ox, y2: y2 + oy, key: `d${i}`, thin: true });
      }
    }
  });

  return (
    <svg
      viewBox={`${minX * S} ${minY * S} ${w * S} ${h * S}`}
      className={className}
      role="img"
      aria-labelledby={`${id}-t`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <title id={`${id}-t`}>{`Formule topologique de la molécule : ${title}`}</title>
      {lines.map((l, i) => (
        <motion.line
          key={l.key}
          x1={l.x1 * S}
          y1={l.y1 * S}
          x2={l.x2 * S}
          y2={l.y2 * S}
          strokeWidth={l.thin ? strokeWidth * 0.8 : strokeWidth}
          initial={draw ? { pathLength: 0, opacity: 0 } : false}
          whileInView={draw ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.05 * i, ease: EASE }}
        />
      ))}
      {atoms.map((a, i) =>
        a.label ? (
          <motion.text
            key={`a${i}`}
            x={a.x * S}
            y={a.y * S}
            dy="0.35em"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize={S * 0.42}
            fontWeight={700}
            fontFamily="var(--font-manrope), system-ui, sans-serif"
            initial={draw ? { opacity: 0 } : false}
            whileInView={draw ? { opacity: 1 } : undefined}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.05 * lines.length }}
          >
            {a.label}
          </motion.text>
        ) : (
          <circle key={`a${i}`} cx={a.x * S} cy={a.y * S} r={S * 0.06} fill="currentColor" stroke="none" opacity={0.55} />
        ),
      )}
      {showName && (
        <text
          x={(minX + w / 2) * S}
          y={(minY + h - 0.25) * S}
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize={S * 0.34}
          fontWeight={700}
          letterSpacing="0.18em"
          fontFamily="var(--font-manrope), system-ui, sans-serif"
          opacity={0.8}
        >
          {title.toUpperCase()}
        </text>
      )}
    </svg>
  );
}
