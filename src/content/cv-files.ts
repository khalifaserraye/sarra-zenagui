/**
 * Noms des fichiers CV : partagés entre le générateur (scripts/build-cv.ts)
 * et les boutons de téléchargement du portfolio.
 */
export const CV_FILES = {
  ats: 'Sarra-Zenagui-CV-Pharmacienne-Adjointe.pdf',
  premium: 'Sarra-Zenagui-CV-Pharmacienne-Adjointe-Design.pdf',
  docx: 'Sarra-Zenagui-CV-Pharmacienne-Adjointe.docx',
} as const;

/** Chemins publics (servis depuis /public/cv). */
export const CV_URLS = {
  ats: `/cv/${CV_FILES.ats}`,
  premium: `/cv/${CV_FILES.premium}`,
} as const;
