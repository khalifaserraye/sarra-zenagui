/**
 * Contrôle qualité des CV PDF (npm run cv:verify) :
 *  - le texte est réellement extractible (pas d'image) ;
 *  - mots-clés métier, coordonnées, structures et dates présents ;
 *  - chaque date suit bien son intitulé dans l'ordre de lecture (association ATS) ;
 *  - aucun artefact connu du CV d'origine (lettres doublées, « I » séparateur, ligatures) ;
 *  - second extracteur (pdftotext, Poppler, s'il est installé) : aucun mot éclaté lettre par lettre,
 *    défaut que provoque un interlettrage supérieur à 0,08 em et que pdf.js, plus tolérant, ne voit pas.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { experiences, education, person, software, formatPeriod } from '../src/content/profile';
import { CV_FILES } from '../src/content/cv-files';

const ROOT = process.cwd();

async function extract(file: string): Promise<{ text: string; pages: number }> {
  const data = new Uint8Array(readFileSync(file));
  const pdf = await getDocument({ data, useSystemFonts: false, isEvalSupported: false }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((it) => ('str' in it ? it.str + (it.hasEOL ? '\n' : '') : '')).join('') + '\n';
  }
  return { text, pages: pdf.numPages };
}

const KEYWORDS = [
  'Pharmacienne adjointe',
  'officine',
  'Diplôme d’État de docteur en pharmacie',
  'délivrance',
  'ordonnances',
  'conseil pharmaceutique',
  'phytothérapie',
  'aromathérapie',
  'dermocosmétique',
  'vaccination',
  'TROD angine',
  'COVID-grippe',
  'stock',
  'préparations magistrales',
  'supervision de l’équipe',
  'Master 2 international de neurosciences',
  'Français',
  'Anglais',
  'Arabe',
  'Espagnol',
  ...software,
];

/** Extraction par Poppler, qui découpe les mots comme beaucoup d'ATS ; null s'il n'est pas installé. */
function pdftotext(file: string): string | null {
  try {
    return execFileSync('pdftotext', [file, '-'], { encoding: 'utf8' });
  } catch {
    return null;
  }
}

async function check(label: string, file: string, maxPages: number, strictOrder: boolean) {
  const { text, pages } = await extract(file);
  const flat = text.replace(/\s+/g, ' ');
  const lower = flat.toLowerCase();
  const errors: string[] = [];
  const ok = (cond: boolean, msg: string) => {
    if (!cond) errors.push(msg);
  };

  ok(flat.length > 2000, `texte extrait trop court (${flat.length} caractères) — PDF image ?`);
  ok(pages <= maxPages, `${pages} pages (maximum attendu : ${maxPages})`);
  for (const k of KEYWORDS) ok(lower.includes(k.toLowerCase()), `mot-clé absent : « ${k} »`);
  for (const c of [person.email, person.phoneDisplay, person.linkedinLabel, person.location])
    ok(flat.includes(c), `coordonnée absente : ${c}`);
  ok(!/[ﬀ-ﬆ]/.test(text), 'ligature typographique (ﬁ, ﬂ…) dans le texte extrait');
  ok(!/\b(dd|pp|oo)[a-zé]{4,}/.test(lower), 'lettres doublées en début de mot (artefact du CV d’origine)');
  ok(!/\bI[A-Z][a-zé]/.test(flat), '« I » utilisé comme séparateur collé à un mot');
  const poppler = pdftotext(file);
  if (poppler === null) console.log('  (pdftotext absent : contrôle des mots éclatés ignoré)');
  else {
    const split = poppler.split('\n').filter((l) => /(\p{L} ){3,}\p{L}/u.test(l));
    ok(split.length === 0, `mot(s) éclaté(s) lettre par lettre (interlettrage trop large) : ${split.slice(0, 3).join(' / ')}`);
  }

  for (const e of experiences) {
    const period = formatPeriod(e.start, e.end);
    const orgIdx = flat.indexOf(e.organization);
    if (label === 'premium' && e.compactInCv) {
      ok(orgIdx >= 0, `structure absente : ${e.organization}`);
      continue;
    }
    ok(orgIdx >= 0, `structure absente : ${e.organization}`);
    ok(flat.includes(period), `période absente : ${e.organization} (${period})`);
    if (strictOrder && orgIdx >= 0) {
      const after = flat.slice(orgIdx, orgIdx + 220);
      ok(after.includes(period), `la période ${period} n’est pas lue juste après « ${e.organization} »`);
    }
  }
  for (const ed of education) ok(flat.includes(ed.title), `formation absente : ${ed.title}`);

  const firstChunk = flat.slice(0, 400);
  if (strictOrder) ok(firstChunk.includes(person.email), 'e-mail absent du début du document (en-tête)');

  console.log(`\n${label.toUpperCase()} — ${file.split('/').pop()}`);
  console.log(`  pages : ${pages} · caractères extraits : ${flat.length}`);
  if (errors.length) {
    errors.forEach((e) => console.log(`  ✗ ${e}`));
  } else {
    console.log('  ✓ texte extractible, mots-clés, coordonnées, structures, dates et ordre de lecture conformes');
  }
  return errors.length;
}

async function main() {
  const dir = join(ROOT, 'public', 'cv');
  let failures = 0;
  failures += await check('ats', join(dir, CV_FILES.ats), 2, true);
  failures += await check('premium', join(dir, CV_FILES.premium), 1, false);
  if (failures) {
    console.error(`\n${failures} problème(s) détecté(s).`);
    process.exit(1);
  }
  console.log('\nTous les contrôles sont passés.');
}

main();
