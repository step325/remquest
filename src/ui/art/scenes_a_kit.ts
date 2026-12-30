/**
 * Gli attrezzi per comporre un campo di battaglia.
 *
 * Una scena ha centinaia di pezzi ripetuti (libri, lapidi, abeti): qui si
 * disegna il pezzo una volta e lo si posa dove serve. Tutto e' calcolato una
 * volta sola al caricamento, e il caso e' sempre lo stesso.
 */

export { fill, line } from './monsters_uncommon_kit';

const round = (v: number) => Math.round(v * 10) / 10;

/** Sposta e scala un tracciato fatto di comandi assoluti (M L H V Q C Z) */
export function at(d: string, x: number, y: number, sx = 1, sy = Math.abs(sx)): string {
  let command = '';
  let index = 0;
  const tokens = d.match(/[MLHVQCZ]|-?\d*\.?\d+/g) ?? [];
  return tokens
    .map((token) => {
      if (/[A-Z]/.test(token)) {
        command = token;
        index = 0;
        return token;
      }
      const vertical = command === 'V' || (command !== 'H' && index % 2 === 1);
      const value = round(vertical ? Number(token) * sy + y : Number(token) * sx + x);
      return `${index++ ? ' ' : ''}${value}`;
    })
    .join('');
}

/** Coordinate intere, per i pezzi grandi e ripetuti: stesso disegno, un terzo del peso in meno */
export const whole = (d: string): string => d.replace(/-?\d*\.\d+/g, (v) => `${Math.round(Number(v))}`);

/** Dove va posato un pezzo: x, y, scala orizzontale, scala verticale */
export type Spot = readonly [x: number, y: number, sx?: number, sy?: number];

export const many = (d: string, spots: readonly Spot[]): string =>
  spots.map((spot) => at(d, ...spot)).join('');

export const rect = (x: number, y: number, w: number, h: number): string =>
  `M${round(x)} ${round(y)}H${round(x + w)}V${round(y + h)}H${round(x)}Z`;

/** Un ovale: curve, perche' `at` non sa specchiare gli archi. I puntini ne hanno di piu' corte */
export function disc(cx: number, cy: number, rx: number, ry = rx): string {
  if (rx < 3) return at('M-1 0Q-1 -1 0 -1Q1 -1 1 0Q1 1 0 1Q-1 1 -1 0Z', cx, cy, rx, ry);
  const k = 0.55;
  return at(
    `M-1 0C-1 -${k} -${k} -1 0 -1C${k} -1 1 -${k} 1 0C1 ${k} ${k} 1 0 1C-${k} 1 -1 ${k} -1 0Z`,
    cx, cy, rx, ry,
  );
}

/** Numeri sempre uguali a parita' di seme: la scena non cambia fra un avvio e l'altro */
export function dice(seed: number): (min: number, max: number) => number {
  let state = seed;
  return (min, max) => {
    state = (state * 16807) % 2147483647;
    return round(min + (state / 2147483647) * (max - min));
  };
}

/** Tante posizioni: `make` riceve il passo e il dado */
export function spread(
  count: number,
  seed: number,
  make: (i: number, roll: (min: number, max: number) => number) => string,
): string {
  const roll = dice(seed);
  return Array.from({ length: count }, (_, i) => make(i, roll)).join('');
}

/** Ciuffi d'erba lungo una riga */
export const tufts = (from: number, to: number, count: number, y: number, h: number, seed: number): string =>
  spread(count, seed, (i, roll) => {
    const x = round(from + 4 + ((to - from - 8) * (i + roll(0, 0.8))) / count);
    const t = roll(0.6, 1) * h;
    return at('M-3 0L-4 -7L-1.6 -2L0 -10L1.4 -2L4.4 -6L3 0Z', x, y, t / 10);
  });

/** Un abete a punte, dalla base alla cima */
export function pine(x: number, base: number, w: number, h: number, tiers = 5): string {
  // In fondo al bosco il mezzo pixel non si vede: interi, e il disegno pesa meta'
  const near = h > 25 ? Math.round : round;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i < tiers; i++) {
    const half = (w / 2) * (1 - i / (tiers + 0.6));
    const low = base - (h * i) / tiers;
    const high = base - (h * (i + 0.8)) / tiers;
    left.push(`L${near(x - half)} ${near(low)}L${near(x - half * 0.42)} ${near(high)}`);
    right.unshift(`L${near(x + half * 0.42)} ${near(high)}L${near(x + half)} ${near(low + 1)}`);
  }
  return `M${round(x)} ${base}${left.join('')}L${round(x)} ${round(base - h * 1.08)}${right.join('')}Z`;
}
