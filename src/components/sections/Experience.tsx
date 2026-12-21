import type { YearMonth } from '@/content/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Chronology } from './Chronology';
import { ExperienceTimeline } from './ExperienceTimeline';

/** Mois courant figé au moment du build (évite tout écart d'hydratation). */
function buildMonth(): YearMonth {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` as YearMonth;
}

export function Experience() {
  return (
    <section id="parcours" aria-labelledby="parcours-title" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-gradient-to-b from-sage-50 to-transparent" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading
          id="parcours-title"
          index="02"
          eyebrow="Parcours"
          title={
            <>
              Un parcours lisible, <em className="text-teal-ink">de l’officine au laboratoire.</em>
            </>
          }
          intro="L’officine est le fil conducteur de mon parcours. Entre 2018 et 2021, l’hôpital, l’industrie et la recherche m’ont permis d’approfondir l’analyse clinique et la démarche scientifique."
        />
        <Reveal delay={0.1} className="mt-14">
          <Chronology nowYM={buildMonth()} />
        </Reveal>
        <div className="mt-20">
          <ExperienceTimeline />
        </div>
      </div>
    </section>
  );
}
