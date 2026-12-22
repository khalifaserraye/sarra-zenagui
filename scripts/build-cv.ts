/**
 * Génère les CV à partir de src/content/profile.ts :
 *   - public/cv/…pdf               → téléchargés depuis le portfolio
 *   - ../livrables/CV/…pdf|docx    → livrables
 *   - ../livrables/CV/sources/…html → sources modifiables (HTML autonomes)
 *
 * Usage : npm run cv
 * Chrome / Chromium requis. Chemin personnalisable : CHROME_PATH=/chemin/vers/chrome npm run cv
 */
import { mkdirSync, writeFileSync, existsSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { atsHtml } from './cv/ats-template';
import { premiumHtml } from './cv/premium-template';
import { buildAtsDocx } from './cv/docx-builder';
import { ROOT } from './cv/shared';
import { CV_FILES } from '../src/content/cv-files';


function findChrome(): string {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean) as string[];
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome introuvable. Indiquer son chemin : CHROME_PATH=… npm run cv');
  return found;
}

async function main() {
  const publicDir = join(ROOT, 'public', 'cv');
  const livrables = join(ROOT, '..', 'livrables', 'CV');
  const sources = join(livrables, 'sources');
  for (const d of [publicDir, livrables, sources]) mkdirSync(d, { recursive: true });

  const docs = [
    { key: 'ats' as const, html: atsHtml(), source: 'cv-ats.html' },
    { key: 'premium' as const, html: await premiumHtml(), source: 'cv-premium.html' },
  ];

  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-sandbox', '--font-render-hinting=none'] });
  try {
    for (const d of docs) {
      writeFileSync(join(sources, d.source), d.html, 'utf8');
      const page = await browser.newPage();
      await page.setContent(d.html, { waitUntil: 'load' });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
      const out = join(publicDir, CV_FILES[d.key]);
      writeFileSync(out, pdf);
      copyFileSync(out, join(livrables, CV_FILES[d.key]));
      const pages = (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
      console.log(`✓ ${CV_FILES[d.key]} — ${pages} page(s)`);
      await page.close();
    }
  } finally {
    await browser.close();
  }

  const docx = await buildAtsDocx();
  writeFileSync(join(livrables, CV_FILES.docx), docx);
  console.log(`✓ ${CV_FILES.docx}`);
  console.log(`\nPDF publiés dans public/cv/ ; livrables dans ../livrables/CV/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
