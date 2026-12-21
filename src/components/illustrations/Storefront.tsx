'use client';

import { motion } from 'motion/react';
import { EASE } from '@/lib/motion';
import { PharmacyCross } from './PharmacyCross';

/**
 * Façade d'officine en trait (SVG), qui se dessine à l'apparition.
 * L'enseigne lumineuse est la croix à LED animée, posée par-dessus le dessin.
 */
const W = 520;
const H = 400;
const GROUND = 372;

const rect = (x: number, y: number, w: number, h: number, r = 0) =>
  r
    ? `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
    : `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

type Item = { kind: 'box' | 'bottle' | 'jar' | 'tube'; w: number; h: number; tone?: 'white' | 'mint' | 'sand' | 'cross' };

// rayonnages : 3 étagères par vitrine
const SHELVES_LEFT: Item[][] = [
  [{ kind: 'box', w: 20, h: 26, tone: 'mint' }, { kind: 'box', w: 16, h: 19 }, { kind: 'bottle', w: 14, h: 28, tone: 'sand' }, { kind: 'box', w: 24, h: 17, tone: 'cross' }, { kind: 'jar', w: 22, h: 19 }, { kind: 'box', w: 14, h: 24, tone: 'mint' }],
  [{ kind: 'bottle', w: 13, h: 26 }, { kind: 'bottle', w: 13, h: 22, tone: 'mint' }, { kind: 'box', w: 26, h: 20, tone: 'sand' }, { kind: 'box', w: 18, h: 26 }, { kind: 'tube', w: 10, h: 24, tone: 'mint' }, { kind: 'jar', w: 20, h: 16, tone: 'sand' }],
  [{ kind: 'box', w: 30, h: 22 }, { kind: 'jar', w: 24, h: 18, tone: 'mint' }, { kind: 'box', w: 18, h: 26, tone: 'cross' }, { kind: 'bottle', w: 14, h: 27 }, { kind: 'box', w: 18, h: 18, tone: 'sand' }],
];
const SHELVES_RIGHT: Item[][] = [
  [{ kind: 'jar', w: 22, h: 18, tone: 'sand' }, { kind: 'box', w: 18, h: 25 }, { kind: 'box', w: 22, h: 19, tone: 'mint' }, { kind: 'bottle', w: 14, h: 28 }, { kind: 'box', w: 16, h: 22, tone: 'cross' }, { kind: 'tube', w: 10, h: 22 }],
  [{ kind: 'box', w: 26, h: 24, tone: 'mint' }, { kind: 'bottle', w: 13, h: 26, tone: 'sand' }, { kind: 'jar', w: 22, h: 17 }, { kind: 'box', w: 18, h: 21 }, { kind: 'box', w: 16, h: 26, tone: 'mint' }],
  [{ kind: 'bottle', w: 14, h: 25 }, { kind: 'box', w: 24, h: 20, tone: 'cross' }, { kind: 'box', w: 20, h: 26 }, { kind: 'jar', w: 22, h: 18, tone: 'mint' }, { kind: 'tube', w: 10, h: 23, tone: 'sand' }],
];

const TONE: Record<NonNullable<Item['tone']>, string> = {
  white: '#ffffff',
  mint: 'rgba(143,213,199,0.55)',
  sand: 'rgba(233,225,211,0.95)',
  cross: 'rgba(23,169,86,0.28)',
};

function itemPath(it: Item, x: number, base: number) {
  const y = base - it.h;
  switch (it.kind) {
    case 'box':
      return { body: rect(x, y, it.w, it.h, 1.5), detail: `M${x + 3} ${y + it.h * 0.38}H${x + it.w - 3}` };
    case 'bottle': {
      const neck = it.w * 0.42;
      const nx = x + (it.w - neck) / 2;
      return {
        body: `M${x} ${base - 3}V${y + 10}Q${x} ${y + 6} ${nx} ${y + 6}V${y + 2}H${nx + neck}V${y + 6}Q${x + it.w} ${y + 6} ${x + it.w} ${y + 10}V${base - 3}Q${x + it.w} ${base} ${x + it.w - 3} ${base}H${x + 3}Q${x} ${base} ${x} ${base - 3}Z`,
        detail: rect(x + 2, y + 13, it.w - 4, 7),
      };
    }
    case 'jar':
      return { body: rect(x, y + 5, it.w, it.h - 5, 4), detail: rect(x + 2, y, it.w - 4, 5, 1.5) };
    case 'tube':
      return { body: `M${x} ${base}V${y + 6}Q${x} ${y} ${x + it.w / 2} ${y}Q${x + it.w} ${y} ${x + it.w} ${y + 6}V${base}Z`, detail: `M${x + 2} ${base - 5}H${x + it.w - 2}` };
  }
}

function Shelves({ x, w, shelves, delay }: { x: number; w: number; shelves: Item[][]; delay: number }) {
  const bases = [234, 272, 310];
  return (
    <g>
      {shelves.map((row, r) => {
        let cx = x + 7;
        return (
          <g key={r}>
            {row.map((it, i) => {
              const p = itemPath(it, cx, bases[r]);
              cx += it.w + 4;
              if (cx > x + w - 4) return null;
              return (
                <motion.g
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: delay + r * 0.18 + i * 0.05, ease: EASE }}
                >
                  <path d={p.body} fill={TONE[it.tone ?? 'white']} stroke="currentColor" strokeWidth="1.2" />
                  <path d={p.detail} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
                </motion.g>
              );
            })}
            <Stroke d={`M${x + 4} ${bases[r] + 0.5}H${x + w - 4}`} delay={delay - 0.2 + r * 0.1} width={2} />
          </g>
        );
      })}
    </g>
  );
}

function Stroke({ d, delay = 0, width = 2, fill = 'none', duration = 1.1 }: { d: string; delay?: number; width?: number; fill?: string; duration?: number }) {
  return (
    <motion.path
      d={d}
      fill={fill}
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: EASE }}
    />
  );
}

function Fill({ d, fill, delay = 0 }: { d: string; fill: string; delay?: number }) {
  return (
    <motion.path
      d={d}
      fill={fill}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay }}
    />
  );
}

export function Storefront({ className }: { className?: string }) {
  // store à rayures : 12 lés, festons en bas
  const stripes = Array.from({ length: 12 }, (_, i) => {
    const t0 = 60 + (400 / 12) * i;
    const t1 = 60 + (400 / 12) * (i + 1);
    const b0 = 44 + 36 * i;
    const b1 = 44 + 36 * (i + 1);
    return { d: `M${t0} 146L${t1} 146L${b1} 170A18 10 0 0 1 ${b0} 170Z`, on: i % 2 === 0 };
  });

  return (
    <div className={className}>
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" role="img" aria-labelledby="storefront-title">
          <title id="storefront-title">Façade d’une officine avec sa croix verte lumineuse</title>

          {/* façade */}
          <Fill d={rect(40, 64, 440, GROUND - 64)} fill="rgba(255,255,255,0.55)" delay={0.1} />
          <Stroke d={rect(40, 64, 440, GROUND - 64)} delay={0} duration={1.6} />
          <Fill d={rect(28, 50, 464, 16, 3)} fill="rgba(143,213,199,0.25)" delay={0.3} />
          <Stroke d={rect(28, 50, 464, 16, 3)} delay={0.2} />
          <Stroke d={`M8 ${GROUND}H512`} delay={0} width={2.2} />

          {/* enseigne */}
          <Fill d={rect(150, 86, 300, 48, 6)} fill="#0f2e27" delay={0.5} />
          <motion.text
            x="300"
            y="118"
            textAnchor="middle"
            fill="#faf8f3"
            fontSize="26"
            fontWeight="600"
            letterSpacing="7"
            fontFamily="var(--font-fraunces), Georgia, serif"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            PHARMACIE
          </motion.text>

          {/* store */}
          {stripes.map((s, i) => (
            <Fill key={i} d={s.d} fill={s.on ? 'rgba(47,132,120,0.28)' : 'rgba(255,255,255,0.85)'} delay={0.6 + i * 0.03} />
          ))}
          <Stroke d={`M60 146H460L476 170${stripes.map((_, i) => `A18 10 0 0 1 ${476 - 36 * (i + 1)} 170`).join('')}Z`} delay={0.5} width={1.6} />

          {/* vitrines */}
          {[64, 314].map((x, i) => (
            <g key={x}>
              <Fill d={rect(x, 196, 142, 144, 4)} fill="rgba(143,213,199,0.14)" delay={0.7} />
              <Stroke d={rect(x, 196, 142, 144, 4)} delay={0.6 + i * 0.1} />
              <Stroke d={`M${x - 8} 346H${x + 150}`} delay={0.8} width={2.4} />
              <Shelves x={x} w={142} shelves={i === 0 ? SHELVES_LEFT : SHELVES_RIGHT} delay={1.1 + i * 0.15} />
              {/* reflet */}
              <path d={`M${x + 110} 204L${x + 132} 204L${x + 92} 330L${x + 70} 330Z`} fill="#fff" opacity="0.18" />
            </g>
          ))}

          {/* porte */}
          <Fill d={rect(226, 196, 68, GROUND - 196, 3)} fill="rgba(255,255,255,0.7)" delay={0.7} />
          <Stroke d={rect(226, 196, 68, GROUND - 196, 3)} delay={0.6} />
          <Fill d={rect(236, 208, 48, 96, 4)} fill="rgba(143,213,199,0.22)" delay={0.8} />
          <Stroke d={rect(236, 208, 48, 96, 4)} delay={0.7} width={1.6} />
          <motion.path
            d="M256.5 236h7v8h8v7h-8v8h-7v-8h-8v-7h8z"
            fill="var(--color-cross)"
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 1.4, ease: EASE }}
            style={{ transformOrigin: '260px 247.5px' }}
          />
          {/* pancarte « Ouvert » */}
          <Stroke d="M243 280L260 268L277 280" delay={1.3} width={1} />
          <Fill d={rect(239, 280, 42, 16, 2.5)} fill="#0f2e27" delay={1.5} />
          <motion.text
            x="260"
            y="291.6"
            textAnchor="middle"
            fill="#4cf59a"
            fontSize="9.5"
            fontWeight="800"
            letterSpacing="0.6"
            fontFamily="var(--font-manrope), sans-serif"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 1.6 }}
          >
            OUVERT
          </motion.text>
          <Stroke d="M282 322a3 3 0 1 0 0.01 0" delay={1.2} width={1.6} />

          {/* plantes (phytothérapie) */}
          {[208, 297].map((x, i) => (
            <g key={x}>
              <Fill d={`M${x} 354H${x + 15}L${x + 13} ${GROUND}H${x + 2}Z`} fill="rgba(233,225,211,1)" delay={1.4} />
              <Stroke d={`M${x} 354H${x + 15}L${x + 13} ${GROUND}H${x + 2}Z`} delay={1.3 + i * 0.1} width={1.4} />
              <Stroke
                d={`M${x + 7.5} 354C${x + 7} 344 ${x + 3} 338 ${x - 3} 334M${x + 7.5} 354C${x + 8} 342 ${x + 13} 336 ${x + 19} 333M${x + 7.5} 352C${x + 7.5} 343 ${x + 7.5} 336 ${x + 7.5} 328`}
                delay={1.5 + i * 0.1}
                width={1.4}
              />
            </g>
          ))}
        </svg>

        {/* enseigne lumineuse à LED, posée sur le dessin (11,9 % = 62/520, 18,5 % = 74/400) */}
        <div className="absolute" style={{ left: '11.9%', top: '18.5%', width: '13.9%' }}>
          <PharmacyCross arm={4} className="drop-shadow-[0_0_16px_rgba(60,240,138,0.55)]" />
        </div>
      </div>
    </div>
  );
}
