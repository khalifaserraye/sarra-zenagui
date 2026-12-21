/**
 * CV — VERSION A « ATS » au format Word (.docx), modifiable.
 * Même contenu et même ordre que le PDF ATS. Police Calibri (présente sur tous les postes Office).
 */
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  LevelFormat,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';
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

const FONT = 'Calibri';
const INK = '12332B';
const FOREST = '1F5A4C';
// A4 : 11906 DXA de large ; marges latérales de 950 DXA
const MARGIN = 950;

const place = (e: { city: string; country?: string }) => (e.country ? `${e.city}, ${e.country}` : e.city);
const withCity = (where: string, e: { city: string; country?: string }) =>
  where.includes(e.city) ? (e.country ? `${where}, ${e.country}` : where) : `${where}, ${place(e)}`;

function h1(text: string) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
}
function h2(text: string) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });
}
function bullet(text: string) {
  return new Paragraph({ numbering: { reference: 'bullets', level: 0 }, spacing: { after: 10 }, children: [new TextRun(text)] });
}
/** Même structure que le PDF ATS : ligne 1 intitulé, ligne 2 « lieu | contrat | dates ». */
function entry(head: TextRun[], meta: string, keepWithNext: boolean): Paragraph[] {
  return [
    new Paragraph({ spacing: { before: 70, after: 0 }, keepNext: true, children: head }),
    new Paragraph({ spacing: { after: 10 }, keepNext: keepWithNext, children: [new TextRun({ text: meta, color: '3C4A44' })] }),
  ];
}

function expParagraphs(e: Experience): Paragraph[] {
  const org = e.organizationDetail ? `${e.organization} (${e.organizationDetail})` : e.organization;
  const head = e.role ? [new TextRun({ text: e.role, bold: true }), new TextRun(` — ${org}`)] : [new TextRun({ text: org, bold: true })];
  const meta = [place(e), e.contract, formatPeriod(e.start, e.end)].filter(Boolean).join(' | ');
  const items = [...(e.cvNote ? [e.cvNote] : []), ...(e.missions ?? [])];
  return [...entry(head, meta, items.length > 0), ...items.map(bullet)];
}

export async function buildAtsDocx(): Promise<Buffer> {
  const officine = experiencesBy('officine');
  const anyOwnMissions = officine.some((e) => e.missions?.length);

  const children: Paragraph[] = [
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: person.fullName.toUpperCase(), bold: true, size: 40, color: INK })] }),
    new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: person.targetTitle, bold: true, size: 25, color: FOREST })] }),
    new Paragraph({ children: [new TextRun(person.degreeShort)] }),
    new Paragraph({
      spacing: { before: 40 },
      children: [new TextRun(`${person.location} | ${person.phoneDisplay} | ${person.email} | ${person.linkedinLabel}`)],
    }),

    h1('Profil professionnel'),
    new Paragraph({ children: [new TextRun(profileSummary)] }),

    h1('Compétences clés'),
    ...keySkills.map(
      (s) => new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: `${s.label} : `, bold: true }), new TextRun(s.items)] }),
    ),
    new Paragraph({ children: [new TextRun({ text: 'Logiciels officinaux : ', bold: true }), new TextRun(software.join(', '))] }),

    h1('Expérience professionnelle'),
    h2('Officine'),
    ...officine.flatMap((e) => (anyOwnMissions ? expParagraphs(e) : expParagraphs(e).slice(0, 2))),
    ...(officineSharedMissions.length
      ? [
          new Paragraph({
            spacing: { before: 60, after: 10 },
            keepNext: true,
            children: [new TextRun({ text: 'Missions exercées au cours de ces expériences en officine :', bold: true })],
          }),
          ...officineSharedMissions.map(bullet),
        ]
      : []),
    h2('Hôpital, industrie et recherche'),
    ...otherExperiences().flatMap(expParagraphs),

    h1('Formation'),
    ...education.map((ed) => {
      const title = ed.field ? `${ed.title}, ${ed.field.toLowerCase()}` : ed.title;
      const where = [ed.school, ed.institution].filter(Boolean).join(', ');
      return entry([new TextRun({ text: title, bold: true })], `${withCity(where, ed)} | ${formatPeriod(ed.start, ed.end)}`, false);
    }).flat(),

    h1('Langues'),
    new Paragraph({ children: [new TextRun(languages.map((l) => `${l.name} : ${l.level.toLowerCase()}`).join(' | '))] }),

    h1('Qualités professionnelles'),
    new Paragraph({ children: [new TextRun(qualitiesCv)] }),

    h1('Centres d’intérêt'),
    new Paragraph({ children: [new TextRun(interests)] }),
  ];

  const doc = new Document({
    creator: person.fullName,
    title: `${person.fullName} — CV ${person.targetTitle}`,
    description: `CV de ${person.fullName}, ${person.headline}`,
    keywords: 'pharmacien adjoint, pharmacienne adjointe, officine, docteur en pharmacie',
    styles: {
      default: {
        document: { run: { font: FONT, size: 20 }, paragraph: { spacing: { line: 264 } } },
        heading1: {
          run: { font: FONT, size: 21, bold: true, allCaps: true, color: INK, characterSpacing: 16 },
          paragraph: {
            spacing: { before: 200, after: 80 },
            keepNext: true,
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: FOREST, space: 2 } },
          },
        },
        heading2: {
          run: { font: FONT, size: 20, bold: true, color: FOREST },
          paragraph: { spacing: { before: 100, after: 20 }, keepNext: true },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: 'bullets',
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: '•',
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 300, hanging: 200 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: { size: { width: 11906, height: 16838 }, margin: { top: 800, bottom: 760, left: MARGIN, right: MARGIN } },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}
