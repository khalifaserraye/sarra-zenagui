/**
 * CV — VERSION B « PREMIUM »
 * Même contenu que la version ATS, mise en forme éditoriale cohérente avec le portfolio.
 * Le texte reste du vrai texte (sélectionnable) ; l'ordre du DOM suit l'ordre de lecture
 * (contenu principal puis colonne latérale), la grille CSS place la colonne à gauche.
 */
import {
  person,
  profileSummaryShort,
  software,
  experiencesBy,
  otherExperiences,
  officineSharedMissions,
  education,
  experiences,
  languages,
  qualitiesCv,
  interests,
  formatPeriod,
  type Experience,
  type YearMonth,
} from '../../src/content/profile';
import { esc, manropeFace, frauncesFace, extractionSafeCss, photoDataUri, qrDataUri } from './shared';

/** GitHub Pages, sous le compte de Sarra : adresse publique officielle du portfolio. */
const PORTFOLIO_URL = 'https://sarrazenagui.github.io/sarra-zenagui/';

const C = {
  ink: '#12332b',
  forest: '#1f4d43',
  teal: '#2f8478',
  mint: '#8fd5c7',
  sage: '#9db8a7',
  sage100: '#e6eee8',
  ivory: '#fbfaf6',
  beige: '#f2ece1',
  text: '#26302c',
  muted: '#55635d',
};

const icon = {
  pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
};
const svgIcon = (p: string) =>
  `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

function place(e: { city: string; country?: string }) {
  return e.country ? `${e.city}, ${e.country}` : e.city;
}

/* ---------------- Frise chronologique (réponse à « Réorganiser la chronologie ») ---------------- */

function ymToX(ym: YearMonth | null, x0: number, w: number, from: number, to: number): number {
  const now = new Date();
  const [y, m] = ym ? ym.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return x0 + ((y + (m - 1) / 12 - from) / (to - from)) * w;
}

function frieze(): string {
  const from = 2014;
  const to = new Date().getFullYear() + 1;
  const W = 520;
  const labelW = 112;
  const barW = W - labelW - 4;
  const laneH = 12.5;
  const lanes: { label: string; color: string; spans: { s: YearMonth; e: YearMonth | null; color?: string }[] }[] = [
    {
      label: 'Formation',
      color: C.sage,
      spans: education
        .filter((e) => e.id !== 'bac')
        .map((e) => ({ s: e.start, e: e.end, color: e.id === 'pharmacie' ? C.sage : C.forest })),
    },
    { label: 'Officine', color: C.forest, spans: experiencesBy('officine').map((e) => ({ s: e.start, e: e.end })) },
    {
      label: 'Hôpital, industrie',
      color: C.teal,
      spans: experiences.filter((e) => e.category === 'hopital-industrie').map((e) => ({ s: e.start, e: e.end })),
    },
    {
      label: 'Recherche, international',
      color: C.mint,
      spans: experiences.filter((e) => e.category === 'recherche-international').map((e) => ({ s: e.start, e: e.end })),
    },
  ];
  const H = lanes.length * laneH + 13;
  let out = `<svg class="frieze" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frise chronologique du parcours, de ${from} à aujourd’hui">`;
  // grille des années
  for (let y = from; y <= to; y++) {
    const x = ymToX(`${y}-01` as YearMonth, labelW, barW, from, to);
    out += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="0" y2="${lanes.length * laneH}" stroke="${C.sage100}" stroke-width="0.8"/>`;
    if (y < to && (y - from) % 2 === 0)
      out += `<text x="${(x + 1).toFixed(1)}" y="${lanes.length * laneH + 10.5}" font-size="7.8" fill="${C.muted}">${y}</text>`;
  }
  lanes.forEach((lane, i) => {
    const cy = i * laneH + laneH / 2;
    out += `<text x="0" y="${cy + 2.6}" font-size="8.6" font-weight="600" fill="${C.ink}">${esc(lane.label)}</text>`;
    out += `<line x1="${labelW}" x2="${labelW + barW}" y1="${cy}" y2="${cy}" stroke="${C.sage100}" stroke-width="5" stroke-linecap="round"/>`;
    for (const sp of lane.spans) {
      const x1 = ymToX(sp.s, labelW, barW, from, to);
      // fin de mois incluse
      const x2 = Math.max(ymToX(sp.e, labelW, barW, from, to) + barW / ((to - from) * 12), x1 + 2.5);
      out += `<line x1="${x1.toFixed(1)}" x2="${x2.toFixed(1)}" y1="${cy}" y2="${cy}" stroke="${sp.color ?? lane.color}" stroke-width="5" stroke-linecap="round"/>`;
    }
  });
  out += '</svg>';
  return out;
}

/* ---------------- Blocs ---------------- */

function officineItem(e: Experience): string {
  return `<li class="tl-item">
  <div class="tl-head"><span><span class="org">${esc(e.organization)}</span> <span class="tl-sub">· ${esc(e.city)}${e.role ? ` · ${esc(e.role)}` : ''}</span>${e.contract ? ` <span class="badge">${e.contract}</span>` : ''}</span><span class="date">${formatPeriod(e.start, e.end)}</span></div>
  ${e.missions?.length ? `<p class="desc">${e.missions.map(esc).join(' · ')}</p>` : ''}
</li>`;
}

/** Stages de recherche courts regroupés sur une seule entrée. */
function compactItem(list: Experience[]): string {
  if (!list.length) return '';
  const first = list[list.length - 1];
  const last = list[0];
  const parts = list.map(
    (e) => `${esc(e.organization)}${e.organizationDetail ? ` (${esc(e.organizationDetail)})` : ''}, ${formatPeriod(e.start, e.end)}`,
  );
  const cities = [...new Set(list.map((e) => e.city))].join(', ');
  return `<li class="tl-item">
  <div class="tl-head"><span class="org">Stages de recherche · <span class="tl-sub">${esc(cities)}</span></span><span class="date">${first.start.slice(0, 4)} – ${(last.end ?? last.start).slice(0, 4)}</span></div>
  <p class="desc">${parts.join(' · ')}</p>
</li>`;
}

function otherItem(e: Experience): string {
  const org = e.organizationDetail ? `${e.organization} — ${e.organizationDetail}` : e.organization;
  const head = e.role ? `${esc(e.role)}` : esc(org);
  const sub = e.role ? `${esc(org)} · ${esc(place(e))}` : esc(place(e));
  const lines = [...(e.cvNote ? [e.cvNote] : []), ...(e.missions ?? [])];
  return `<li class="tl-item">
  <div class="tl-head"><span class="org">${head}</span><span class="date">${formatPeriod(e.start, e.end)}</span></div>
  <div class="tl-sub">${sub}${e.contract ? ` · <span class="badge">${e.contract}</span>` : ''}</div>
  ${lines.length ? `<p class="desc">${lines.map(esc).join(' · ')}</p>` : ''}
</li>`;
}

function renderOthers(list: Experience[]): string {
  // Les stages courts (compactInCv) sont regroupés à l'emplacement du plus récent d'entre eux.
  const compact = list.filter((e) => e.compactInCv);
  let done = false;
  return list
    .map((e) => {
      if (!e.compactInCv) return otherItem(e);
      if (done) return '';
      done = true;
      return compactItem(compact);
    })
    .join('');
}

export async function premiumHtml(): Promise<string> {
  const photo = photoDataUri();
  const qr = await qrDataUri(PORTFOLIO_URL);
  const officine = experiencesBy('officine');
  const others = otherExperiences();

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${esc(person.fullName)} — CV ${esc(person.targetTitle)}</title>
<meta name="author" content="${esc(person.fullName)}">
<style>
${manropeFace()}
${frauncesFace()}
${extractionSafeCss}
@page{size:A4;margin:0;}
html,body{margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
body{font-family:'Manrope',Arial,sans-serif;color:${C.text};font-size:8.6pt;line-height:1.42;background:${C.ivory};}
.page{width:210mm;height:297mm;overflow:hidden;display:grid;grid-template-columns:66mm 1fr;grid-template-areas:"aside main";position:relative;}
main{grid-area:main;padding:10.5mm 11mm 8mm 10mm;position:relative;}
aside{grid-area:aside;background:${C.ink};color:#eef4f0;padding:10.5mm 7.5mm 9mm 8.5mm;position:relative;overflow:hidden;}
.ic{width:9.5pt;height:9.5pt;flex:none;color:${C.mint};margin-top:1.2pt;}
/* décor */
.hexes{position:absolute;right:-6mm;top:-4mm;width:58mm;opacity:.11;pointer-events:none;}
.aside-deco{position:absolute;left:-20mm;bottom:-24mm;width:80mm;opacity:.10;pointer-events:none;}
/* photo */
.photo{width:42mm;height:50mm;margin:0 auto 6mm;border-radius:22mm 22mm 4mm 4mm;overflow:hidden;position:relative;
  box-shadow:0 0 0 1.3mm ${C.forest},0 0 0 1.7mm ${C.mint};}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block;transform:scale(1.35);transform-origin:50% 20%;}
/* sidebar */
aside h2{font-family:'Manrope';font-size:7.4pt;letter-spacing:.08em;text-transform:uppercase;color:${C.mint};margin:5.2mm 0 2mm;font-weight:800;}
aside h2:first-of-type{margin-top:0;}
.contact p{display:flex;gap:5pt;margin:0 0 3pt;font-size:8pt;word-break:break-word;}
.chips{display:flex;flex-wrap:wrap;gap:3pt;margin:0;padding:0;list-style:none;}
.chips li{border:0.7pt solid rgba(143,213,199,.45);border-radius:20pt;padding:1.4pt 6pt;font-size:7.5pt;line-height:1.35;}
.kv{margin:0;padding:0;list-style:none;}
.kv li{display:flex;justify-content:space-between;border-bottom:0.5pt solid rgba(255,255,255,.12);padding:1.6pt 0;font-size:8pt;}
.kv li span:last-child{color:#bcd6cc;}
aside p.plain{margin:0;font-size:8pt;color:#dfe9e3;}
.qr{display:flex;flex-direction:column;align-items:flex-start;gap:2mm;color:inherit;text-decoration:none;}
.qr img{width:17mm;height:17mm;border-radius:2mm;background:#fff;padding:1.5mm;flex:none;}
.qr span{font-size:6.8pt;line-height:1.3;color:#bcd6cc;overflow-wrap:break-word;text-decoration:underline;}
/* en-tête */
.kicker{font-size:7.4pt;letter-spacing:.08em;text-transform:uppercase;color:${C.teal};font-weight:800;margin:0 0 2mm;}
h1{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:30pt;line-height:1;margin:0;color:${C.ink};letter-spacing:-.01em;}
.title{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:400;font-size:15pt;color:${C.teal};margin:2.2mm 0 1.2mm;}
.degree{margin:0;font-size:8.4pt;color:${C.muted};font-weight:600;}
.rule{height:0.8pt;background:linear-gradient(90deg,${C.teal},${C.mint} 40%,transparent);margin:3.6mm 0 3.4mm;border:0;}
.summary{margin:0;font-size:8.8pt;line-height:1.5;color:${C.text};}
main h2{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:12.5pt;color:${C.ink};margin:4.4mm 0 2mm;display:flex;align-items:center;gap:6pt;}
main h2::after{content:"";flex:1;height:0.6pt;background:${C.sage100};}
main h2 .n{font-family:'Manrope';font-size:7pt;font-weight:800;color:${C.teal};letter-spacing:.1em;}
.frieze{width:100%;height:auto;display:block;font-family:'Manrope';margin-top:1mm;}
/* timeline */
.tl{list-style:none;margin:0;padding:0 0 0 9pt;border-left:0.9pt solid ${C.sage100};}
.tl-item{position:relative;margin:0 0 1.1mm;break-inside:avoid;}
.tl-item::before{content:"";position:absolute;left:-12.3pt;top:2.6pt;width:5.4pt;height:5.4pt;border-radius:50%;background:${C.ivory};border:1.3pt solid ${C.teal};}
.tl-head{display:flex;justify-content:space-between;gap:8pt;align-items:baseline;}
.org{font-weight:700;color:${C.ink};font-size:8.9pt;}
.date{font-size:7.8pt;color:${C.teal};font-weight:700;white-space:nowrap;}
.tl-sub{color:${C.muted};font-size:8pt;font-weight:500;}
.badge{display:inline-block;background:${C.sage100};color:${C.forest};border-radius:8pt;padding:0 4.5pt;font-size:7pt;font-weight:800;letter-spacing:.04em;}
.desc{margin:.6mm 0 0;font-size:8.2pt;}
.missions-box{background:${C.beige};border-radius:3mm;padding:2.2mm 3.2mm 2.2mm 3mm;margin:.6mm 0 0;}
.missions-box p{margin:0 0 1mm;font-weight:700;color:${C.forest};font-size:8pt;}
.missions-box ul{margin:0;padding-left:10pt;}
.missions-box li{margin:0 0 .4mm;font-size:8.2pt;}
.missions-box li::marker{color:${C.teal};}
.edu{list-style:none;margin:0;padding:0;}
.edu li{margin:0 0 2.6mm;font-size:8pt;line-height:1.38;display:flex;flex-direction:column;}
.edu strong{font-weight:700;color:#fff;}
.edu span{color:#dfe9e3;}
.edu .edu-date{color:${C.mint};font-weight:700;font-size:7.6pt;}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm;}
</style>
</head>
<body>
<div class="page">
<main>
  <svg class="hexes" viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C.teal}" stroke-width="2">
    <polygon points="100,20 169,60 169,140 100,180 31,140 31,60"/>
    <polygon points="100,42 150,71 150,129 100,158 50,129 50,71"/>
    <line x1="100" y1="20" x2="100" y2="0"/><line x1="169" y1="140" x2="200" y2="158"/>
    <circle cx="100" cy="0" r="6"/><circle cx="200" cy="158" r="6"/>
  </svg>
  <h1>${esc(person.fullName)}</h1>
  <p class="title">${esc(person.targetTitle)}</p>
  <hr class="rule">
  <p class="summary">${esc(profileSummaryShort)}</p>

  <h2><span class="n">01</span>Parcours en un coup d’œil</h2>
  ${frieze()}

  <h2><span class="n">02</span>Expérience en officine</h2>
  <ul class="tl">${officine.map(officineItem).join('')}</ul>
  ${
    officineSharedMissions.length
      ? `<div class="missions-box"><p>Missions exercées au cours de ces expériences</p><ul>${officineSharedMissions
          .map((m) => `<li>${esc(m)}</li>`)
          .join('')}</ul></div>`
      : ''
  }

  <h2><span class="n">03</span>Hôpital, industrie et recherche</h2>
  <ul class="tl">${renderOthers(others)}</ul>
</main>

<aside>
  <svg class="aside-deco" viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="${C.mint}" stroke-width="1.4">
    <circle cx="100" cy="100" r="90"/><circle cx="100" cy="100" r="62"/><circle cx="70" cy="80" r="14"/><circle cx="128" cy="118" r="9"/><circle cx="118" cy="70" r="5"/>
  </svg>
  ${photo ? `<div class="photo"><img src="${photo}" alt="Portrait de ${esc(person.fullName)}"></div>` : ''}
  <h2>Contact</h2>
  <div class="contact">
    <p>${svgIcon(icon.pin)}<span>${esc(person.location)}</span></p>
    <p>${svgIcon(icon.phone)}<span>${esc(person.phoneDisplay)}</span></p>
    <p>${svgIcon(icon.mail)}<span>${esc(person.email)}</span></p>
    <p>${svgIcon(icon.linkedin)}<span>${esc(person.linkedinLabel)}</span></p>
  </div>
  <h2>Formation</h2>
  <ul class="edu">${education
    .map(
      (ed) => `<li><strong>${esc(ed.title)}${ed.field ? `, ${esc(ed.field.toLowerCase())}` : ''}</strong>
      <span>${esc(ed.institution || ed.school)}${ed.institution ? '' : `, ${esc(place(ed))}`}</span>
      <span class="edu-date">${ed.id === 'bac' ? ed.end.slice(0, 4) : `${formatPeriod(ed.start, ed.end)}`}</span></li>`,
    )
    .join('')}</ul>
  <h2>Logiciels</h2>
  <ul class="chips">${software.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
  <h2>Langues</h2>
  <ul class="kv">${languages.map((l) => `<li><span>${l.name}</span><span>${l.level}</span></li>`).join('')}</ul>
  <h2>Qualités</h2>
  <p class="plain">${esc(qualitiesCv)}</p>
  <h2>Centres d’intérêt</h2>
  <p class="plain">${esc(interests)}</p>
  <h2>Portfolio</h2>
  <a class="qr" href="${PORTFOLIO_URL}">
    <img src="${qr}" alt="QR code vers le portfolio de Sarra Zenagui" width="68" height="68">
    <span>sarrazenagui.github.io/sarra-zenagui</span>
  </a>
</aside>
</div>
</body>
</html>`;
}
