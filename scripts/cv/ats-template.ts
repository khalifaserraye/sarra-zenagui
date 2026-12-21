/**
 * CV — VERSION A « ATS »
 * Une colonne, titres de rubriques standards, aucun tableau, aucune icône, aucune image,
 * rien dans les en-têtes / pieds de page, coordonnées en texte brut, dates MM/AAAA.
 */
import {
  person,
  profileSummary,
  keySkills,
  software,
  experiencesBy,
  otherExperiences,
  officineSharedMissions,
  education,
  languages,
  qualitiesCv,
  interests,
  formatPeriod,
  type Experience,
} from '../../src/content/profile';
import { esc, manropeFace, extractionSafeCss } from './shared';

function place(e: { city: string; country?: string }) {
  return e.country ? `${e.city}, ${e.country}` : e.city;
}
/** « Université de Bordeaux, Bordeaux » → on n'ajoute pas la ville si elle figure déjà. */
function withCity(where: string, e: { city: string; country?: string }) {
  return where.includes(e.city) ? (e.country ? `${where}, ${e.country}` : where) : `${where}, ${place(e)}`;
}

/**
 * Deux lignes en flux simple (pas de colonne de dates alignée à droite : à l'extraction,
 * une colonne de dates est souvent détachée de son intitulé).
 *   Ligne 1 : intitulé (ou structure) en gras
 *   Ligne 2 : structure / lieu | contrat | dates
 */
function expLine(e: Experience): string {
  const org = e.organizationDetail ? `${e.organization} (${e.organizationDetail})` : e.organization;
  const head = e.role ? `<strong>${esc(e.role)}</strong> — ${esc(org)}` : `<strong>${esc(org)}</strong>`;
  const meta = [place(e), e.contract, formatPeriod(e.start, e.end)].filter(Boolean).join(' | ');
  return `<p class="job">${head}</p><p class="meta">${esc(meta)}</p>`;
}

function expBlock(e: Experience): string {
  const items = [...(e.cvNote ? [e.cvNote] : []), ...(e.missions ?? [])];
  const list = items.length ? `<ul>${items.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>` : '';
  return `<div class="entry">${expLine(e)}${list}</div>`;
}

export function atsHtml(): string {
  const officine = experiencesBy('officine');
  const others = otherExperiences();
  const anyOwnMissions = officine.some((e) => e.missions?.length);

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${esc(person.fullName)} — CV ${esc(person.targetTitle)}</title>
<meta name="author" content="${esc(person.fullName)}">
<meta name="description" content="CV de ${esc(person.fullName)}, ${esc(person.headline)} — ${esc(person.targetTitle)}">
<meta name="keywords" content="pharmacien adjoint, pharmacienne adjointe, officine, docteur en pharmacie, délivrance, ordonnances, conseil pharmaceutique, vaccination, TROD angine, dermocosmétique, phytothérapie, aromathérapie, Winpharma, LGPI, Périphar">
<style>
${manropeFace()}
${extractionSafeCss}
@page{size:A4;margin:15mm 18mm 14mm;}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;}
body{margin:0;font-family:'Manrope',Arial,sans-serif;font-size:10.2pt;line-height:1.42;color:#1b1f1d;}
h1{font-size:22pt;font-weight:800;letter-spacing:.01em;margin:0;color:#12332b;line-height:1.1;}
.title{font-size:13pt;font-weight:700;color:#1f5a4c;margin:3pt 0 1pt;}
.degree{margin:0;font-weight:500;}
.contact{margin:3pt 0 0;}
h2{font-size:10.8pt;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#12332b;
   margin:13pt 0 5pt;padding-bottom:2pt;border-bottom:0.8pt solid #1f5a4c;break-after:avoid;}
h3{font-size:10.4pt;font-weight:800;color:#1f5a4c;margin:8pt 0 3pt;break-after:avoid;}
p{margin:0;}
.summary{text-align:left;}
.skills p{margin:0 0 2.5pt;}
.skills strong{font-weight:700;}
.entry{margin:0 0 5pt;break-inside:avoid;}
.job strong{font-weight:700;}
.meta{color:#3c4a44;font-weight:500;}
ul{margin:1pt 0 0;padding-left:13pt;}
li{margin:0 0 .6pt;}
.missions-intro{margin:3pt 0 0;font-style:normal;font-weight:600;}
.line p{margin:0 0 1.5pt;}
</style>
</head>
<body>
<header>
  <h1>${esc(person.fullName.toUpperCase())}</h1>
  <p class="title">${esc(person.targetTitle)}</p>
  <p class="degree">${esc(person.degreeShort)}</p>
  <p class="contact">${esc(person.location)} | ${esc(person.phoneDisplay)} | ${esc(person.email)} | ${esc(person.linkedinLabel)}</p>
</header>

<section>
  <h2>Profil professionnel</h2>
  <p class="summary">${esc(profileSummary)}</p>
</section>

<section class="skills">
  <h2>Compétences clés</h2>
  ${keySkills.map((s) => `<p><strong>${esc(s.label)} :</strong> ${esc(s.items)}</p>`).join('\n  ')}
  <p><strong>Logiciels officinaux :</strong> ${software.join(', ')}</p>
</section>

<section>
  <h2>Expérience professionnelle</h2>
  <h3>Officine</h3>
  ${officine.map((e) => (anyOwnMissions ? expBlock(e) : `<div class="entry">${expLine(e)}</div>`)).join('\n  ')}
  ${
    officineSharedMissions.length
      ? `<p class="missions-intro">Missions exercées au cours de ces expériences en officine :</p>
  <ul>${officineSharedMissions.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`
      : ''
  }
  <h3>Hôpital, industrie et recherche</h3>
  ${others.map(expBlock).join('\n  ')}
</section>

<section>
  <h2>Formation</h2>
  ${education
    .map((ed) => {
      const title = ed.field ? `${ed.title}, ${ed.field.toLowerCase()}` : ed.title;
      const where = [ed.school, ed.institution].filter(Boolean).join(', ');
      return `<div class="entry"><p class="job"><strong>${esc(title)}</strong></p><p class="meta">${esc(withCity(where, ed))} | ${formatPeriod(ed.start, ed.end)}</p></div>`;
    })
    .join('\n  ')}
</section>

<section class="line">
  <h2>Langues</h2>
  <p>${languages.map((l) => `${l.name} : ${l.level.toLowerCase()}`).join(' | ')}</p>
</section>

<section class="line">
  <h2>Qualités professionnelles</h2>
  <p>${esc(qualitiesCv)}</p>
</section>

<section class="line">
  <h2>Centres d’intérêt</h2>
  <p>${esc(interests)}</p>
</section>
</body>
</html>`;
}
