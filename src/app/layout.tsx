import type { Metadata, Viewport } from 'next';
import './globals.css';
import { fraunces, manrope } from './fonts';
import { Providers } from '@/components/layout/Providers';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { person, experiences, education, languages } from '@/content/profile';
import { SITE_URL, asset } from '@/lib/site';

const title = `${person.fullName} — Pharmacienne diplômée d’État · Pharmacienne adjointe`;
const description =
  'Portfolio de Sarra Zenagui, pharmacienne diplômée d’État (Université de Montpellier) : officine, conseil pharmaceutique, ' +
  'vaccination, TROD angine, dermocosmétique, phytothérapie, expérience hospitalière et Master 2 de neurosciences. CV PDF à télécharger.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s — ${person.fullName}` },
  description,
  applicationName: `${person.fullName} — Portfolio`,
  authors: [{ name: person.fullName, url: person.linkedinUrl }],
  creator: person.fullName,
  keywords: [
    'Sarra Zenagui',
    'pharmacienne adjointe',
    'pharmacien adjoint',
    'pharmacienne diplômée d’État',
    'docteur en pharmacie',
    'officine',
    'conseil pharmaceutique',
    'vaccination',
    'TROD angine',
    'dermocosmétique',
    'phytothérapie',
    'aromathérapie',
    'Paris',
    'Île-de-France',
  ],
  // asset('/') inclut le sous-dossier éventuel (GitHub Pages : /nom-du-depot/)
  alternates: { canonical: asset('/') },
  openGraph: {
    type: 'profile',
    locale: 'fr_FR',
    url: asset('/'),
    siteName: person.fullName,
    title,
    description,
    firstName: person.firstName,
    lastName: person.lastName,
    images: [{ url: asset('/og.png'), width: 1200, height: 630, alt: `${person.fullName}, pharmacienne diplômée d’État` }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [asset('/og.png')] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f3' },
    { media: '(prefers-color-scheme: dark)', color: '#0f2e27' },
  ],
  width: 'device-width',
  initialScale: 1,
};

/** Données structurées schema.org (Person) pour les moteurs de recherche. */
function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.fullName,
    givenName: person.firstName,
    familyName: person.lastName,
    jobTitle: 'Pharmacienne',
    description,
    url: `${SITE_URL}${asset('/')}`,
    image: `${SITE_URL}${asset('/images/sarra-portrait.jpg')}`,
    email: `mailto:${person.email}`,
    sameAs: [person.linkedinUrl],
    address: { '@type': 'PostalAddress', addressLocality: 'Paris', postalCode: '75019', addressCountry: 'FR' },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'Diplôme d’État de docteur en pharmacie',
      credentialCategory: 'degree',
      recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Université de Montpellier' },
    },
    alumniOf: education
      .filter((e) => e.institution)
      .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
    knowsLanguage: languages.map((l) => l.lang),
    knowsAbout: ['Conseil pharmaceutique', 'Dermocosmétique', 'Phytothérapie', 'Aromathérapie', 'Vaccination', 'TROD angine', 'Neurosciences'],
    worksFor: experiences
      .filter((e) => e.category === 'officine' && e.end === null)
      .map((e) => ({ '@type': 'Pharmacy', name: e.organization, address: { '@type': 'PostalAddress', addressLocality: e.city } })),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        {/* Sans JavaScript, le contenu animé reste visible */}
        <noscript>
          {/* Sans JavaScript, les états initiaux des animations (Motion les écrit en ligne) sont neutralisés. */}
          <style>{`[data-reveal],[style*="opacity:0.001"]{opacity:1!important;transform:none!important}[style*="scaleX(0)"]{transform:none!important}[stroke-dasharray="0 1"]{stroke-dasharray:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="grain">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ivory"
        >
          Aller au contenu principal
        </a>
        <Providers>
          <ScrollProgress />
          <SiteHeader />
          <main id="contenu" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
