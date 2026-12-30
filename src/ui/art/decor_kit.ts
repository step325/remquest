/**
 * Ferri da falegname degli arredi: le forme squadrate che tornano in ogni
 * mobile, scritte come tracciati. I pennelli sono quelli dei compagni.
 */

import { mirror } from './monsters_uncommon_kit';

export { fill, line, outline, place } from './companions_kit';
export { mirror };

/** Il pezzo e il suo gemello dall'altro lato */
export const both = (d: string): string => d + mirror(d);

const n1 = (n: number): number => Math.round(n * 10) / 10;

export type Box = readonly [x: number, y: number, w: number, h: number];

/** Uno o piu' rettangoli in un tracciato solo */
export const box = (...boxes: readonly Box[]): string =>
  boxes.map(([x, y, w, h]) => `M${n1(x)} ${n1(y)}H${n1(x + w)}V${n1(y + h)}H${n1(x)}Z`).join('');

const polar = (cx: number, cy: number, rx: number, ry: number, deg: number): string => {
  const a = (deg * Math.PI) / 180;
  return `${n1(cx + rx * Math.cos(a))} ${n1(cy + ry * Math.sin(a))}`;
};

/** Poligono regolare: con tanti lati e' il «tondo» spigoloso della casa */
export function gon(cx: number, cy: number, rx: number, sides = 8, ry = rx, turn = 180 / sides): string {
  const points = Array.from({ length: sides }, (_, i) => polar(cx, cy, rx, ry, turn + (i * 360) / sides));
  return `M${points.join('L')}Z`;
}

/** Spicchio di corona fra due raggi, in gradi: conci di pietra, bordi, quadranti */
export const wedge = (cx: number, cy: number, r1: number, r2: number, from: number, to: number, flat = 1): string => {
  const at = (r: number, deg: number) => polar(cx, cy, r, r * flat, deg);
  const mid = (from + to) / 2;
  return `M${at(r1, from)}L${at(r2, from)}L${at(r2, mid)}L${at(r2, to)}L${at(r1, to)}L${at(r1, mid)}Z`;
};

/** Trattini a raggiera: ore, frange, aghi */
export const ticks = (cx: number, cy: number, r1: number, r2: number, count: number, flat = 1, turn = 0): string =>
  Array.from({ length: count }, (_, i) => {
    const deg = turn + (i * 360) / count;
    return `M${polar(cx, cy, r1, r1 * flat, deg)}L${polar(cx, cy, r2, r2 * flat, deg)}`;
  }).join('');

/** Stella a punte alterne */
export const star = (cx: number, cy: number, out: number, inner: number, points = 4, flat = 1): string =>
  `M${Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner : out;
    return polar(cx, cy, r, r * flat, -90 + (i * 180) / points);
  }).join('L')}Z`;

/** Borchie, bulloni, perle: tanti poligoni uguali in cerchio */
export const studs = (cx: number, cy: number, r: number, count: number, size: number, flat = 1, turn = 0): string =>
  Array.from({ length: count }, (_, i) => {
    const a = ((turn + (i * 360) / count) * Math.PI) / 180;
    return gon(n1(cx + r * Math.cos(a)), n1(cy + r * flat * Math.sin(a)), size);
  }).join('');
