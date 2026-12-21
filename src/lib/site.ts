/** Configuration publique du site. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://sarra-zenagui.vercel.app').replace(/\/$/, '');
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
/** Point d'envoi optionnel du formulaire (Formspree, Getform…). Vide = mailto. */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

/** Préfixe un chemin de /public avec le basePath (les <a href> bruts ne sont pas préfixés par Next). */
export function asset(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export const NAV = [
  { id: 'apropos', label: 'À propos' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'expertises', label: 'Expertises' },
  { id: 'formation', label: 'Formation' },
  { id: 'contact', label: 'Contact' },
] as const;
