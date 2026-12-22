/**
 * Utilitaires partagés par les gabarits de CV.
 * Les polices et la photo sont intégrées en base64 : les fichiers HTML produits
 * sont autonomes (ouvrables et imprimables tels quels dans un navigateur).
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import QRCode from 'qrcode';

/** Racine du projet portfolio (les scripts sont lancés via `npm run …` depuis cette racine). */
export const ROOT = process.cwd();
if (!existsSync(join(ROOT, 'src', 'content', 'profile.ts'))) {
  throw new Error('Lancer ce script depuis le dossier « portfolio » (npm run cv).');
}

/**
 * Polices STATIQUES (@fontsource, pas les variables) : Chrome intègre alors des polices
 * TrueType (CID) au lieu de Type 3, beaucoup mieux lues par les ATS.
 */
const fontDir = (pkg: string) => join(ROOT, 'node_modules', '@fontsource', pkg, 'files');

function b64(path: string): string {
  return readFileSync(path).toString('base64');
}

const LATIN =
  'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const LATIN_EXT =
  'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF';

function face(family: string, pkg: string, weight: number, style: 'normal' | 'italic', ext = true): string {
  const d = fontDir(pkg);
  const one = (subset: string, range: string) =>
    `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:block;` +
    `src:url(data:font/woff2;base64,${b64(join(d, `${pkg}-${subset}-${weight}-${style}.woff2`))}) format('woff2');unicode-range:${range};}`;
  return (ext ? one('latin-ext', LATIN_EXT) + '\n' : '') + one('latin', LATIN);
}

/** Manrope 400 → 800 (texte courant). */
export function manropeFace(): string {
  return [400, 500, 600, 700, 800].map((w) => face('Manrope', 'manrope', w, 'normal')).join('\n');
}

/** Fraunces (titres de la version premium). */
export function frauncesFace(): string {
  return [face('Fraunces', 'fraunces', 600, 'normal', false), face('Fraunces', 'fraunces', 400, 'italic', false)].join('\n');
}

export function photoDataUri(): string | null {
  const p = join(ROOT, 'public', 'images', 'sarra-portrait.jpg');
  if (!existsSync(p)) return null;
  return `data:image/jpeg;base64,${b64(p)}`;
}

/** QR code (SVG) encodant une URL, intégré en data URI. */
export async function qrDataUri(text: string, darkColor = '#12332b'): Promise<string> {
  const svg = await QRCode.toString(text, { type: 'svg', margin: 0, color: { dark: darkColor, light: '#ffffffff' } });
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Règles typographiques communes aux deux CV, pensées pour l'extraction de texte :
 * - ligatures désactivées (« fi », « fl » sont sinon parfois extraits en un seul glyphe) ;
 * - césure désactivée (évite les mots coupés dans le texte extrait).
 */
export const extractionSafeCss = `
*{font-variant-ligatures:none;font-feature-settings:"liga" 0,"clig" 0,"dlig" 0;hyphens:manual;-webkit-hyphens:manual;}
`;
