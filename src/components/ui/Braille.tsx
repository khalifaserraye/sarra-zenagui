import { cn } from '@/lib/cn';

/**
 * Braille français intégral (sans abrégé), points numérotés 1-2-3 à gauche, 4-5-6 à droite,
 * comme sur les boîtes de médicaments. Purement décoratif : le texte est déjà lisible à côté.
 */
const MAP: Record<string, string> = {
  a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245',
  k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345',
  u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356',
  é: '123456', à: '12356', è: '2346', ù: '23456', â: '16', ê: '126', î: '146', ô: '1456', û: '156',
  ë: '1246', ï: '12456', ü: '1256', ç: '12346', œ: '246',
  '-': '36', "'": '3', '’': '3',
};

// position (colonne, ligne) de chaque point dans la cellule
const POS: Record<string, [number, number]> = { '1': [0, 0], '2': [0, 1], '3': [0, 2], '4': [1, 0], '5': [1, 1], '6': [1, 2] };

const STEP = 2.4; // écart entre deux points
const CELL = 6.2; // largeur d'une cellule (2 colonnes + espace)

export function Braille({ text, className, dark = false }: { text: string; className?: string; dark?: boolean }) {
  const chars = [...text.toLowerCase()];
  const dots: { x: number; y: number }[] = [];
  chars.forEach((ch, i) => {
    for (const n of MAP[ch] ?? '') {
      const [cx, cy] = POS[n];
      dots.push({ x: i * CELL + 1 + cx * STEP, y: 1 + cy * STEP });
    }
  });
  const width = chars.length * CELL;
  return (
    <svg viewBox={`0 0 ${width} 7`} className={cn('h-[10px] w-auto max-w-full', className)} aria-hidden="true">
      <title>{`« ${text} » en braille, comme sur une boîte de médicament`}</title>
      {dots.map((d, i) => (
        <g key={i}>
          <circle cx={d.x + 0.3} cy={d.y + 0.35} r="0.9" fill={dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,46,39,0.34)'} />
          <circle cx={d.x} cy={d.y} r="0.85" fill={dark ? 'rgba(255,255,255,0.55)' : '#f4f7f5'} />
        </g>
      ))}
    </svg>
  );
}
