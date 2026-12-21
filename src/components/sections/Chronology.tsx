'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { education, experiences, formatPeriod, type YearMonth } from '@/content/profile';
import { EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

type Bar = { id: string; label: string; period: string; start: YearMonth; end: YearMonth | null; target?: string; tone: string };

const FROM = 2014;

/**
 * Frise du parcours : toutes les expériences sur un même axe de temps.
 * Répond à l'annotation « Réorganiser la chronologie » : en un coup d'œil, on voit que la période
 * 2019-2022 correspond à l'hôpital, à la recherche et au Master 2.
 * Chaque segment est un bouton : il fait défiler jusqu'à la fiche détaillée.
 */
export function Chronology({ nowYM }: { nowYM: YearMonth }) {
  const TO = Number(nowYM.slice(0, 4)) + 1;
  const [hover, setHover] = useState<string | null>(null);

  const toPct = (ym: YearMonth | null, endOfMonth = false) => {
    const [y, m] = (ym ?? nowYM).split('-').map(Number);
    const v = y + (m - 1 + (endOfMonth ? 1 : 0)) / 12;
    return ((v - FROM) / (TO - FROM)) * 100;
  };

  const lanes: { label: string; bars: Bar[] }[] = [
    {
      label: 'Formation',
      bars: education
        .filter((e) => e.id !== 'bac')
        .map((e) => ({
          id: e.id,
          label: e.title,
          period: formatPeriod(e.start, e.end),
          start: e.start,
          end: e.end,
          target: 'formation',
          tone: e.id === 'pharmacie' ? 'bg-sage' : 'bg-forest',
        })),
    },
    {
      label: 'Officine',
      bars: experiences
        .filter((e) => e.category === 'officine')
        .map((e) => ({ id: e.id, label: `${e.organization} (${e.contract})`, period: formatPeriod(e.start, e.end), start: e.start, end: e.end, tone: 'bg-ink' })),
    },
    {
      label: 'Hôpital et industrie',
      bars: experiences
        .filter((e) => e.category === 'hopital-industrie')
        .map((e) => ({ id: e.id, label: e.organization, period: formatPeriod(e.start, e.end), start: e.start, end: e.end, tone: 'bg-teal' })),
    },
    {
      label: 'Recherche et international',
      bars: experiences
        .filter((e) => e.category === 'recherche-international')
        .map((e) => ({
          id: e.id,
          label: `${e.organization}${e.organizationDetail ? ` (${e.organizationDetail})` : ''}`,
          period: formatPeriod(e.start, e.end),
          start: e.start,
          end: e.end,
          tone: 'bg-mint',
        })),
    },
  ];

  const years = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i);

  const go = (b: Bar) => {
    const el = document.getElementById(b.target ?? `exp-${b.id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    el.dataset.highlight = 'true';
    window.setTimeout(() => delete el.dataset.highlight, 2200);
    const focusable = el.querySelector<HTMLElement>('[data-focus-target]') ?? el;
    focusable.focus({ preventScroll: true });
  };

  return (
    <figure className="rounded-[2rem] border border-ink/[0.07] bg-white/70 p-5 shadow-[0_30px_80px_-50px_rgba(15,46,39,0.4)] backdrop-blur sm:p-8">
      <figcaption className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <span>
          <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-teal-ink">Frise chronologique</span>
          <span className="display mt-1 block text-2xl text-ink">Le parcours en un coup d’œil</span>
        </span>
        <span className="text-sm text-muted">Sélectionnez un segment pour ouvrir l’expérience correspondante.</span>
      </figcaption>

      <div className="-mx-5 overflow-x-auto px-5 pb-2 [--lw:6.25rem] sm:mx-0 sm:px-0 sm:[--lw:9.5rem]">
        <div className="relative min-w-[38rem] sm:min-w-[44rem]">
          {/* grille des années */}
          <div className="pointer-events-none absolute inset-y-0 left-[calc(var(--lw)+1rem)] right-0" aria-hidden="true">
            {years.map((y) => (
              <span key={y} className="absolute inset-y-0 w-px bg-ink/[0.06]" style={{ left: `${((y - FROM) / (TO - FROM)) * 100}%` }} />
            ))}
          </div>

          <ul className="relative space-y-3">
            {lanes.map((lane, li) => (
              <li key={lane.label} className="flex items-center gap-4">
                <span className="w-[var(--lw)] shrink-0 text-right text-[0.72rem] font-bold leading-tight text-ink/80 sm:text-[0.8rem]">{lane.label}</span>
                <ul className="relative h-7 flex-1 rounded-full bg-sage-50" aria-label={lane.label}>
                  {lane.bars.map((b, bi) => {
                    const left = toPct(b.start);
                    const width = Math.max(toPct(b.end ?? nowYM, true) - left, 0.9);
                    const active = hover === b.id;
                    return (
                      <li key={b.id} className="absolute inset-y-0" style={{ left: `${left}%`, width: `${width}%` }}>
                        <motion.button
                          type="button"
                          onClick={() => go(b)}
                          onMouseEnter={() => setHover(b.id)}
                          onMouseLeave={() => setHover(null)}
                          onFocus={() => setHover(b.id)}
                          onBlur={() => setHover(null)}
                          aria-label={`${b.label}, ${b.period}`}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1, delay: 0.15 * li + 0.05 * bi, ease: EASE }}
                          className={cn(
                            'absolute inset-y-1 left-0 right-0 min-w-2 origin-left rounded-full transition-[box-shadow,filter] duration-300',
                            b.tone,
                            active && 'shadow-[0_0_0_3px_var(--color-ivory),0_0_0_5px_var(--color-glow)] brightness-110',
                          )}
                        />
                        {active && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-max max-w-[16rem] -translate-x-1/2 rounded-xl bg-ink px-3.5 py-2 text-center text-xs font-semibold text-ivory shadow-xl"
                          >
                            {b.label}
                            <span className="mt-0.5 block font-bold text-mint">{b.period}</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>

          <div className="relative ml-[calc(var(--lw)+1rem)] mt-3 h-5" aria-hidden="true">
            {years.slice(0, -1).map((y) => (
              <span
                key={y}
                className={cn('absolute -translate-x-1/2 text-[0.7rem] font-bold tabular-nums text-muted', y % 2 !== 0 && 'hidden sm:block')}
                style={{ left: `${((y + 0.5 - FROM) / (TO - FROM)) * 100}%` }}
              >
                {y}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-muted sm:hidden">
        <span aria-hidden="true">↔</span> Faites glisser la frise horizontalement.
      </p>
    </figure>
  );
}
