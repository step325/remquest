/** Gli attrezzi delle cornici: girare intorno allo stemma senza coprirlo. */

import { type Art, art, type ColorName, type Shape } from './art';

export type Point = readonly [x: number, y: number];

export const round = (n: number): number => Math.round(n * 10) / 10;
export const pt = ([x, y]: Point): string => `${round(x)} ${round(y)}`;
export const path = (points: readonly Point[], close = true): string =>
  `M${points.map(pt).join('L')}${close ? 'Z' : ''}`;

/** Da gradi a radianti; zero e' in alto e si gira in senso orario */
const rad = (deg: number): number => ((deg - 90) * Math.PI) / 180;

/**
 * Un punto del giro, a distanza `r` dal centro. Il giro e' un quadrato molto
 * smussato: un cerchio passerebbe sotto le spade e l'alloro dello stemma.
 */
export function around(deg: number, r: number): Point {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  const k = (c ** 4 + s ** 4) ** -0.25;
  return [32 + r * c * k, 32 + r * s * k];
}

/** Un arco del giro, a passi uguali; il raggio puo' cambiare strada facendo */
export const arc = (from: number, to: number, r: number | ((t: number) => number), steps = 24): Point[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return around(from + (to - from) * t, typeof r === 'number' ? r : r(t));
  });

/** Una fascia fra due raggi: corpi di drago, anelli, rami */
export const band = (
  from: number, to: number, inner: number | ((t: number) => number), outer: number | ((t: number) => number), steps = 24,
): string => path([...arc(from, to, outer, steps), ...arc(from, to, inner, steps).reverse()]);

export interface Spot {
  x: number;
  y: number;
  turn?: number;
  scale?: number;
}

/**
 * Sposta, gira e scala un tracciato disegnato intorno all'origine.
 * Capisce i comandi usati in questa cartella: M L H V Q C Z e l'arco di `disc`.
 */
export function move(d: string, { x, y, turn = 0, scale = 1 }: Spot): string {
  const [c, s] = [Math.cos((turn * Math.PI) / 180) * scale, Math.sin((turn * Math.PI) / 180) * scale];
  const spin = (px: number, py: number): Point => [px * c - py * s, px * s + py * c];
  let here: Point = [0, 0];

  return d.replace(/([MLHVQCZa])([^MLHVQCZa]*)/g, (_, cmd: string, rest: string) => {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    if (cmd === 'Z') return 'Z';
    if (cmd === 'a') {
      const r = round(n[0] * scale);
      return `a${r} ${r} 0 ${n[3]} ${n[4]} ${pt(spin(n[5], n[6]))}`;
    }
    if (cmd === 'H') n.push(here[1]);
    if (cmd === 'V') n.unshift(here[0]);
    const points: string[] = [];
    for (let i = 0; i < n.length; i += 2) {
      here = [n[i], n[i + 1]];
      const [px, py] = spin(...here);
      points.push(pt([px + x, py + y]));
    }
    return (cmd === 'H' || cmd === 'V' ? 'L' : cmd) + points.join(' ');
  });
}

/** La stessa parte in piu' punti, in un tracciato solo */
export const each = (d: string, spots: readonly Spot[]): string => spots.map((s) => move(d, s)).join('');

/**
 * Una figurina intera nei punti dati, strato per strato: tre teschi pesano
 * quanto uno e mezzo. Vale per punti lontani fra loro e della stessa misura.
 */
export const placed = (shapes: readonly Shape[], ...spots: readonly Spot[]): Shape[] =>
  shapes.map((s) => ({
    ...s,
    d: each(s.d, spots),
    ...(s.stroke ? { width: round((s.width ?? 2) * (spots[0]?.scale ?? 1)) } : {}),
  }));

/** Un pezzo col suo contorno sotto, largo `width` da ogni parte */
export const inked = (d: string, color: ColorName, width = 1.4): Shape[] => [
  { d, fill: 'void', stroke: 'void', width: width * 2 },
  { d, fill: color },
];

/**
 * Lo stesso tracciato con i passi al posto delle coordinate: un terzo di testo
 * in meno. Si conta in decimi interi, cosi' gli arrotondamenti non si sommano.
 */
function slim(d: string): string {
  const tenths = (n: number) => Math.round(n * 10);
  const write = (n: number) => `${n < 0 ? '-' : ' '}${String(Math.abs(n) / 10).replace(/^0(?=\.)/, '')}`;
  let [x, y, startX, startY] = [0, 0, 0, 0];

  return d.replace(/([MLHVQCZaA])([^MLHVQCZaA]*)/g, (all, cmd: string, rest: string) => {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    if (cmd === 'Z') {
      [x, y] = [startX, startY];
      return 'Z';
    }
    if (cmd === 'a' || cmd === 'A') {
      const [dx, dy] = [tenths(n[5]), tenths(n[6])];
      [x, y] = cmd === 'a' ? [x + dx, y + dy] : [dx, dy];
      return all;
    }
    if (cmd === 'H') n.push(y / 10);
    if (cmd === 'V') n.unshift(x / 10);
    const size = cmd === 'Q' ? 4 : cmd === 'C' ? 6 : 2;
    let out = '';
    for (let i = 0; i < n.length; i += size) {
      const step = n.slice(i, i + size).map((v, k) => tenths(v) - (k % 2 ? y : x));
      out += step.map(write).join('');
      [x, y] = [x + step[size - 2], y + step[size - 1]];
      if (cmd === 'M' && i === 0) [startX, startY] = [x, y];
    }
    const letter = cmd === 'H' || cmd === 'V' ? 'l' : cmd.toLowerCase();
    return (letter + out).replace(/^(.) /, '$1');
  }).replace(/^m/, 'M');
}

/** Una cornice finita, alleggerita */
export const frame = (shapes: readonly Shape[]): Art => art(shapes.map((s) => ({ ...s, d: slim(s.d) })));

/** Un posto sul giro, con la figurina che punta in fuori */
export const spoke = (deg: number, r: number, scale = 1, lean = 0): Spot => {
  const [x, y] = around(deg, r);
  return { x, y, turn: deg + lean, scale };
};
