import { Download, FileText } from 'lucide-react';
import { CV_FILES, CV_URLS } from '@/content/cv-files';
import { asset } from '@/lib/site';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'onDark';

const styles: Record<Variant, string> = {
  primary:
    'bg-ink text-ivory shadow-[0_10px_30px_-12px_rgba(15,46,39,0.6)] hover:bg-forest hover:shadow-[0_16px_40px_-14px_rgba(15,46,39,0.65)]',
  secondary: 'border border-ink/15 bg-white/70 text-ink backdrop-blur hover:border-teal hover:bg-white',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'bg-mint text-ink hover:bg-glow',
  onDark: 'border border-white/25 bg-white/10 text-ivory hover:border-mint hover:bg-white/15',
};

/**
 * Lien de téléchargement réel du CV (fichier PDF statique servi depuis /public/cv).
 * `download` impose un nom de fichier propre ; sur mobile, le navigateur ouvre l'aperçu PDF natif.
 */
export function CvDownload({
  version = 'ats',
  variant = 'primary',
  label,
  className,
  compact = false,
}: {
  version?: 'ats' | 'premium';
  variant?: Variant;
  label?: string;
  className?: string;
  compact?: boolean;
}) {
  const text = label ?? (version === 'ats' ? 'Télécharger mon CV PDF' : 'CV version design (PDF)');
  const Icon = version === 'ats' ? Download : FileText;
  return (
    <a
      href={asset(CV_URLS[version])}
      download={CV_FILES[version]}
      type="application/pdf"
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full font-bold transition-all duration-300 ease-out-expo',
        compact ? 'px-4 py-2.5 text-sm' : 'px-6 py-3.5 text-[0.95rem]',
        styles[variant],
        className,
      )}
    >
      <Icon className="size-[1.1em] transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
      <span>{text}</span>
    </a>
  );
}
