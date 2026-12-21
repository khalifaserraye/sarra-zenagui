'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Brain, GraduationCap, Syringe } from 'lucide-react';
import { person, heroIntro } from '@/content/profile';
import { asset } from '@/lib/site';
import { CV_FILES, CV_URLS } from '@/content/cv-files';
import { EASE } from '@/lib/motion';
import { MoleculeCanvas } from '@/components/illustrations/MoleculeCanvas';
import { Molecule } from '@/components/illustrations/Molecule';
import { CvDownload } from '@/components/ui/CvDownload';
import { CountUp } from '@/components/ui/CountUp';
import { CrossMark } from '@/components/ui/CrossMark';
import { PharmacyCross } from '@/components/illustrations/PharmacyCross';
import { Capsule, Tablet } from '@/components/illustrations/Pills';
import { cn } from '@/lib/cn';

function SplitName({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ''}`} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 1.1, delay: delay + i * 0.045, ease: EASE }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const STATS = [
  { to: 3, prefix: '+', label: 'années d’expérience en officine' },
  { to: 6, label: 'officines, de Montpellier à Neuilly' },
  { to: 4, label: 'langues parlées' },
  { to: 4, label: 'pays d’expérience' },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yMolA = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const yMolB = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yMolC = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 lg:pt-32">
      {/* --- Arrière-plan --- */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-40 -top-40 size-[38rem] rounded-full bg-sage-100 blur-3xl" />
        <div className="absolute -right-32 top-24 size-[30rem] rounded-full bg-mint/30 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-1/3 size-[26rem] rounded-full bg-blush/40 blur-3xl" />
        <MoleculeCanvas className="absolute inset-0 size-full" motif="pharmacy" />
        <motion.div style={{ y: yMolA }} className="absolute left-[41%] top-[11%] hidden w-28 text-teal/35 lg:block">
          <div className="animate-float-slow">
            <Molecule name="paracetamol" strokeWidth={2.2} />
          </div>
        </motion.div>
        {/* gélules et comprimé flottants */}
        <motion.div style={{ y: yMolB }} className="absolute bottom-[9%] left-[41%] hidden w-28 opacity-90 lg:block">
          <div className="animate-float">
            <Capsule className="w-full -rotate-[28deg]" />
          </div>
        </motion.div>
        <motion.div style={{ y: yMolC }} className="absolute right-[5%] top-[14%] hidden w-14 xl:block">
          <div className="animate-float-slow [animation-delay:-4s]">
            <Tablet className="w-full rotate-[32deg]" />
          </div>
        </motion.div>
        <motion.div style={{ y: yMolA }} className="absolute left-[2.5%] top-[36%] hidden w-16 opacity-80 xl:block">
          <div className="animate-float-slow [animation-delay:-7s]">
            <Capsule className="w-full rotate-[62deg]" a="var(--color-cross)" b="#f3eee4" />
          </div>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ivory" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
        {/* --- Texte --- */}
        <motion.div style={{ opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-teal/20 bg-white/60 py-1.5 pl-2.5 pr-4 text-[0.8rem] font-bold text-forest backdrop-blur"
          >
            <span className="relative grid size-4 place-items-center">
              <span className="absolute inset-0.5 animate-pulse-ring rounded-full bg-cross-glow/70" />
              <CrossMark className="relative size-4 text-cross" aria-hidden="true" />
            </span>
            Ouverte à un CDI de pharmacienne adjointe
          </motion.p>

          <h1 id="hero-title" aria-label={person.fullName} className="display mt-7 text-[clamp(3.6rem,10.5vw,8.4rem)] font-medium leading-[0.92] text-ink">
            <SplitName text={person.firstName} delay={0.15} />
            <SplitName text={person.lastName} delay={0.4} className="pl-[0.55em] font-normal text-forest" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.05rem,1.8vw,1.3rem)] font-semibold text-ink"
          >
            <span>Pharmacienne diplômée d’État</span>
            <CrossMark className="hidden size-3 text-cross sm:block" aria-hidden="true" />
            <span className="display text-[1.15em] font-normal italic text-teal-ink">Pharmacienne adjointe</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.12, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#parcours"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[0.95rem] font-bold text-ivory shadow-[0_14px_34px_-14px_rgba(15,46,39,0.7)] transition-all duration-300 hover:bg-forest"
            >
              Découvrir mon parcours
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
            </a>
            <CvDownload variant="secondary" className="py-4" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.3 }}
            className="mt-3 text-sm text-muted"
          >
            Également disponible en{' '}
            <a href={asset(CV_URLS.premium)} download={CV_FILES.premium} className="font-semibold text-teal-ink underline decoration-teal/40 underline-offset-4 hover:decoration-teal">
              version design
            </a>
            .
          </motion.p>

          {/* chiffres clés présentés dans un blister */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
            className="mt-12 max-w-xl"
          >
            <dl className="grid grid-cols-2 overflow-hidden rounded-[1.75rem] border border-white bg-[linear-gradient(135deg,#eef2f0_0%,#dde5e1_36%,#f8f9f8_52%,#e2e9e5_100%)] p-1.5 shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgba(15,46,39,0.08),0_26px_44px_-32px_rgba(15,46,39,0.6)] sm:grid-cols-4">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={cn(
                    'flex flex-col items-center px-2 pb-3.5 pt-3 text-center',
                    i % 2 === 1 && 'border-l border-dashed border-ink/15',
                    i >= 2 && 'border-t border-dashed border-ink/15 sm:border-t-0',
                    i === 2 && 'sm:border-l',
                  )}
                >
                  <dt className="order-2 mt-2.5 text-[0.74rem] font-semibold leading-snug text-muted">{s.label}</dt>
                  <dd className="order-1 grid size-[4.4rem] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#ffffff_0%,#f5f8f6_45%,#d7e2db_100%)] shadow-[inset_0_-6px_10px_rgba(15,46,39,0.1),inset_0_2px_3px_#fff,0_9px_14px_-9px_rgba(15,46,39,0.5)] ring-1 ring-white/90">
                    <span className="display text-[1.9rem] font-medium leading-none text-ink">
                      <CountUp to={s.to} prefix={s.prefix} />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </motion.div>

        {/* --- Portrait --- */}
        <motion.div style={{ y: yPhoto }} className="relative mx-auto w-full max-w-[25rem] lg:max-w-[27rem]">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            className="relative aspect-[545/588]"
          >
            {/* orbite atomique */}
            <svg viewBox="0 0 400 400" className="absolute -inset-[12%] size-[124%] animate-spin-slow text-teal/40" aria-hidden="true">
              <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
              <circle cx="200" cy="10" r="6" fill="var(--color-teal)" />
              <circle cx="390" cy="200" r="4" fill="var(--color-glow)" />
              <circle cx="66" cy="334" r="5" fill="var(--color-sage)" />
            </svg>
            <svg viewBox="0 0 400 400" className="absolute -inset-[4%] size-[108%] animate-spin-slower text-forest/20" aria-hidden="true">
              <ellipse cx="200" cy="200" rx="196" ry="150" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="4" cy="200" r="4" fill="var(--color-forest)" />
            </svg>

            <div className="absolute inset-0 animate-blob overflow-hidden rounded-[58%_42%_46%_54%/52%_44%_56%_48%] bg-sage-100 shadow-[0_40px_80px_-40px_rgba(15,46,39,0.55)] ring-1 ring-white/60">
              <picture>
                <source srcSet={asset('/images/sarra-portrait.webp')} type="image/webp" />
                <img
                  src={asset('/images/sarra-portrait.jpg')}
                  alt="Portrait de Sarra Zenagui, pharmacienne"
                  width={928}
                  height={1001}
                  fetchPriority="high"
                  decoding="async"
                  className="size-full object-cover object-center"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>

            {/* enseigne : croix de pharmacie à LED */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: EASE }}
              className="absolute -right-1 -top-7 z-20 w-20 sm:-right-6 sm:-top-9 sm:w-28"
            >
              <PharmacyCross arm={5} className="drop-shadow-[0_0_22px_rgba(60,240,138,0.55)]" />
            </motion.div>

            {/* cartes flottantes */}
            <FloatingCard className="-left-6 top-[12%] sm:-left-12" delay={1.1} icon={<GraduationCap className="size-4" aria-hidden="true" />}>
              Docteur en pharmacie
              <span className="block text-[0.7rem] font-semibold text-muted">Université de Montpellier</span>
            </FloatingCard>
            <FloatingCard className="-right-4 top-[46%] sm:-right-10" floatDelay="-2s" delay={1.3} icon={<Syringe className="size-4" aria-hidden="true" />}>
              Vaccination · TROD angine
            </FloatingCard>
            <FloatingCard className="-left-2 bottom-[6%] sm:-left-8" floatDelay="-4s" delay={1.5} icon={<Brain className="size-4" aria-hidden="true" />}>
              Master 2 · Neurosciences
            </FloatingCard>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#apropos"
        style={{ opacity: fade }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-muted lg:flex"
      >
        Défiler
        <span className="relative h-10 w-px overflow-hidden bg-ink/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-teal"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}

function FloatingCard({
  children,
  className,
  icon,
  delay,
  floatDelay,
}: {
  children: React.ReactNode;
  className?: string;
  icon: React.ReactNode;
  delay: number;
  floatDelay?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={`absolute z-10 ${className ?? ''}`}
    >
      <div style={{ animationDelay: floatDelay }} className="flex animate-float items-center gap-3 rounded-2xl border border-white/70 bg-white/80 py-2.5 pl-2.5 pr-4 text-[0.82rem] font-bold text-ink shadow-[0_18px_40px_-20px_rgba(15,46,39,0.45)] backdrop-blur-md">
        <span className="grid size-8 place-items-center rounded-xl bg-sage-100 text-teal-ink">{icon}</span>
        <span className="leading-tight">{children}</span>
      </div>
    </motion.div>
  );
}
