'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV } from '@/lib/site';
import { cn } from '@/lib/cn';
import { Monogram } from '@/components/ui/Monogram';
import { CvDownload } from '@/components/ui/CvDownload';
import { EASE } from '@/lib/motion';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Fond « verre dépoli » après quelques pixels de défilement
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Section active (scroll-spy)
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Menu mobile : Échap pour fermer, focus piégé, défilement bloqué
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []).filter((el) => !el.hasAttribute('disabled'));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const els = [toggleRef.current!, ...focusables()];
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo no-print',
        scrolled || open ? 'border-b border-ink/[0.06] bg-ivory/80 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#" className="group flex items-center gap-3 rounded-full" aria-label="Sarra Zenagui — retour en haut de page">
          <Monogram className="size-10 transition-[transform,filter] duration-700 ease-out-expo group-hover:rotate-90 group-hover:drop-shadow-[0_0_10px_rgba(62,230,138,0.7)]" />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="display text-[1.05rem] font-semibold text-ink">Sarra Zenagui</span>
            <span className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">Pharmacienne</span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-ink/[0.07] bg-white/50 p-1 backdrop-blur">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    active === item.id ? 'text-ivory' : 'text-ink/75 hover:text-ink',
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CvDownload compact label="Mon CV PDF" />
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            ref={panelRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/[0.06] bg-ivory lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-x flex h-full flex-col justify-between pb-10 pt-8">
              <ul className="space-y-1">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, duration: 0.5, ease: EASE }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="display flex items-baseline gap-4 py-3 text-4xl font-medium text-ink"
                    >
                      <span className="font-sans text-xs font-bold text-teal-ink">0{i + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 pt-8">
                <CvDownload />
                <CvDownload version="premium" variant="secondary" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
