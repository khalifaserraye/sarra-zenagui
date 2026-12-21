import localFont from 'next/font/local';

/**
 * Polices auto-hébergées (aucune requête vers Google Fonts : RGPD + performance).
 * Fraunces : serif variable « soft », titres éditoriaux. Manrope : sans-serif lisible.
 */
export const fraunces = localFont({
  src: [
    { path: '../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2', style: 'normal', weight: '100 900' },
    { path: '../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export const manrope = localFont({
  src: [{ path: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', style: 'normal', weight: '200 800' }],
  variable: '--font-manrope',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
});
