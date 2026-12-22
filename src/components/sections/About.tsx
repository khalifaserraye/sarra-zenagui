import { FlaskConical, GraduationCap, Hospital } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Storefront } from '@/components/illustrations/Storefront';
import { CrossMark } from '@/components/ui/CrossMark';

const CHAPTERS = [
  {
    icon: GraduationCap,
    period: '2014 → 2023',
    title: 'La faculté',
    text: 'Faculté de pharmacie de l’Université de Montpellier : Diplôme d’État de docteur en pharmacie.',
  },
  {
    icon: FlaskConical,
    period: '2018 → 2021',
    title: 'Le laboratoire',
    text: 'Recherche à Montpellier, Bordeaux et Göteborg ; Master 2 international de neurosciences.',
  },
  {
    icon: Hospital,
    period: '2019 → 2020',
    title: 'L’hôpital',
    text: 'Urgences psychiatriques et post-psychiatriques à Montpellier : entretiens cliniques avec les patients.',
  },
  {
    icon: CrossMark,
    period: '2017 → 2026',
    title: 'L’officine',
    text: 'Six officines, de Montpellier à Neuilly-sur-Seine, en stage, en CDD puis en CDI.',
  },
];

const KEYWORDS = [
  'Conseil pharmaceutique',
  'Dermocosmétique',
  'Phytothérapie',
  'Aromathérapie',
  'Vaccination',
  'TROD angine',
  'Analyse des ordonnances',
  'Accompagnement des patients',
  'Neurosciences',
];

export function About() {
  return (
    <section id="apropos" aria-labelledby="apropos-title" className="relative overflow-hidden py-24 sm:py-32">
      {/* Bandeau défilant (décoratif : le contenu est repris ailleurs) */}
      <div className="relative -mt-4 mb-24 overflow-hidden border-y border-ink/[0.07] bg-cream/60 py-5" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...KEYWORDS, ...KEYWORDS].map((k, i) => (
            <span key={i} className="display flex items-center gap-10 text-2xl italic text-forest/80">
              {k}
              <svg viewBox="0 0 40 16" className="h-3.5 w-9 -rotate-12">
                <path d="M8 1h12v14H8a7 7 0 0 1 0-14z" fill="var(--color-teal)" />
                <path d="M20 1h12a7 7 0 0 1 0 14H20z" fill="#fff" stroke="var(--color-sage)" strokeWidth="1" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <SectionHeading
              id="apropos-title"
              index="01"
              eyebrow="À propos"
              title={
                <>
                  Entre science et soin, <em className="text-teal-ink">une même exigence.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="mt-12 text-teal">
              <Storefront className="w-full max-w-[34rem]" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-muted">L’officine, au cœur de mon parcours</p>
            </Reveal>
          </div>

          <div className="space-y-6 text-[1.075rem] leading-[1.8] text-ink/85">
            <Reveal>
              <p className="display text-[clamp(1.45rem,2.4vw,1.9rem)] font-normal leading-snug text-ink">
                Pharmacienne diplômée d’État de l’Université de Montpellier, j’exerce en officine depuis 2022, dernièrement à
                Neuilly-sur-Seine.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                Au comptoir, j’analyse chaque ordonnance, je délivre les traitements et je conseille les patients en phytothérapie,
                en aromathérapie comme en dermocosmétique. J’assure aussi la <strong className="font-bold text-ink">vaccination</strong>,
                les <strong className="font-bold text-ink">TROD angine et cystite</strong>, la{' '}
                <strong className="font-bold text-ink">dispensation des antibiotiques sous protocole</strong> et les{' '}
                <strong className="font-bold text-ink">tests COVID-grippe</strong>, sans perdre de vue la gestion des commandes, du
                stock et la supervision de l’équipe.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Mon parcours m’a aussi menée à l’hôpital, au service des urgences psychiatriques et post-psychiatriques de
                Montpellier : entretiens cliniques avec les patients, prévention des conduites suicidaires. Une véritable école de
                l’écoute.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                Attirée par les neurosciences, j’ai suivi un Master 2 international à l’Université de Bordeaux et mené des
                expériences de recherche au CNRS, à l’Inserm et à l’Académie Sahlgrenska de Göteborg, en Suède.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <figure className="relative mt-10 rounded-[2rem] bg-ink px-8 py-9 text-ivory sm:px-10">
                <svg viewBox="0 0 40 32" className="absolute -top-5 left-8 h-10 w-12 text-mint" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M0 32V19.2C0 8.5 5.4 2.1 16 0l2 4.4C12.4 6 9.4 9.5 9 14.4h7V32H0zm22 0V19.2C22 8.5 27.4 2.1 38 0l2 4.4c-5.6 1.6-8.6 5.1-9 10H38V32H22z"
                  />
                </svg>
                <blockquote className="display text-[clamp(1.35rem,2.2vw,1.7rem)] italic leading-snug">
                  Analyser avec rigueur, conseiller avec justesse, accompagner avec humanité.
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-sage-200">Ma conception du métier de pharmacienne</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <ol className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTERS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-ink/[0.07] bg-white/60 p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-teal/30 hover:bg-white hover:shadow-[0_30px_60px_-36px_rgba(15,46,39,0.45)]">
                <span className="absolute right-6 top-5 display text-5xl italic text-sage-100 transition-colors duration-500 group-hover:text-mint/50" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="grid size-12 place-items-center rounded-2xl bg-sage-100 text-teal-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <c.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-teal-ink">{c.period}</p>
                <h3 className="display mt-2 text-2xl font-medium text-ink">{c.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
