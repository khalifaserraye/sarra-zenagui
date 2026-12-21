'use client';

import {
  Boxes,
  ClipboardCheck,
  Droplets,
  FlaskConical,
  HeartHandshake,
  Leaf,
  MessageCircleHeart,
  Pill,
  Sparkles,
  Syringe,
  TestTubeDiagonal,
  TestTubes,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { expertises } from '@/content/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Braille } from '@/components/ui/Braille';
import { CrossMark } from '@/components/ui/CrossMark';
import { PillField } from '@/components/illustrations/Pills';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

const ICONS: Record<string, LucideIcon> = {
  conseil: MessageCircleHeart,
  delivrance: Pill,
  ordonnances: ClipboardCheck,
  accompagnement: HeartHandshake,
  dermo: Sparkles,
  phyto: Leaf,
  aroma: Droplets,
  vaccination: Syringe,
  trod: TestTubeDiagonal,
  tests: TestTubes,
  stocks: Boxes,
  preparations: FlaskConical,
};

type Group = (typeof expertises)[number]['group'];

/** Chaque famille a ses couleurs de boîte : bandeau principal + filet secondaire. */
const GROUP_STYLE: Record<Group, { chip: string; icon: string; band: string; stripe: string; motif: React.ReactNode; label: string }> = {
  Dispensation: {
    label: 'Dispensation',
    band: 'bg-ink',
    stripe: 'bg-cross',
    chip: 'bg-ink text-mint',
    icon: 'bg-ink text-mint',
    motif: (
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <polygon points="60,10 103,35 103,85 60,110 17,85 17,35" />
        <polygon points="60,26 89,43 89,77 60,94 31,77 31,43" />
      </g>
    ),
  },
  Conseil: {
    label: 'Conseil',
    band: 'bg-teal',
    stripe: 'bg-mint',
    chip: 'bg-sage-100 text-forest',
    icon: 'bg-sage-100 text-teal-ink',
    motif: (
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M20 100 C 30 50, 70 20, 105 15 C 100 55, 70 95, 20 100 Z" />
        <path d="M20 100 C 50 70, 75 45, 105 15 M45 75 L40 55 M60 60 L58 40 M70 70 L88 66 M55 82 L72 84" />
      </g>
    ),
  },
  Prévention: {
    label: 'Prévention',
    band: 'bg-cross',
    stripe: 'bg-ink',
    chip: 'bg-glow/25 text-forest',
    icon: 'bg-glow/25 text-forest',
    motif: (
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="60" cy="60" r="46" />
        <circle cx="60" cy="60" r="30" strokeDasharray="3 5" />
        <path d="M60 40 V80 M40 60 H80" strokeLinecap="round" />
      </g>
    ),
  },
  Gestion: {
    label: 'Gestion',
    band: 'bg-[#bfae8e]',
    stripe: 'bg-teal',
    chip: 'bg-sand text-ink',
    icon: 'bg-sand text-ink',
    motif: (
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="18" y="18" width="38" height="38" rx="6" />
        <rect x="64" y="18" width="38" height="38" rx="6" />
        <rect x="18" y="64" width="38" height="38" rx="6" />
        <rect x="64" y="64" width="38" height="38" rx="6" strokeDasharray="3 5" />
      </g>
    ),
  },
};

export function Expertise() {
  const groups = Object.keys(GROUP_STYLE) as Group[];
  return (
    <section id="expertises" aria-labelledby="expertises-title" className="relative overflow-hidden bg-cream/50 py-24 sm:py-32">
      {/* gélules et comprimés flottants (décor) */}
      <PillField
        className="-z-0 opacity-50"
        pills={[
          { kind: 'capsule', className: '-left-12 top-28 w-44', rotate: 35 },
          { kind: 'tablet', className: '-right-6 top-[46%] w-28' },
          { kind: 'softgel', className: 'bottom-14 left-[36%] w-24', fill: 'var(--color-sand)' },
          { kind: 'capsule', className: 'right-[18%] top-16 hidden w-24 lg:block', rotate: -20, a: 'var(--color-cross)', b: '#f3eee4' },
        ]}
      />

      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            id="expertises-title"
            index="03"
            eyebrow="Expertises"
            title={
              <>
                Au comptoir, <em className="text-teal-ink">au service des patients.</em>
              </>
            }
            intro="Les compétences que j’exerce en officine, de la délivrance à la gestion, en passant par le conseil et la prévention."
          />
          <ul className="flex flex-wrap gap-2" aria-label="Familles de compétences">
            {groups.map((g) => (
              <li key={g} className={cn('rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em]', GROUP_STYLE[g].chip)}>
                {g} · {expertises.filter((e) => e.group === g).length}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {expertises.map((x, i) => (
            <ExpertiseCard key={x.id} item={x} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ExpertiseCard({ item, index }: { item: (typeof expertises)[number]; index: number }) {
  const Icon = ICONS[item.id] ?? Pill;
  const style = GROUP_STYLE[item.group];

  // Halo lumineux qui suit le pointeur (variables CSS, sans re-rendu React)
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.07, ease: EASE }}
      className="[perspective:1000px]"
    >
      {/* boîte de médicament */}
      <article
        onPointerMove={onMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-[0.9rem] border border-ink/10 bg-white shadow-[6px_6px_0_0_rgba(15,46,39,0.07)] transition-[transform,box-shadow] duration-500 ease-out-expo hover:[transform:translateY(-6px)_rotateY(-7deg)_rotateX(3deg)] hover:shadow-[12px_14px_0_0_rgba(15,46,39,0.07),0_34px_70px_-40px_rgba(15,46,39,0.55)]"
      >
        <div className={cn('h-3', style.band)} aria-hidden="true" />
        <div className={cn('h-1 w-2/3', style.stripe)} aria-hidden="true" />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: 'radial-gradient(260px circle at var(--x, 50%) var(--y, 0%), rgba(79,224,194,0.14), transparent 65%)' }}
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-8 -right-8 size-32 text-teal/[0.1] transition-all duration-700 ease-out-expo group-hover:rotate-12 group-hover:scale-110 group-hover:text-teal/20"
          aria-hidden="true"
        >
          {style.motif}
        </svg>

        <div className="relative flex flex-1 flex-col p-6 pt-5">
          <div className="flex items-center justify-between gap-3 text-[0.66rem] font-extrabold uppercase tracking-[0.2em] text-muted">
            <span>{style.label}</span>
            <span className="tabular-nums tracking-[0.1em]" aria-hidden="true">
              N° {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <span
            className={cn(
              'mt-5 grid size-12 place-items-center rounded-xl transition-transform duration-500 ease-out-expo group-hover:-rotate-[8deg] group-hover:scale-110',
              style.icon,
            )}
          >
            <Icon className="size-[1.35rem]" strokeWidth={1.7} aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-[1.28rem] font-extrabold leading-tight tracking-[-0.01em] text-ink">{item.title}</h3>
          <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-6">
            <Braille text={item.title} />
            <CrossMark className="size-3.5 shrink-0 text-cross" aria-hidden="true" />
          </div>
        </div>
      </article>
    </motion.li>
  );
}
