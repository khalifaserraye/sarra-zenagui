import { cn } from '@/lib/cn';

/**
 * Formes galéniques stylisées (SVG décoratifs) : gélule bicolore, comprimé sécable, capsule molle.
 * Couleurs passées en props pour s'accorder à chaque section.
 */
export function Capsule({
  className,
  a = 'var(--color-teal)',
  b = '#ffffff',
  style,
}: {
  className?: string;
  a?: string;
  b?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 120 48" className={className} style={style} aria-hidden="true">
      <path d="M24 3h36v42H24a21 21 0 0 1 0-42z" fill={a} />
      <path d="M60 3h36a21 21 0 0 1 0 42H60z" fill={b} />
      <rect x="3" y="3" width="114" height="42" rx="21" fill="none" stroke="rgba(15,46,39,0.14)" strokeWidth="2" />
      <path d="M60 3v42" stroke="rgba(15,46,39,0.12)" strokeWidth="2" />
      <path d="M22 13h76" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Tablet({ className, fill = '#ffffff', style }: { className?: string; fill?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden="true">
      <circle cx="30" cy="31.5" r="26" fill="rgba(15,46,39,0.10)" />
      <circle cx="30" cy="29" r="26" fill={fill} stroke="rgba(15,46,39,0.14)" strokeWidth="1.6" />
      <circle cx="30" cy="29" r="20" fill="none" stroke="rgba(15,46,39,0.07)" strokeWidth="1.6" />
      <path d="M8 29h44" stroke="rgba(15,46,39,0.22)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M17 15a19 19 0 0 1 14-6" stroke="#fff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Softgel({ className, fill = 'var(--color-mint)', style }: { className?: string; fill?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 70 44" className={className} style={style} aria-hidden="true">
      <ellipse cx="35" cy="22" rx="32" ry="19" fill={fill} fillOpacity="0.75" stroke="rgba(15,46,39,0.14)" strokeWidth="1.6" />
      <ellipse cx="26" cy="14" rx="12" ry="4.5" fill="#fff" fillOpacity="0.6" />
    </svg>
  );
}

type PillSpec = {
  kind: 'capsule' | 'tablet' | 'softgel';
  className: string;
  rotate?: number;
  a?: string;
  b?: string;
  fill?: string;
  delay?: string;
};

/** Semis de comprimés et gélules flottants (positions passées par la section). */
export function PillField({ pills, className }: { pills: PillSpec[]; className?: string }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden="true">
      {pills.map((p, i) => (
        <div key={i} className={cn('absolute', p.className)}>
          <div className="animate-float-slow" style={{ animationDelay: p.delay ?? `${-i * 1.7}s` }}>
            <div style={{ transform: `rotate(${p.rotate ?? 0}deg)` }}>
              {p.kind === 'capsule' && <Capsule className="w-full" a={p.a} b={p.b} />}
              {p.kind === 'tablet' && <Tablet className="w-full" fill={p.fill} />}
              {p.kind === 'softgel' && <Softgel className="w-full" fill={p.fill} />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
