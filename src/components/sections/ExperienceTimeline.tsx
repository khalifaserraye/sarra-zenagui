'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Check, MapPin, Microscope, Hospital } from 'lucide-react';
import { CrossMark } from '@/components/ui/CrossMark';
import {
  categoryLabels,
  experiencesBy,
  formatPeriod,
  officineSharedMissions,
  type Category,
  type Experience,
} from '@/content/profile';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

type Filter = 'all' | Category;

const GROUPS: { id: Category; icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>; span: string; text: string }[] = [
  {
    id: 'officine',
    icon: CrossMark,
    span: '2017 → aujourd’hui',
    text: 'Du stage de 2017 au CDI actuel : six officines à Montpellier, Nanterre, Bordeaux, Paris, Saint-Cloud et Neuilly-sur-Seine.',
  },
  {
    id: 'hopital-industrie',
    icon: Hospital,
    span: '2018 → 2020',
    text: 'Le soin en psychiatrie d’urgence et la qualité pharmaceutique en milieu industriel.',
  },
  {
    id: 'recherche-international',
    icon: Microscope,
    span: '2018 → 2021',
    text: 'Neurosciences, biochimie et pédagogie, en France, en Suède et en Corée du Sud.',
  },
];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Tout le parcours' },
  { id: 'officine', label: 'Officine' },
  { id: 'hopital-industrie', label: 'Hôpital et industrie' },
  { id: 'recherche-international', label: 'Recherche et international' },
];

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = GROUPS.filter((g) => filter === 'all' || g.id === filter);

  return (
    <div>
      <div role="group" aria-label="Filtrer les expériences" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              'relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-300',
              filter === f.id ? 'text-ivory' : 'bg-white/60 text-ink/75 ring-1 ring-ink/10 hover:text-ink hover:ring-teal/40',
            )}
          >
            {filter === f.id && (
              <motion.span layoutId="exp-filter" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
            )}
            <span className="relative">{f.label}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filter === 'all' ? 'Toutes les expériences sont affichées.' : `Expériences affichées : ${categoryLabels[filter]}.`}
      </p>

      <div className="mt-14 space-y-24">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((g) => (
            <motion.div
              key={g.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Group group={g} items={experiencesBy(g.id).sort((a, b) => (a.start < b.start ? 1 : -1))} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Group({ group, items }: { group: (typeof GROUPS)[number]; items: Experience[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const Icon = group.icon;

  return (
    <section aria-labelledby={`group-${group.id}`} className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <span className="grid size-14 place-items-center rounded-2xl bg-ink text-mint">
          <Icon className={cn('size-6', group.id === 'officine' && 'text-cross-glow')} aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-ink">{group.span}</p>
        <h3 id={`group-${group.id}`} className="display mt-2 text-4xl font-medium text-ink">
          {categoryLabels[group.id]}
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted">{group.text}</p>

        {group.id === 'officine' && officineSharedMissions.length > 0 && (
          <div id="missions-officine" className="mt-8 scroll-mt-28 rounded-[1.75rem] border border-ink/[0.07] bg-cream/70 p-6 sm:p-7">
            <p className="text-sm font-extrabold text-forest">Missions exercées au cours de ces expériences</p>
            <ul className="mt-4 space-y-3">
              {officineSharedMissions.map((m) => (
                <li key={m} className="flex gap-3 text-[0.95rem] leading-snug text-ink/85">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal/15 text-teal-ink">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ol ref={listRef} className="relative space-y-5 pl-8 sm:pl-12">
        {/* rail + progression liée au défilement */}
        <span className="absolute bottom-2 left-[0.6rem] top-2 w-px bg-ink/10 sm:left-[1.1rem]" aria-hidden="true" />
        <motion.span
          style={{ scaleY: progress }}
          className="absolute bottom-2 left-[0.6rem] top-2 w-px origin-top bg-gradient-to-b from-teal via-glow to-mint sm:left-[1.1rem]"
          aria-hidden="true"
        />
        {items.map((e, i) => (
          <ExperienceCard key={e.id} e={e} index={i} />
        ))}
      </ol>
    </section>
  );
}

function ExperienceCard({ e, index }: { e: Experience; index: number }) {
  const current = e.end === null;
  const place = e.country ? `${e.city}, ${e.country}` : e.city;
  const title = e.role ?? e.organization;
  const subtitle = e.role
    ? `${e.organization}${e.organizationDetail ? ` — ${e.organizationDetail}` : ''}`
    : e.organizationDetail;

  return (
    <motion.li
      id={`exp-${e.id}`}
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: Math.min(index * 0.04, 0.2), ease: EASE }}
      className="group relative scroll-mt-32"
    >
      {/* nœud */}
      <span
        className={cn(
          'absolute -left-8 top-8 grid size-[1.3rem] -translate-x-[0.03rem] place-items-center rounded-full border-2 bg-ivory transition-colors duration-500 sm:-left-12 sm:size-[2.3rem] sm:translate-x-0',
          current ? 'border-teal' : 'border-sage-200 group-hover:border-teal',
        )}
        aria-hidden="true"
      >
        {e.category === 'officine' ? (
          <CrossMark className={cn('size-2.5 sm:size-3.5', current ? 'text-cross' : 'text-sage group-hover:text-cross')} />
        ) : (
          <span className={cn('size-1.5 rounded-full sm:size-2.5', current ? 'bg-glow' : 'bg-sage group-hover:bg-teal')} />
        )}
        {current && <span className="absolute inset-0 animate-pulse-ring rounded-full border border-glow" />}
      </span>

      <article
        tabIndex={-1}
        data-focus-target
        className="rounded-[1.75rem] border border-ink/[0.07] bg-white/75 p-6 shadow-[0_1px_0_rgba(255,255,255,.8)_inset] transition-all duration-500 ease-out-expo outline-none group-hover:-translate-y-0.5 group-hover:border-teal/25 group-hover:bg-white group-hover:shadow-[0_28px_60px_-38px_rgba(15,46,39,0.5)] group-data-[highlight=true]:border-glow group-data-[highlight=true]:shadow-[0_0_0_4px_rgba(79,224,194,0.25)] sm:p-7"
      >
        <div className="flex flex-wrap items-center gap-2 text-[0.78rem] font-bold">
          <span className="text-teal-ink">{formatPeriod(e.start, e.end, 'long')}</span>
          {e.contract && <span className="rounded-full bg-sage-100 px-2.5 py-0.5 text-forest">{e.contract}</span>}
          {current && <span className="rounded-full bg-ink px-2.5 py-0.5 text-mint">Poste actuel</span>}
        </div>
        <h4 className="display mt-3 text-[1.5rem] font-medium leading-tight text-ink">{title}</h4>
        {subtitle && <p className="mt-1 font-semibold text-ink/75">{subtitle}</p>}
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
          <MapPin className="size-3.5" aria-hidden="true" />
          {place}
        </p>
        {e.context && <p className="mt-4 leading-relaxed text-ink/80">{e.context}</p>}
        {e.missions && e.missions.length > 0 && (
          <ul className="mt-4 space-y-2">
            {e.missions.map((m) => (
              <li key={m} className="flex gap-2.5 text-[0.95rem] text-ink/85">
                <Check className="mt-1 size-3.5 shrink-0 text-teal-ink" strokeWidth={3} aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>
        )}
        {e.tags && e.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Compétences mobilisées">
            {e.tags.map((t) => (
              <li key={t} className="rounded-full border border-teal/20 bg-sage-50 px-3 py-1 text-xs font-bold text-forest">
                {t}
              </li>
            ))}
          </ul>
        )}
        {e.category === 'officine' && !e.missions?.length && (
          <a href="#missions-officine" className="mt-4 inline-block text-xs font-bold text-teal-ink underline decoration-teal/30 underline-offset-4 hover:decoration-teal">
            Compétences mobilisées : missions exercées en officine
          </a>
        )}
      </article>
    </motion.li>
  );
}
