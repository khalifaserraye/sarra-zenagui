'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

type Led = { x: number; y: number; d: number; a: number; arm: number };
type Pattern = (k: Led, t: number, maxD: number) => number;

const TAU = Math.PI * 2;

/**
 * Animations successives, comme sur les enseignes des officines.
 * Chaque fonction renvoie la luminosité d'une LED (0 à 1) à l'instant t (secondes depuis le début du motif).
 */
const PATTERNS: Pattern[] = [
  // onde qui part du centre
  (k, t) => 0.5 + 0.5 * Math.sin(k.d * 0.95 - t * 5.2),
  // balayage rotatif, avec traîne
  (k, t) => {
    const diff = (((k.a - t * 2.8) % TAU) + TAU) % TAU;
    return Math.max(0.06, 1 - diff / 2.4) ** 1.6;
  },
  // battement de cœur, plus intense au centre
  (k, t, maxD) => {
    const p = t % 1.25;
    const beat = Math.exp(-((p - 0.12) ** 2) / 0.0035) + 0.75 * Math.exp(-((p - 0.38) ** 2) / 0.0035);
    return 0.1 + 0.9 * Math.min(1, beat) * (1 - (k.d / maxD) * 0.45);
  },
  // remplissage depuis le centre, puis deux clignotements
  (k, t, maxD) => {
    const p = t % 3.2;
    if (p < 1.7) return k.d / maxD <= p / 1.45 ? 1 : 0.07;
    return Math.floor((p - 1.7) / 0.26) % 2 === 0 ? 1 : 0.1;
  },
  // les bras s'allument tour à tour
  (k, t) => {
    const step = (Math.floor(t * 2.6) % 4) + 1;
    return k.arm === 0 || k.arm === step ? 1 : 0.1;
  },
  // pluie diagonale
  (k, t) => 0.5 + 0.5 * Math.sin((k.x + k.y) * 0.8 - t * 6.4),
];

const DURATION = 4.4; // secondes par motif
const BLEND = 0.7; // fondu entre deux motifs

/**
 * Croix de pharmacie à LED (canvas 2D) : matrice 3k × 3k dont seules les LED de la croix grecque existent.
 * Pause hors écran et onglet masqué ; croix fixe, allumée, si « réduire les animations ».
 */
export function PharmacyCross({
  className,
  arm = 5,
  housing = true,
  label,
}: {
  className?: string;
  /** Nombre de LED par bras (largeur de la croix) */
  arm?: number;
  /** Boîtier sombre derrière les LED, comme une vraie enseigne */
  housing?: boolean;
  /** Texte alternatif ; sans libellé, la croix est décorative */
  label?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const N = arm * 3;
    const c = (N - 1) / 2;
    const leds: Led[] = [];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const inV = x >= arm && x < 2 * arm;
        const inH = y >= arm && y < 2 * arm;
        if (!inV && !inH) continue;
        let a = 0; // 0 centre, 1 haut, 2 droite, 3 bas, 4 gauche
        if (inV && y < arm) a = 1;
        else if (inH && x >= 2 * arm) a = 2;
        else if (inV && y >= 2 * arm) a = 3;
        else if (inH && x < arm) a = 4;
        leds.push({ x, y, d: Math.hypot(x - c, y - c), a: Math.atan2(y - c, x - c), arm: a });
      }
    }
    const maxD = Math.max(...leds.map((l) => l.d));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = 0;
    let raf = 0;
    let visible = true;
    let start = performance.now();

    const resize = () => {
      size = canvas.getBoundingClientRect().width;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(() => 0.92);
      else render(performance.now());
    };

    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r);
      else (ctx as CanvasRenderingContext2D).rect(x, y, w, h);
      ctx.fill();
    };

    function draw(bright: (k: Led) => number) {
      const s = size / N;
      ctx!.clearRect(0, 0, size, size);
      if (housing) {
        // boîtier : deux bandes arrondies qui se croisent
        ctx!.fillStyle = '#0b2018';
        const pad = s * 0.35;
        roundRect(arm * s - pad, 0, arm * s + pad * 2, size, s * 0.9);
        roundRect(0, arm * s - pad, size, arm * s + pad * 2, s * 0.9);
      }
      const r = s * 0.36;
      ctx!.globalCompositeOperation = 'lighter';
      for (const k of leds) {
        const b = Math.max(0, Math.min(1, bright(k)));
        const cx = (k.x + 0.5) * s;
        const cy = (k.y + 0.5) * s;
        if (b > 0.25) {
          ctx!.fillStyle = `rgba(60,240,138,${(b - 0.25) * 0.22})`;
          ctx!.beginPath();
          ctx!.arc(cx, cy, r * 2.3, 0, TAU);
          ctx!.fill();
        }
        // LED : vert profond éteinte, vert vif allumée
        const g = Math.round(110 + 145 * b);
        ctx!.fillStyle = `rgba(${Math.round(20 + 90 * b)},${g},${Math.round(70 + 90 * b)},${0.22 + 0.78 * b})`;
        ctx!.beginPath();
        ctx!.arc(cx, cy, r, 0, TAU);
        ctx!.fill();
      }
      ctx!.globalCompositeOperation = 'source-over';
    }

    function render(now: number) {
      // l'horodatage de requestAnimationFrame peut précéder « start » de quelques ms : on borne à 0
      const t = Math.max(0, (now - start) / 1000);
      const i = Math.floor(t / DURATION) % PATTERNS.length;
      const local = t % DURATION;
      const cur = PATTERNS[i];
      const next = PATTERNS[(i + 1) % PATTERNS.length];
      const mix = local > DURATION - BLEND ? (local - (DURATION - BLEND)) / BLEND : 0;
      draw((k) => (mix ? cur(k, local, maxD) * (1 - mix) + next(k, local - DURATION, maxD) * mix : cur(k, local, maxD)));
    }

    function loop(now: number) {
      render(now);
      raf = requestAnimationFrame(loop);
    }

    const play = () => {
      if (reduce || raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener('visibilitychange', onVis);
    start = performance.now();
    play();

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [arm, housing]);

  return (
    <canvas
      ref={ref}
      className={cn('block aspect-square w-full', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  );
}
