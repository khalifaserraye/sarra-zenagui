/**
 * Génère l'image de partage (Open Graph, 1200×630) : public/og.png
 * Usage : npm run og   (Chrome requis, comme pour les CV)
 */
import { writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { person } from '../src/content/profile';
import { esc, frauncesFace, manropeFace, photoDataUri, ROOT } from './cv/shared';

/** Croix de pharmacie « à LED » en SVG (même dessin que l'enseigne animée du site). */
function ledCross(size: number, arm = 5) {
  const n = arm * 3;
  const s = size / n;
  const pad = s * 0.35;
  let dots = '';
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (!((x >= arm && x < 2 * arm) || (y >= arm && y < 2 * arm))) continue;
      const d = Math.hypot(x - (n - 1) / 2, y - (n - 1) / 2);
      const b = 0.55 + 0.45 * Math.cos(d * 0.9);
      dots += `<circle cx="${(x + 0.5) * s}" cy="${(y + 0.5) * s}" r="${s * 0.36}" fill="rgb(${Math.round(40 + 70 * b)},${Math.round(150 + 105 * b)},${Math.round(90 + 70 * b)})"/>`;
    }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect x="${arm * s - pad}" y="0" width="${arm * s + pad * 2}" height="${size}" rx="${s * 0.9}" fill="#0b2018"/>
    <rect x="0" y="${arm * s - pad}" width="${size}" height="${arm * s + pad * 2}" rx="${s * 0.9}" fill="#0b2018"/>${dots}</svg>`;
}

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>
${manropeFace()}${frauncesFace()}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#faf8f3;font-family:'Manrope';color:#0f2e27;position:relative;overflow:hidden}
.glow1{position:absolute;left:-200px;top:-220px;width:700px;height:700px;border-radius:50%;background:#e3ece6;filter:blur(60px)}
.glow2{position:absolute;right:-120px;bottom:-200px;width:620px;height:620px;border-radius:50%;background:rgba(143,213,199,.45);filter:blur(70px)}
.txt{position:absolute;left:80px;top:96px;width:640px}
.k{font-size:17px;letter-spacing:.26em;text-transform:uppercase;font-weight:800;color:#24695f;display:flex;align-items:center;gap:14px}
.k i{width:18px;height:18px;background:#17a956;clip-path:polygon(33% 0,67% 0,67% 33%,100% 33%,100% 67%,67% 67%,67% 100%,33% 100%,33% 67%,0 67%,0 33%,33% 33%)}
.led{position:absolute;right:58px;top:52px;width:130px;height:130px;filter:drop-shadow(0 0 22px rgba(60,240,138,.55));z-index:2}
.led svg{position:static;display:block}
h1{font-family:'Fraunces';font-weight:600;font-size:104px;line-height:.95;margin-top:26px;letter-spacing:-.02em}
h1 span{display:block;padding-left:56px;color:#1f4d43}
.t{font-family:'Fraunces';font-style:italic;font-size:38px;color:#24695f;margin-top:26px}
.chips{display:flex;gap:10px;margin-top:34px;flex-wrap:wrap}
.chips b{font-size:17px;font-weight:700;border:1.5px solid rgba(15,46,39,.15);border-radius:40px;padding:8px 16px;background:rgba(255,255,255,.7)}
.ph{position:absolute;right:86px;top:115px;width:380px;height:400px;border-radius:52% 48% 46% 54%/50% 46% 54% 50%;overflow:hidden;box-shadow:0 40px 80px -40px rgba(15,46,39,.6)}
.ph img{width:100%;height:100%;object-fit:cover}
.ring{position:absolute;right:52px;top:80px;width:450px;height:470px;border-radius:50%;border:1.5px dashed rgba(47,132,120,.45)}
.dot{position:absolute;width:16px;height:16px;border-radius:50%;background:#2f8478}
svg{position:absolute}
</style></head><body>
<div class="glow1"></div><div class="glow2"></div>
<svg width="200" height="80" viewBox="0 0 120 48" style="left:520px;top:520px;transform:rotate(-22deg);opacity:.92"><path d="M24 3h36v42H24a21 21 0 0 1 0-42z" fill="#2f8478"/><path d="M60 3h36a21 21 0 0 1 0 42H60z" fill="#fff"/><rect x="3" y="3" width="114" height="42" rx="21" fill="none" stroke="rgba(15,46,39,.14)" stroke-width="2"/></svg>
<div class="txt">
  <p class="k"><i></i>${esc(person.headline)}</p>
  <h1>${esc(person.firstName)}<span>${esc(person.lastName)}</span></h1>
  <p class="t">${esc(person.targetTitle)}</p>
  <div class="chips"><b>Conseil pharmaceutique</b><b>Vaccination · TROD</b><b>Neurosciences</b></div>
</div>
<div class="ring"></div><div class="dot" style="right:268px;top:72px"></div><div class="dot" style="right:46px;top:330px;background:#4fe0c2;width:12px;height:12px"></div>
${photoDataUri() ? `<div class="ph"><img src="${photoDataUri()}"></div>` : ''}
<div class="led">${ledCross(130)}</div>
</body></html>`;

(async () => {
  const exe = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(
    (p) => p && existsSync(p),
  );
  const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const png = await page.screenshot({ type: 'png' });
  writeFileSync(join(ROOT, 'public', 'og.png'), png);
  await browser.close();
  console.log('✓ public/og.png');
})();
