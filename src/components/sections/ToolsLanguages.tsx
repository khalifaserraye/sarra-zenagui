import { MonitorCheck } from 'lucide-react';
import { languages, software } from '@/content/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ToolsLanguages() {
  return (
    <section id="outils" aria-labelledby="outils-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="outils-title"
          index="05"
          eyebrow="Outils et langues"
          title={
            <>
              Opérationnelle sur les logiciels, <em className="text-teal-ink">à l’aise avec chaque patient.</em>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
          {/* Logiciels */}
          <div>
            <Reveal>
              <h3 className="flex items-center gap-3 text-xl font-extrabold text-ink">
                <MonitorCheck className="size-5 text-teal-ink" aria-hidden="true" /> Logiciels de gestion officinale
              </h3>
              <p className="mt-2 max-w-md text-muted">Trois logiciels utilisés au fil de mes expériences en officine.</p>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {software.map((s, i) => (
                <Reveal as="li" key={s} delay={i * 0.08}>
                  <div className="group relative flex h-full flex-col items-start overflow-hidden rounded-[1.5rem] border border-ink/[0.07] bg-white/70 p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-teal/30 hover:bg-white">
                    <svg viewBox="0 0 48 48" className="size-14 text-forest transition-transform duration-700 ease-out-expo group-hover:rotate-[30deg]" aria-hidden="true">
                      <polygon points="24,3 42.2,13.5 42.2,34.5 24,45 5.8,34.5 5.8,13.5" fill="var(--color-sage-100)" stroke="currentColor" strokeWidth="1.4" />
                      <text x="24" y="30" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor" fontFamily="var(--font-fraunces), serif" className="transition-transform">
                        {s[0]}
                      </text>
                    </svg>
                    <p className="display mt-5 text-2xl text-ink">{s}</p>
                    <span className="mt-auto pt-4 text-xs font-bold uppercase tracking-[0.16em] text-muted">Gestion officinale</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Langues */}
          <div>
            <Reveal>
              <h3 className="text-xl font-extrabold text-ink">Langues</h3>
              <p className="mt-2 max-w-md text-muted">Pour accompagner une patientèle variée, dans sa langue quand c’est possible.</p>
            </Reveal>
            <ul className="mt-8 grid grid-cols-2 gap-4">
              {languages.map((l, i) => (
                <Reveal as="li" key={l.name} delay={i * 0.08}>
                  <div className="group relative h-full overflow-hidden rounded-[1.5rem] border border-ink/[0.07] bg-white/70 p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-teal/30 hover:bg-white">
                    <p
                      lang={l.lang}
                      dir={l.dir}
                      className="display relative inline-block rounded-2xl rounded-bl-sm bg-sage-100 px-4 py-2 text-xl italic text-forest transition-colors duration-500 group-hover:bg-ink group-hover:text-mint"
                    >
                      {l.greeting}
                    </p>
                    <p className="mt-5 text-lg font-extrabold text-ink">{l.name}</p>
                    <p className="text-sm font-semibold text-teal-ink">{l.level}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
