import { ArrowUpRight, Award, BookOpen, Globe, GraduationCap, MapPin } from 'lucide-react';
import { education, experiencesBy, formatPeriod } from '@/content/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Helix } from '@/components/illustrations/Helix';
import { MoleculeCanvas } from '@/components/illustrations/MoleculeCanvas';
import { Molecule } from '@/components/illustrations/Molecule';
import { cn } from '@/lib/cn';

const PLACES = [
  { city: 'Montpellier', coord: '43,61° N · 3,88° E', what: 'Faculté de pharmacie, hôpital, Inserm, CNRS' },
  { city: 'Bordeaux', coord: '44,84° N · 0,58° O', what: 'Master 2, CNRS, officine' },
  { city: 'Göteborg', coord: '57,71° N · 11,97° E', what: 'Académie Sahlgrenska' },
  { city: 'Busan', coord: '35,18° N · 129,08° E', what: 'AIESEC, Université nationale' },
  { city: 'Oran', coord: '35,70° N · 0,63° O', what: 'Baccalauréat, GéoPharm' },
  { city: 'Paris et Hauts-de-Seine', coord: '48,86° N · 2,35° E', what: 'Officines' },
];

const EDU_ICONS = { pharmacie: Award, 'master-neuro': GraduationCap, bac: BookOpen } as const;

export function Academic() {
  const research = experiencesBy('recherche-international').sort((a, b) => (a.start < b.start ? 1 : -1));

  return (
    <section id="formation" aria-labelledby="formation-title" className="on-dark relative isolate overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      {/* univers « laboratoire » */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <MoleculeCanvas className="absolute inset-0 size-full opacity-70" density={0.00005} color="143,213,199" accent="79,224,194" />
        <div className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-teal/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 size-[30rem] rounded-full bg-forest blur-3xl" />
        <Helix className="absolute right-[3%] top-24 hidden h-[34rem] w-28 text-mint/60 lg:block" />
      </div>

      <div className="container-x">
        <SectionHeading
          dark
          id="formation-title"
          index="04"
          eyebrow="Formation et recherche"
          title={
            <>
              La science <em className="text-mint">comme socle.</em>
            </>
          }
          intro="Un cursus de docteur en pharmacie, complété par un Master 2 international de neurosciences et par des expériences de recherche en France et en Suède."
        />

        {/* Diplômes */}
        <ol className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {education.map((ed, i) => {
            const Icon = EDU_ICONS[ed.id as keyof typeof EDU_ICONS] ?? GraduationCap;
            const main = ed.id === 'pharmacie';
            return (
              <Reveal as="li" key={ed.id} delay={i * 0.08}>
                <article
                  className={cn(
                    'group relative h-full overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1',
                    main ? 'border-mint/40 bg-gradient-to-br from-forest to-pine' : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.07]',
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className={cn('grid size-12 place-items-center rounded-2xl', main ? 'bg-mint text-ink' : 'bg-white/10 text-mint')}>
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="display text-5xl italic text-white/15">{ed.end.slice(0, 4)}</span>
                  </div>
                  <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-mint">{formatPeriod(ed.start, ed.end, 'long')}</p>
                  <h3 className="display mt-2 text-[1.6rem] font-medium leading-tight">
                    {ed.title}
                    {ed.field && <span className="text-sage-200">, {ed.field.toLowerCase()}</span>}
                  </h3>
                  <p className="mt-3 font-semibold text-sage-200">
                    {[ed.school, ed.institution].filter(Boolean).join(' · ')}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-sage-200/80">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {ed.country ? `${ed.city}, ${ed.country}` : ed.city}
                  </p>
                  {ed.note && <p className="mt-4 rounded-xl bg-white/10 px-3.5 py-2 text-sm font-semibold text-ivory">{ed.note}</p>}
                </article>
              </Reveal>
            );
          })}
        </ol>

        {/* Recherche et international */}
        <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <Reveal>
              <h3 className="display text-4xl font-medium">Expériences scientifiques et internationales</h3>
              <p className="mt-4 max-w-md leading-relaxed text-sage-200">
                Des laboratoires de neurosciences et de biochimie en France et en Suède, et une expérience éducative en Corée du Sud : une école de la
                rigueur, de la méthode et de l’adaptation.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 hidden text-mint/70 sm:block">
              <Molecule name="serotonine" className="w-60" showName />
            </Reveal>
          </div>

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {research.map((r, i) => (
              <Reveal as="li" key={r.id} delay={i * 0.06} className={i === 0 ? 'sm:col-span-2' : undefined}>
                <a
                  href={`#exp-${r.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-500 hover:border-mint/40 hover:bg-white/[0.08]"
                >
                  <span className="flex items-center justify-between gap-3 text-sm font-bold text-mint">
                    {formatPeriod(r.start, r.end, 'long')}
                    <ArrowUpRight className="size-4 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span className="mt-3 text-lg font-bold leading-snug">{r.organization}</span>
                  <span className="mt-1 text-sm font-semibold text-sage-200">
                    {[r.organizationDetail, r.role ?? r.contract].filter(Boolean).join(' · ')}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm text-sage-200/90">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {r.country ? `${r.city}, ${r.country}` : r.city}
                  </span>
                  <span className="sr-only"> — voir le détail dans le parcours</span>
                </a>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Lieux */}
        <Reveal className="mt-24">
          <h3 className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.22em] text-mint">
            <Globe className="size-4" aria-hidden="true" /> Les lieux du parcours
          </h3>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {PLACES.map((p) => (
              <li key={p.city} className="bg-ink/95 p-6 transition-colors duration-500 hover:bg-forest">
                <p className="font-mono text-xs tracking-wider text-mint/90">{p.coord}</p>
                <p className="display mt-2 text-2xl">{p.city}</p>
                <p className="mt-1 text-sm text-sage-200">{p.what}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
