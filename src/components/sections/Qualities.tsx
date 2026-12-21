import { Ear, HeartPulse, Lightbulb, ListChecks, Rocket, Shuffle, Target, Users, type LucideIcon } from 'lucide-react';
import { qualities } from '@/content/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const ICONS: LucideIcon[] = [Users, Shuffle, Lightbulb, Rocket, ListChecks, Target, Ear, HeartPulse];

/** Savoir-être présentés comme des gélules qui s'ouvrent au survol. */
export function Qualities() {
  return (
    <section id="qualites" aria-labelledby="qualites-title" className="relative overflow-hidden bg-sage-50 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="qualites-title"
          index="06"
          eyebrow="Savoir-être"
          align="center"
          title={
            <>
              Ce que j’apporte <em className="text-teal-ink">à une équipe officinale.</em>
            </>
          }
        />
        <ul className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {qualities.map((q, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal as="li" key={q.title} delay={(i % 4) * 0.07}>
                <div className="group">
                  {/* gélule */}
                  <div className="relative flex h-16 items-stretch" aria-hidden="true">
                    <span className="flex w-[42%] items-center justify-center rounded-l-full bg-ink text-mint shadow-[inset_-6px_0_10px_-8px_rgba(0,0,0,.5)] transition-transform duration-500 ease-out-expo group-hover:-translate-x-2 group-hover:-rotate-3">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-1 items-center rounded-r-full border border-ink/10 bg-white pl-5 pr-4 shadow-[0_14px_30px_-20px_rgba(15,46,39,0.5)] transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:rotate-2">
                      <span className="size-2 rounded-full bg-glow" />
                      <span className="ml-2 size-1.5 rounded-full bg-sage" />
                      <span className="ml-1.5 size-1 rounded-full bg-sage-200" />
                    </span>
                  </div>
                  <h3 className="display mt-5 text-[1.4rem] font-medium text-ink">{q.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{q.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
