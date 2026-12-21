import { ArrowUp, Mail } from 'lucide-react';
import { person } from '@/content/profile';
import { NAV } from '@/lib/site';
import { PharmacyCross } from '@/components/illustrations/PharmacyCross';
import { LinkedinIcon } from '@/components/ui/LinkedinIcon';
import { CvDownload } from '@/components/ui/CvDownload';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-ivory">
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute -right-24 -top-24 size-[28rem] text-mint/[0.06]" aria-hidden="true">
        <path d="M140 20h120v120h120v120H260v120H140V260H20V140h120z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M165 45h70v120h120v70H235v120h-70V235H45v-70h120z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <div className="container-x relative py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-4">
              <PharmacyCross arm={4} className="!w-14 shrink-0 drop-shadow-[0_0_14px_rgba(60,240,138,0.45)]" />
              <div>
                <p className="display text-3xl">{person.fullName}</p>
                <p className="text-sm font-semibold text-sage-200">Pharmacienne diplômée d’État · Docteur en pharmacie</p>
              </div>
            </div>
            <p className="display mt-8 max-w-sm text-xl italic text-sage-200">
              « Analyser avec rigueur, conseiller avec justesse, accompagner avec humanité. »
            </p>
          </div>

          <nav aria-label="Plan du site">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-mint">Navigation</p>
            <ul className="mt-5 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="font-semibold text-ivory/85 transition-colors hover:text-mint">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-mint">Liens utiles</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={`mailto:${person.email}`} className="inline-flex items-center gap-2 font-semibold text-ivory/85 hover:text-mint">
                  <Mail className="size-4" aria-hidden="true" /> E-mail
                </a>
              </li>
              <li>
                <a href={person.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-ivory/85 hover:text-mint">
                  <LinkedinIcon className="size-4" /> LinkedIn<span className="sr-only"> (ouvre un nouvel onglet)</span>
                </a>
              </li>
            </ul>
            <CvDownload variant="light" compact className="mt-6" />
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-8 text-sm text-sage-200 sm:flex-row sm:items-center">
          <p>
            © {year} {person.fullName}. Site statique, sans cookies ni traceurs.
          </p>
          <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-bold text-ivory transition-colors hover:border-mint hover:text-mint">
            <ArrowUp className="size-4" aria-hidden="true" /> Haut de page
          </a>
        </div>
      </div>
    </footer>
  );
}
