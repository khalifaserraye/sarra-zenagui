import { person } from '@/content/profile';
import { Monogram } from './Monogram';

/**
 * Le CV présenté comme une feuille inclinée (carte 2D, sans volume).
 * Décoratif : les vrais liens de téléchargement sont juste en dessous.
 */
export function CvShowcase({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="py-8">
        <div className="relative mx-auto w-[min(100%,19.5rem)] rotate-[-5deg] transition-transform duration-700 ease-out-expo hover:rotate-[-1.5deg]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-white text-ink shadow-[0_40px_60px_-30px_rgba(0,0,0,0.7)]">
            <div className="h-2 bg-teal" />
            <div className="h-1 bg-cross" />
            <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[62%] w-[58%]">
              <path d="M100 0C70 18 55 40 30 60H100Z" fill="var(--color-mint)" opacity="0.45" />
              <path d="M100 22C82 34 70 48 58 60H100Z" fill="var(--color-teal)" opacity="0.55" />
            </svg>
            <div className="relative flex h-[calc(100%-0.75rem)] flex-col px-4 pb-3 pt-3">
              <p className="flex items-center gap-1.5 text-[0.55rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                <Monogram className="size-3.5" /> Pharmacienne diplômée d’État
              </p>
              <p className="display mt-2 text-[1.65rem] font-semibold leading-none">{person.fullName}</p>
              <p className="display mt-1 text-[0.95rem] italic text-teal-ink">Pharmacienne adjointe en officine</p>
              <p className="mt-auto text-[0.6rem] font-extrabold uppercase leading-tight tracking-[0.08em] text-ink/70">
                Curriculum vitæ
                <span className="block font-bold normal-case tracking-normal text-muted">2 versions · PDF</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
