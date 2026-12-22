/**
 * SOURCE UNIQUE DE VÉRITÉ — parcours de Sarra Zenagui.
 *
 * Ce fichier alimente à la fois :
 *   - le portfolio (Next.js) ;
 *   - les CV générés par `npm run cv` (PDF ATS, PDF premium, DOCX ATS).
 *
 * RÈGLE : toute information provient du CV d’origine (02/2026). Rien n’est inventé.
 * Les champs marqués `// À CONFIRMER` attendent une validation de Sarra
 * (voir livrables/1-Diagnostic-du-CV.md, § 4).
 *
 * Pour ajouter un intitulé de poste : renseigner `role` sur l’expérience concernée.
 * Pour ventiler les missions par officine : renseigner `missions` sur chaque officine ;
 * le bloc commun `officineSharedMissions` peut alors être vidé.
 */

export type Category = 'officine' | 'hopital-industrie' | 'recherche-international';

/** Date au format AAAA-MM ; `null` = poste en cours. */
export type YearMonth = `${number}-${string}`;

export interface Experience {
  id: string;
  category: Category;
  /** Structure (pharmacie, institut, service…) */
  organization: string;
  /** Complément de structure (tutelle, établissement) */
  organizationDetail?: string;
  /** Intitulé du poste — uniquement s’il figure dans le CV d’origine ou est confirmé. */
  role?: string;
  contract?: 'CDI' | 'CDD' | 'Stage';
  city: string;
  country?: string;
  start: YearMonth;
  end: YearMonth | null;
  /** Courte phrase de contexte, factuelle (portfolio). */
  context?: string;
  /** Précision affichée dans les CV (sinon seules les missions le sont). */
  cvNote?: string;
  /** Missions / compétences mobilisées propres à ce poste. */
  missions?: string[];
  /** Mots-clés affichés sous forme de puces dans le portfolio. */
  tags?: string[];
  /** Dans le CV ATS, regrouper les stages courts sur une ligne. */
  compactInCv?: boolean;
}

export interface Education {
  id: string;
  title: string;
  field?: string;
  school: string;
  institution: string;
  city: string;
  country?: string;
  start: YearMonth;
  end: YearMonth;
  note?: string;
}

/* ------------------------------------------------------------------ */
/* Identité                                                            */
/* ------------------------------------------------------------------ */

export const person = {
  firstName: 'Sarra',
  lastName: 'Zenagui',
  fullName: 'Sarra Zenagui',
  /** Annotation « Titre : Poste » — à adapter à l’intitulé exact de chaque annonce. */
  targetTitle: 'Pharmacienne adjointe en officine',
  headline: "Pharmacienne diplômée d’État",
  degreeShort: "Docteur en pharmacie — Diplôme d’État, Université de Montpellier (2023)",
  /** Adresse volontairement réduite à l’arrondissement (inutile et exposée sur un CV public). */
  location: 'Paris (75019)',
  phoneDisplay: '+33 6 30 27 85 87',
  phoneHref: 'tel:+33630278587',
  email: 'zenagui.sarra@hotmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sarra-zenagui22',
  linkedinLabel: 'linkedin.com/in/sarra-zenagui22',
  searching: 'CDI de pharmacienne adjointe en officine',
} as const;

/* ------------------------------------------------------------------ */
/* Profil (annotation : « à adapter selon l’annonce »)                 */
/* ------------------------------------------------------------------ */

/**
 * Profil par défaut, utilisé dans les CV.
 * « Plus de 3 ans » = calcul sur les dates du CV d’origine (CDD + CDI, 05/2019 → 02/2026 ≈ 40 mois).
 */
export const profileSummary =
  "Pharmacienne diplômée d’État (Université de Montpellier, 2023), plus de 3 ans d’expérience en officine depuis 2022 en Île-de-France et à Bordeaux. " +
  'Délivrance et analyse des ordonnances, dispensation des antibiotiques sous protocole (angine, cystite), ' +
  'conseil pharmaceutique en phytothérapie, aromathérapie, dermocosmétique et micronutrition, ' +
  'vaccination, TROD angine et cystite, tests COVID-grippe, gestion des commandes et du stock, supervision de l’équipe. ' +
  'Une expérience hospitalière en urgences psychiatriques et un Master 2 international de neurosciences, ' +
  'avec des expériences de recherche en France et en Suède, complètent ce parcours. ' +
  'Recherche un CDI de pharmacienne adjointe en officine.';

/** Profil court (CV premium, portfolio). */
export const profileSummaryShort =
  "Docteur en pharmacie — Diplôme d’État, Université de Montpellier (2023), plus de 3 ans d’expérience en officine en Île-de-France et à Bordeaux : " +
  'autonome, flexible, adaptable à plusieurs officines ; formée à la vaccination, aux TROD angine et cystite ' +
  'et à la dispensation des antibiotiques sous protocole, à l’aise en conseil associé en dermocosmétique, micronutrition et phytothérapie. ' +
  'Maîtrise de Winpharma et LGPI. Expérience hospitalière en urgences psychiatriques et Master 2 international de neurosciences.';

/** Variantes prêtes à l’emploi — voir livrables/2-Guide-adapter-le-CV-a-une-offre.md */
export const profileVariants = {
  conseil:
    "Pharmacienne diplômée d’État, plus de 3 ans d’expérience en officine, attachée au conseil et à l’accompagnement des patients. " +
    'Conseil associé à la délivrance, en phytothérapie, aromathérapie, dermocosmétique et micronutrition ; écoute active et accompagnement des patients. ' +
    'Expérience hospitalière en urgences psychiatriques et Master 2 de neurosciences. ' +
    'Recherche un CDI de pharmacienne adjointe dans une officine tournée vers le conseil.',
  services:
    "Pharmacienne diplômée d’État, plus de 3 ans d’expérience en officine en Île-de-France et à Bordeaux. " +
    'Délivrance et analyse des ordonnances, dispensation des antibiotiques sous protocole (angine, cystite), vaccination, ' +
    'TROD angine et cystite, tests COVID-grippe, supervision de l’équipe, gestion des commandes et du stock. Habituée à Winpharma, LGPI et Périphar. ' +
    'Recherche un CDI de pharmacienne adjointe.',
  dermo:
    "Pharmacienne diplômée d’État, plus de 3 ans d’expérience en officine, avec une pratique du conseil en dermocosmétique, " +
    'phytothérapie et aromathérapie. Délivrance et analyse des ordonnances, dispensation des antibiotiques sous protocole, ' +
    'conseil et vente, vaccination et TROD angine et cystite. ' +
    'Recherche un CDI de pharmacienne adjointe dans une officine à forte activité parapharmacie.',
} as const;

/** Accroche du portfolio (première personne, ton plus humain). */
export const heroIntro =
  "Pharmacienne diplômée de l’Université de Montpellier, je mets la rigueur scientifique acquise à l’hôpital et en laboratoire au service d’une officine de proximité : analyser, conseiller, accompagner chaque patient.";

/* ------------------------------------------------------------------ */
/* Expériences                                                         */
/* ------------------------------------------------------------------ */

export const experiences: Experience[] = [
  // ---------- OFFICINE (antéchronologique) ----------
  {
    id: 'bois-de-boulogne',
    category: 'officine',
    organization: 'Pharmacie du Bois de Boulogne',
    // role: 'Pharmacienne adjointe', // À CONFIRMER
    contract: 'CDI',
    city: 'Neuilly-sur-Seine',
    start: '2024-09',
    end: '2026-09',
    context: 'CDI en officine jusqu’en 09/2026.',
  },
  {
    id: 'hauts-de-saint-cloud',
    category: 'officine',
    organization: 'Pharmacie des Hauts de Saint-Cloud', // À CONFIRMER : « Pharmacie Hauts de Saint-Cloud » dans le CV d’origine
    contract: 'CDI',
    city: 'Saint-Cloud',
    start: '2023-09',
    end: '2024-09',
    context: 'Premier CDI en officine ; diplôme d’État obtenu pendant ce poste (12/2023).',
  },
  {
    id: 'metro-simplon',
    category: 'officine',
    organization: 'Pharmacie Metro Simplon',
    contract: 'CDD',
    city: 'Paris',
    start: '2023-02',
    end: '2023-04',
    context: 'Mission en CDD dans une officine parisienne.',
  },
  {
    id: 'bachoue',
    category: 'officine',
    organization: 'Pharmacie de Bachoue',
    contract: 'CDD',
    city: 'Bordeaux',
    start: '2022-09',
    end: '2023-01',
    context: 'CDD à Bordeaux, après le Master 2 de neurosciences.',
  },
  {
    id: 'mont-valerien',
    category: 'officine',
    organization: 'Pharmacie du Centre le Mont-Valérien',
    contract: 'CDD',
    city: 'Nanterre',
    start: '2019-05',
    end: '2019-07',
    context: 'CDD pendant les études de pharmacie.',
  },
  {
    id: 'village-sante',
    category: 'officine',
    organization: 'Pharmacie du Village Santé',
    contract: 'Stage',
    city: 'Montpellier',
    start: '2017-07',
    end: '2017-08',
    context: 'Stage en officine pendant les études de pharmacie.',
  },

  // ---------- HÔPITAL, INDUSTRIE, RECHERCHE ET INTERNATIONAL (antéchronologique) ----------
  {
    id: 'alwis',
    category: 'recherche-international',
    organization: 'ALWiS',
    organizationDetail: 'Algerian Women in Science',
    role: 'Coordination de projet, puis ateliers d’apprentissage',
    city: 'À distance', // À CONFIRMER : modalité exacte (à distance ?) et dates précises des deux phases
    country: 'Algérie',
    start: '2022-10',
    end: '2023-09',
    context: 'Conception et coordination du projet, puis animation d’ateliers d’apprentissage.',
    tags: ['Coordination de projet', 'International'],
  },
  {
    id: 'iins-cnrs',
    category: 'recherche-international',
    organization: 'Institut interdisciplinaire de neurosciences',
    organizationDetail: 'CNRS',
    role: 'Assistante de recherche',
    city: 'Bordeaux',
    start: '2021-01',
    end: '2021-07',
    context: 'Recherche en neurosciences, en parallèle du Master 2 international de neurosciences.',
    cvNote: 'Recherche en neurosciences, en parallèle du Master 2.',
    tags: ['Neurosciences', 'Recherche', 'Master 2'],
  },
  {
    id: 'sahlgrenska',
    category: 'recherche-international',
    organization: 'Institut des neurosciences et de physiologie',
    organizationDetail: 'Académie Sahlgrenska',
    role: 'Assistante de recherche',
    city: 'Göteborg',
    country: 'Suède',
    start: '2020-04',
    end: '2020-09',
    context: 'Recherche en neurosciences et physiologie, dans un laboratoire à l’étranger.',
    tags: ['Neurosciences', 'Physiologie', 'International'],
  },
  {
    id: 'urgences-psy',
    category: 'hopital-industrie',
    organization: 'Service des urgences psychiatriques et post-psychiatriques',
    // organizationDetail: 'CHU de Montpellier', // À CONFIRMER
    city: 'Montpellier',
    start: '2019-10',
    end: '2020-03',
    context: 'Expérience hospitalière en psychiatrie d’urgence.',
    missions: [
      'Entretiens cliniques avec les patients',
      'Prévention des conduites suicidaires',
      'Analyse des prélèvements biologiques', // À CONFIRMER : rattachement hôpital ou GéoPharm
    ],
    tags: ['Entretien clinique', 'Santé mentale', 'Prévention'],
  },
  {
    id: 'aiesec-busan',
    category: 'recherche-international',
    organization: 'AIESEC',
    organizationDetail: 'Université nationale de Busan',
    role: 'Chargée d’ateliers d’apprentissage',
    city: 'Busan',
    country: 'Corée du Sud',
    start: '2019-08',
    end: '2019-09',
    context: 'Expérience éducative et internationale : animation d’ateliers d’apprentissage.',
    tags: ['Pédagogie', 'International'],
  },
  {
    id: 'inm-inserm',
    category: 'recherche-international',
    organization: 'Institut des neurosciences de Montpellier',
    organizationDetail: 'Inserm',
    contract: 'Stage',
    city: 'Montpellier',
    start: '2019-03',
    end: '2019-04',
    context: 'Stage de recherche en neurosciences.',
    tags: ['Neurosciences', 'Laboratoire'],
    compactInCv: true,
  },
  {
    id: 'cbs-cnrs',
    category: 'recherche-international',
    organization: 'Centre de biochimie structurale',
    organizationDetail: 'CNRS',
    contract: 'Stage',
    city: 'Montpellier',
    start: '2018-08',
    end: '2018-08',
    context: 'Stage de recherche en biochimie structurale.',
    tags: ['Biochimie', 'Laboratoire'],
    compactInCv: true,
  },
  {
    id: 'geopharm',
    category: 'hopital-industrie',
    organization: 'GéoPharm',
    organizationDetail: 'service contrôle qualité',
    city: 'Oran',
    country: 'Algérie',
    start: '2018-06',
    end: '2018-07',
    context: 'Expérience industrielle au sein d’un service de contrôle qualité.',
    missions: ['Contrôle chimique et bactériologique des lots de médicaments'],
    tags: ['Contrôle qualité', 'Industrie', 'Bactériologie'],
  },
];

/**
 * Missions exercées en officine (rubrique « Compétences acquises » du CV d’origine).
 * Le CV d’origine ne précise pas dans quelle officine chacune a été exercée :
 * elles restent donc rattachées à l’ensemble du bloc officine. // À CONFIRMER
 */
export const officineSharedMissions: string[] = [
  'Délivrance des médicaments, analyse des ordonnances, dispensation des antibiotiques sous protocole (angine, cystite), conseil pharmaceutique associé',
  'Conseil en phytothérapie, aromathérapie, dermocosmétique et micronutrition',
  'Vaccination, TROD angine, cystite et tests COVID-grippe',
  'Vérification, transmission et réception des commandes ; mise à jour du stock',
  'Saisie des préparations magistrales et aide au préparatoire',
  'Supervision de l’équipe ; gestion des caisses',
  // 'Coopération avec le médecin traitant', // À AJOUTER quand la formulation exacte est confirmée (note illisible : « ... inferier »)
];

/* ------------------------------------------------------------------ */
/* Formation                                                           */
/* ------------------------------------------------------------------ */

export const education: Education[] = [
  {
    id: 'pharmacie',
    title: "Diplôme d’État de docteur en pharmacie",
    school: 'Faculté de pharmacie',
    institution: 'Université de Montpellier',
    city: 'Montpellier',
    start: '2014-09',
    end: '2023-12',
    note: 'Diplôme obtenu en 12/2023.', // date de soutenance : À CONFIRMER
  },
  {
    id: 'master-neuro',
    title: 'Master 2 international de neurosciences',
    field: 'Biologie',
    school: 'Collège Sciences et technologies',
    institution: 'Université de Bordeaux',
    city: 'Bordeaux',
    start: '2020-09',
    end: '2021-07',
  },
];

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

/** Compétences clés du CV ATS : une ligne par domaine, riches en mots-clés. */
export const keySkills: { label: string; items: string }[] = [
  {
    label: 'Dispensation',
    items: 'délivrance des médicaments, analyse des ordonnances, dispensation des antibiotiques sous protocole (angine, cystite), conseil pharmaceutique associé',
  },
  {
    label: 'Conseil et accompagnement',
    items: 'phytothérapie, aromathérapie, dermocosmétique et micronutrition, écoute active et accompagnement des patients, conseil et vente',
  },
  { label: 'Prévention et dépistage', items: 'vaccination, TROD angine, cystite, tests COVID-grippe' },
  {
    label: 'Gestion de l’officine',
    items: 'commandes (vérification, transmission, réception), stock, préparations magistrales (saisie), caisse, supervision de l’équipe',
  },
];

/** Expertises du portfolio — toutes issues du CV d’origine. Aucun niveau de maîtrise affiché. */
export const expertises: {
  id: string;
  title: string;
  text: string;
  group: 'Dispensation' | 'Conseil' | 'Prévention' | 'Gestion';
}[] = [
  { id: 'conseil', title: 'Conseil pharmaceutique', text: 'Un conseil adapté à chaque patient, associé à la délivrance et à la demande spontanée.', group: 'Conseil' },
  { id: 'delivrance', title: 'Délivrance des médicaments', text: 'Délivrance des médicaments, avec les explications nécessaires au bon usage du traitement.', group: 'Dispensation' },
  { id: 'ordonnances', title: 'Analyse des ordonnances', text: 'Analyse des prescriptions avant la délivrance.', group: 'Dispensation' },
  { id: 'antibiotiques', title: 'Dispensation sous protocole', text: 'Dispensation des antibiotiques sous protocole, après TROD positif (angine, cystite).', group: 'Dispensation' },
  { id: 'accompagnement', title: 'Accompagnement des patients', text: 'Écoute active et accompagnement, nourris par une expérience aux urgences psychiatriques.', group: 'Conseil' },
  { id: 'dermo', title: 'Dermocosmétique', text: 'Conseil en dermocosmétique et micronutrition, de la routine de soin aux besoins spécifiques.', group: 'Conseil' },
  { id: 'phyto', title: 'Phytothérapie', text: 'Conseil en phytothérapie, dans le respect des précautions et des interactions.', group: 'Conseil' },
  { id: 'aroma', title: 'Aromathérapie', text: 'Conseil en aromathérapie : usages, précautions d’emploi et contre-indications.', group: 'Conseil' },
  { id: 'vaccination', title: 'Vaccination', text: 'Vaccination à l’officine.', group: 'Prévention' },
  { id: 'trod', title: 'TROD angine et cystite', text: 'Réalisation des tests rapides d’orientation diagnostique de l’angine et de la cystite.', group: 'Prévention' },
  { id: 'tests', title: 'Tests COVID-grippe', text: 'Réalisation de tests de dépistage COVID-grippe à l’officine.', group: 'Prévention' },
  { id: 'stocks', title: 'Gestion des stocks', text: 'Commandes, réception, mise à jour du stock.', group: 'Gestion' },
  { id: 'preparations', title: 'Préparations magistrales', text: 'Saisie des préparations magistrales et aide au préparatoire.', group: 'Gestion' },
];

export const software = ['Winpharma', 'LGPI', 'Périphar'] as const;

export const languages: { name: string; level: string; greeting: string; lang: string; dir?: 'rtl' }[] = [
  { name: 'Français', level: 'Bilingue', greeting: 'Bonjour', lang: 'fr' },
  { name: 'Arabe', level: 'Bilingue', greeting: 'مرحبا', lang: 'ar', dir: 'rtl' },
  { name: 'Anglais', level: 'Expérimenté', greeting: 'Hello', lang: 'en' },
  { name: 'Espagnol', level: 'Élémentaire', greeting: 'Hola', lang: 'es' },
];

/**
 * Savoir-être (CV d’origine) + savoir-faire relationnel.
 * Les titres viennent du CV d’origine ; les phrases d’illustration sont rédactionnelles (à valider par Sarra).
 */
export const qualities: { title: string; text: string }[] = [
  { title: 'Esprit d’équipe', text: 'Travailler en confiance avec titulaires, adjoints et préparateurs.' },
  { title: 'Adaptabilité', text: 'Six officines, des expériences en France, en Algérie, en Suède et en Corée du Sud.' },
  { title: 'Créativité', text: 'Chercher la solution juste pour chaque patient et chaque situation.' },
  { title: 'Esprit d’initiative', text: 'Anticiper les besoins de l’officine et de ses patients.' },
  { title: 'Organisation', text: 'Méthode et priorités, au comptoir comme en back-office.' },
  { title: 'Rigueur', text: 'Une exigence de précision forgée à l’hôpital et en laboratoire.' },
  { title: 'Écoute active', text: 'Prendre le temps de comprendre avant de conseiller.' },
  { title: 'Accompagnement des patients', text: 'Un suivi humain, du premier conseil au renouvellement.' },
];

/** Liste courte pour les CV. */
export const qualitiesCv = 'Esprit d’équipe, adaptabilité, créativité, esprit d’initiative, méthode, organisation, rigueur';

export const interests = 'Voyages, vie associative, randonnée, natation, photographie, pâtisserie et cuisines du monde, lecture';

/* ------------------------------------------------------------------ */
/* Utilitaires de dates                                                */
/* ------------------------------------------------------------------ */

const MONTHS_FR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** 2024-09 → « 09/2024 » (format le plus fiable pour les ATS). */
export function formatMonthNumeric(ym: YearMonth): string {
  const [y, m] = ym.split('-');
  return `${m}/${y}`;
}

/** 2024-09 → « sept. 2024 » (portfolio). */
export function formatMonthLong(ym: YearMonth): string {
  const [y, m] = ym.split('-');
  return `${MONTHS_FR[Number(m) - 1]} ${y}`;
}

export function formatPeriod(start: YearMonth, end: YearMonth | null, style: 'numeric' | 'long' = 'numeric'): string {
  const f = style === 'numeric' ? formatMonthNumeric : formatMonthLong;
  if (end === start) return f(start);
  return `${f(start)} – ${end ? f(end) : 'aujourd’hui'}`;
}

export function experiencesBy(category: Category): Experience[] {
  return experiences.filter((e) => e.category === category);
}

/** Expériences non officinales, fusionnées dans une seule liste antéchronologique. */
export function otherExperiences(): Experience[] {
  return experiences
    .filter((e) => e.category !== 'officine')
    .sort((a, b) => (a.start < b.start ? 1 : -1));
}

export const categoryLabels: Record<Category, string> = {
  officine: 'Officine',
  'hopital-industrie': 'Hôpital et industrie',
  'recherche-international': 'Recherche et international',
};
