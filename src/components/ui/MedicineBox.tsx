import { person } from '@/content/profile';
import { Braille } from './Braille';
import { Monogram } from './Monogram';

/**
 * Le CV présenté comme une boîte de médicament (CSS 3D : face avant, dessus, côté droit).
 * Décoratif : les vrais liens de téléchargement sont juste en dessous.
 */
export function MedicineBox({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="py-8 [perspective:1100px]">
        <div
          className="relative mx-auto w-[min(100%,19.5rem)] transition-transform duration-700 ease-out-expo [--d:3.1rem] [transform-style:preserve-3d] [transform:rotateX(-14deg)_rotateY(-28deg)] hover:[transform:rotateX(-9deg)_rotateY(-14deg)]"
        >
          {/* face avant */}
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
              <div className="mt-auto flex items-end justify-between gap-3">
                <p className="text-[0.6rem] font-extrabold uppercase leading-tight tracking-[0.08em] text-ink/70">
                  Curriculum vitæ
                  <span className="block font-bold normal-case tracking-normal text-muted">Boîte de 2 versions · PDF</span>
                </p>
                <Braille text="sarra zenagui" className="relative h-[8px]" />
              </div>
            </div>
          </div>

          {/* dessus */}
          <div className="absolute inset-x-0 bottom-full flex h-[var(--d)] origin-bottom items-center justify-center gap-2 bg-[#e4ece7] [transform:rotateX(90deg)]">
            <Monogram className="size-4" />
            <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-forest">CV · Sarra Zenagui</span>
          </div>

          {/* côté droit */}
          <div className="absolute inset-y-0 left-full flex w-[var(--d)] origin-left flex-col items-center justify-between bg-[#c9d8cf] py-3 [transform:rotateY(90deg)]">
            <div className="h-2 w-full bg-teal/70" />
            <span className="text-[0.55rem] font-extrabold uppercase tracking-[0.18em] text-forest [writing-mode:vertical-rl]">
              Pharmacienne adjointe
            </span>
            <Monogram className="size-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
