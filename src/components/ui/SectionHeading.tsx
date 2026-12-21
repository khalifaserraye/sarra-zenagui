import { Reveal } from './Reveal';
import { cn } from '@/lib/cn';

/** En-tête de section : numéro + surtitre, titre éditorial, chapeau optionnel. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  id,
  dark = false,
  className,
  align = 'left',
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <p className={cn('eyebrow', dark && 'text-mint', align === 'center' && 'justify-center')}>
          <span className="tabular-nums">{index}</span> · {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={cn(
            'display mt-5 text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.04]',
            dark ? 'text-ivory' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className={cn('mt-6 text-lg leading-relaxed', dark ? 'text-sage-200' : 'text-muted')}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
