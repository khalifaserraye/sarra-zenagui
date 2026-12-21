/**
 * Contrôle qualité du site exporté (npm run build && npm run qa) :
 *  - erreurs de console, exceptions JS, requêtes en échec ;
 *  - ancres internes (#…) qui pointent vers un élément existant ;
 *  - liens de téléchargement des CV : réponse 200 + type application/pdf ;
 *  - audit d'accessibilité axe-core (WCAG 2.1 AA) ;
 *  - captures d'écran ordinateur / mobile / animations réduites.
 *
 * Captures : dossier QA_OUT (par défaut ./qa-output, ignoré par git).
 */
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import puppeteer, { type Page } from 'puppeteer-core';

const ROOT = process.cwd();
const OUT = join(ROOT, 'out');
const SHOTS = process.env.QA_OUT || join(ROOT, 'qa-output');
const PORT = 4789;

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.ico': 'image/x-icon',
};

function serve() {
  return createServer((req, res) => {
    let p = decodeURIComponent((req.url || '/').split('?')[0]);
    let file = join(OUT, p);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(existsSync(join(OUT, '404.html')) ? readFileSync(join(OUT, '404.html')) : 'Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  }).listen(PORT);
}

function findChrome() {
  return (
    [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(
      (p) => p && existsSync(p),
    ) ?? ''
  );
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 140));
    }
    await new Promise((r) => setTimeout(r, 2200));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 600));
  });
}

async function main() {
  if (!existsSync(OUT)) throw new Error('Dossier out/ absent : lancer « npm run build » d’abord.');
  mkdirSync(SHOTS, { recursive: true });
  const server = serve();
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-sandbox'] });
  const problems: string[] = [];
  const url = `http://localhost:${PORT}/`;

  try {
    // ---------- Ordinateur ----------
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    const consoleErrors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    page.on('requestfailed', (r) => consoleErrors.push(`Requête en échec : ${r.url()}`));
    page.on('response', (r) => r.status() >= 400 && consoleErrors.push(`HTTP ${r.status()} : ${r.url()}`));

    const t0 = Date.now();
    await page.goto(url, { waitUntil: 'networkidle0' });
    const loadMs = Date.now() - t0;
    await page.screenshot({ path: join(SHOTS, 'desktop-hero.png') });
    await scrollThrough(page);
    await page.screenshot({ path: join(SHOTS, 'desktop-hero-after-scroll.png') });
    await page.screenshot({ path: join(SHOTS, 'desktop-full.png'), fullPage: true });

    // ancres internes
    const anchors = await page.$$eval('a[href^="#"]', (els) =>
      els.map((a) => a.getAttribute('href')!).filter((h) => h !== '#' && !document.getElementById(h.slice(1))),
    );
    anchors.forEach((a) => problems.push(`Ancre sans cible : ${a}`));

    // téléchargements PDF
    const pdfLinks = await page.$$eval('a[href$=".pdf"]', (els) => [...new Set(els.map((a) => (a as HTMLAnchorElement).href))]);
    for (const href of pdfLinks) {
      const res = await fetch(href);
      const type = res.headers.get('content-type');
      const size = (await res.arrayBuffer()).byteLength;
      if (!res.ok || type !== 'application/pdf' || size < 10_000) problems.push(`Téléchargement PDF défaillant : ${href} (${res.status}, ${type}, ${size} o)`);
      else console.log(`  ✓ PDF ${href.split('/').pop()} — ${Math.round(size / 1024)} Ko`);
    }
    const downloadAttrs = await page.$$eval('a[href$=".pdf"]', (els) => els.every((a) => a.hasAttribute('download')));
    if (!downloadAttrs) problems.push('Un lien PDF n’a pas d’attribut download');

    // structure des titres
    const headings = await page.$$eval('h1, h2, h3, h4', (els) => els.map((h) => Number(h.tagName[1])));
    const h1count = headings.filter((h) => h === 1).length;
    if (h1count !== 1) problems.push(`${h1count} titres h1 (1 attendu)`);
    headings.forEach((h, i) => {
      if (i > 0 && h - headings[i - 1] > 1) problems.push(`Saut de niveau de titre : h${headings[i - 1]} → h${h} (position ${i})`);
    });

    // images sans alternative
    const noAlt = await page.$$eval('img', (els) => els.filter((i) => !i.hasAttribute('alt')).length);
    if (noAlt) problems.push(`${noAlt} image(s) sans attribut alt`);

    // axe-core
    const axeSource = readFileSync(join(ROOT, 'node_modules', 'axe-core', 'axe.min.js'), 'utf8');
    await page.evaluate(axeSource);
    const axe = await page.evaluate(async () => {
      // @ts-expect-error axe injecté
      const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } });
      return r.violations.map((v: { id: string; impact: string; help: string; nodes: { target: string[] }[] }) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      }));
    });
    axe.forEach((v: { id: string; impact: string; help: string; targets: string[] }) =>
      problems.push(`axe [${v.impact}] ${v.id} — ${v.help}\n      ${v.targets.join('\n      ')}`),
    );

    // navigation clavier : le premier Tab atteint le lien d'évitement
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim());
    if (firstFocus !== 'Aller au contenu principal') problems.push(`Premier élément au clavier inattendu : « ${firstFocus} »`);

    const perf = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const res = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const js = res.filter((r) => r.name.endsWith('.js')).reduce((s, r) => s + r.transferSize, 0);
      return { dcl: Math.round(nav.domContentLoadedEventEnd), js: Math.round(js / 1024), requests: res.length };
    });
    console.log(`\nOrdinateur — chargement ${loadMs} ms (DOMContentLoaded ${perf.dcl} ms), ${perf.requests} ressources, JS ${perf.js} Ko`);
    consoleErrors.forEach((e) => problems.push(`Console : ${e}`));

    // ---------- Mobile ----------
    const mobile = await browser.newPage();
    await mobile.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const mobileErrors: string[] = [];
    mobile.on('pageerror', (e) => mobileErrors.push(String(e)));
    await mobile.goto(url, { waitUntil: 'networkidle0' });
    await mobile.screenshot({ path: join(SHOTS, 'mobile-hero.png') });
    const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) problems.push(`Débordement horizontal sur mobile : ${overflow}px`);
    // éléments de contenu coupés à droite (même si une section masque son débordement)
    const clipped = await mobile.evaluate(() => {
      const W = window.innerWidth;
      const out: string[] = [];
      document.querySelectorAll('main *, footer *').forEach((el) => {
        if (el instanceof SVGElement || el.closest('.animate-marquee, .overflow-x-auto, [aria-hidden="true"]')) return;
        const cs = getComputedStyle(el);
        if (cs.position === 'absolute' || cs.position === 'fixed') return;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > W + 1) out.push(`${el.tagName.toLowerCase()} dans #${el.closest('section')?.id ?? '?'} (${Math.round(r.right)}px)`);
      });
      return [...new Set(out)].slice(0, 5);
    });
    clipped.forEach((c) => problems.push(`Contenu coupé sur mobile : ${c}`));
    await mobile.click('button[aria-controls="menu-mobile"]');
    await new Promise((r) => setTimeout(r, 700));
    await mobile.screenshot({ path: join(SHOTS, 'mobile-menu.png') });
    await mobile.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 500));
    await scrollThrough(mobile);
    await mobile.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await mobile.screenshot({ path: join(SHOTS, 'mobile-full.png'), fullPage: true });
    mobileErrors.forEach((e) => problems.push(`Mobile : ${e}`));

    // ---------- Tablette ----------
    const tablet = await browser.newPage();
    await tablet.setViewport({ width: 820, height: 1180 });
    await tablet.goto(url, { waitUntil: 'networkidle0' });
    const tOverflow = await tablet.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (tOverflow > 1) problems.push(`Débordement horizontal sur tablette : ${tOverflow}px`);
    await tablet.screenshot({ path: join(SHOTS, 'tablet-hero.png') });

    // ---------- Animations réduites ----------
    const reduced = await browser.newPage();
    await reduced.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await reduced.setViewport({ width: 1440, height: 900 });
    await reduced.goto(url, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 400));
    await reduced.screenshot({ path: join(SHOTS, 'reduced-motion-hero.png') });

    // ---------- Sans JavaScript : tout le texte doit rester visible ----------
    const nojs = await browser.newPage();
    await nojs.setJavaScriptEnabled(false);
    await nojs.setViewport({ width: 1440, height: 900 });
    await nojs.goto(url, { waitUntil: 'networkidle0' });
    const invisible = await nojs.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll('main h1, main h2, main h3, main p, main li, main dt, main dd').forEach((el) => {
        let op = 1;
        for (let n: Element | null = el; n; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
        if (op < 0.1 && el.textContent?.trim()) out.push(el.textContent.trim().slice(0, 50));
      });
      return out;
    });
    if (invisible.length) problems.push(`${invisible.length} texte(s) invisible(s) sans JavaScript, dont « ${invisible[0]} »`);
    await nojs.screenshot({ path: join(SHOTS, 'sans-javascript.png') });
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\nCaptures : ${SHOTS}`);
  if (problems.length) {
    console.log(`\n${problems.length} point(s) à corriger :`);
    problems.forEach((p) => console.log(`  ✗ ${p}`));
    process.exit(1);
  }
  console.log('\n✓ Aucun problème détecté (console, ancres, PDF, titres, images, axe-core, clavier, mobile, sans JavaScript).');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
