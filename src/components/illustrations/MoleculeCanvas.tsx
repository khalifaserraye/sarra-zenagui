'use client';

import { useEffect, useRef } from 'react';

/**
 * Réseau moléculaire animé (canvas 2D).
 * - nœuds « atomes » reliés par des « liaisons » selon la distance ;
 * - quelques cycles hexagonaux en rotation lente (cycles aromatiques) ;
 * - en mode « pharmacie » : quelques croix vertes et gélules parmi les atomes ;
 * - interaction douce au pointeur ;
 * - pause hors écran / onglet masqué ; image fixe si « réduire les animations ».
 */
export function MoleculeCanvas({
  className,
  density = 0.000085,
  color = '47,132,120',
  accent = '79,224,194',
  motif = 'molecule',
}: {
  className?: string;
  density?: number;
  /** RVB des liaisons */
  color?: string;
  /** RVB de l'accent lumineux près du pointeur */
  accent?: string;
  /** « pharmacy » : ajoute des croix de pharmacie et des gélules */
  motif?: 'molecule' | 'pharmacy';
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const LINK = 150;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;

    type Kind = 'dot' | 'ring' | 'cross' | 'capsule';
    type P = { x: number; y: number; vx: number; vy: number; r: number; kind: Kind; a: number; va: number };
    const kindOf = (i: number): Kind => {
      if (motif === 'pharmacy') {
        if (i % 7 === 3) return 'cross';
        if (i % 8 === 5) return 'capsule';
      }
      return i % 9 === 0 ? 'ring' : 'dot';
    };
    let pts: P[] = [];
    const pointer = { x: -9999, y: -9999 };

    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(85, Math.max(26, w * h * density)));
      pts = Array.from({ length: n }, (_, i) => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.16, 0.16),
        vy: rand(-0.16, 0.16),
        r: rand(1.4, 2.8),
        kind: kindOf(i),
        a: rand(0, Math.PI),
        va: rand(-0.002, 0.002),
      }));
    }

    function hexagon(x: number, y: number, size: number, angle: number) {
      ctx!.beginPath();
      for (let k = 0; k < 6; k++) {
        const t = angle + (Math.PI / 3) * k;
        const px = x + Math.cos(t) * size;
        const py = y + Math.sin(t) * size;
        if (k === 0) ctx!.moveTo(px, py);
        else ctx!.lineTo(px, py);
      }
      ctx!.closePath();
    }

    function frame(move: boolean) {
      ctx!.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (move) {
          // légère répulsion autour du pointeur
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 140 * 140 && d2 > 1) {
            const f = (1 - Math.sqrt(d2) / 140) * 0.35;
            p.vx += (dx / Math.sqrt(d2)) * f * 0.06;
            p.vy += (dy / Math.sqrt(d2)) * f * 0.06;
          }
          p.vx *= 0.995;
          p.vy *= 0.995;
          const sp = Math.hypot(p.vx, p.vy);
          if (sp < 0.08) {
            p.vx += rand(-0.02, 0.02);
            p.vy += rand(-0.02, 0.02);
          }
          p.x += p.vx;
          p.y += p.vy;
          p.a += p.va;
          if (p.x < -20) p.x = w + 20;
          if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20;
          if (p.y > h + 20) p.y = -20;
        }
      }
      // liaisons
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            const mx = (a.x + b.x) / 2 - pointer.x;
            const my = (a.y + b.y) / 2 - pointer.y;
            const near = Math.max(0, 1 - Math.hypot(mx, my) / 180);
            const alpha = (1 - d / LINK) * 0.22;
            ctx!.strokeStyle = near > 0 ? `rgba(${accent},${Math.min(0.7, alpha + near * 0.45)})` : `rgba(${color},${alpha})`;
            ctx!.lineWidth = near > 0 ? 1.2 : 0.8;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }
      // atomes, cycles, croix et gélules
      for (const p of pts) {
        if (p.kind === 'cross') {
          // croix de pharmacie, toujours droite
          const u = 4;
          ctx!.fillStyle = 'rgba(23,169,86,0.42)';
          ctx!.fillRect(p.x - u / 2, p.y - u * 1.5, u, u * 3);
          ctx!.fillRect(p.x - u * 1.5, p.y - u / 2, u * 3, u);
        } else if (p.kind === 'capsule') {
          ctx!.save();
          ctx!.translate(p.x, p.y);
          ctx!.rotate(p.a);
          ctx!.beginPath();
          if (typeof ctx!.roundRect === 'function') ctx!.roundRect(-12, -4.5, 24, 9, 4.5);
          else (ctx as CanvasRenderingContext2D).rect(-12, -4.5, 24, 9);
          ctx!.strokeStyle = `rgba(${color},0.4)`;
          ctx!.lineWidth = 1.1;
          ctx!.stroke();
          ctx!.beginPath();
          if (typeof ctx!.roundRect === 'function') ctx!.roundRect(-12, -4.5, 12, 9, [4.5, 0, 0, 4.5]);
          else (ctx as CanvasRenderingContext2D).rect(-12, -4.5, 12, 9);
          ctx!.fillStyle = `rgba(${color},0.3)`;
          ctx!.fill();
          ctx!.restore();
        } else if (p.kind === 'ring') {
          ctx!.strokeStyle = `rgba(${color},0.32)`;
          ctx!.lineWidth = 1.1;
          hexagon(p.x, p.y, 16, p.a);
          ctx!.stroke();
          ctx!.strokeStyle = `rgba(${color},0.18)`;
          hexagon(p.x, p.y, 10.5, p.a);
          ctx!.stroke();
        } else {
          ctx!.fillStyle = `rgba(${color},0.55)`;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
    }

    function loop() {
      frame(true);
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    resize();
    frame(false);

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        frame(false);
      }, 120);
    });
    ro.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [density, color, accent, motif]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
