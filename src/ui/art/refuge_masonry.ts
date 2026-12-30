/**
 * Pietre e assi della stanza, calcolate.
 *
 * Trecento conci scritti a mano sarebbero illeggibili: qui un dado col seme
 * fisso ne varia larghezza e tono, e il muro esce uguale a ogni apertura.
 */

import type { ColorName, Shape } from './art';
import { fill, line } from './props_base';

const r1 = (n: number): number => Math.round(n * 10) / 10;

/** Numeri fra 0 e 1, sempre gli stessi per lo stesso seme */
export function dice(seed: number): () => number {
  let s = seed;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Un concio con gli spigoli smussati */
const block = (x: number, y: number, w: number, h: number, c: number): string =>
  `M${r1(x + c)} ${r1(y)}H${r1(x + w - c)}L${r1(x + w)} ${r1(y + c)}V${r1(y + h - c)}L${r1(x + w - c)} ${r1(y + h)}H${r1(x + c)}L${r1(x)} ${r1(y + h - c)}V${r1(y + c)}Z`;

export interface Stones {
  box: readonly [x: number, y: number, w: number, h: number];
  row: number;
  /** Larghezza minima e massima di un concio */
  wide: readonly [number, number];
  tones: readonly ColorName[];
  joint: ColorName;
  light: ColorName;
  shade: ColorName;
  seed: number;
}

export function stones({ box, row, wide, tones, joint, light, shade, seed }: Stones): Shape[] {
  const [x0, y0, w, h] = box;
  const roll = dice(seed);
  const paths = tones.map(() => '');
  let lit = '';
  let dark = '';
  let chips = '';
  for (let y = y0; y < y0 + h - 2; y += row) {
    const high = Math.min(row, y0 + h - y) - 1.4;
    for (let x = x0; x < x0 + w - 1; ) {
      let long = wide[0] + roll() * (wide[1] - wide[0]);
      if (x + long > x0 + w - wide[0] * 0.7) long = x0 + w - x;
      const side = long - 1.4;
      paths[Math.floor(roll() * tones.length)] += block(x, y, side, high, 1.6);
      lit += `M${r1(x + 0.8)} ${r1(y + high * 0.6)}V${r1(y + 1.8)}L${r1(x + 1.8)} ${r1(y + 0.8)}H${r1(x + side * (0.4 + roll() * 0.4))}`;
      dark += `M${r1(x + side * 0.3)} ${r1(y + high - 0.7)}H${r1(x + side - 1.8)}L${r1(x + side - 0.7)} ${r1(y + high - 1.8)}V${r1(y + high * 0.4)}`;
      if (roll() < 0.35) {
        const cx = x + side * (0.3 + roll() * 0.3);
        const cy = y + high * 0.45;
        chips += `M${r1(cx)} ${r1(cy)}L${r1(cx + 2.4)} ${r1(cy + 1.6)}L${r1(cx + 2)} ${r1(cy + 3)}M${r1(cx + 5)} ${r1(cy - 1)}H${r1(cx + 6.6)}`;
      }
      x += long;
    }
  }
  return [
    fill(`M${x0} ${y0}H${x0 + w}V${y0 + h}H${x0}Z`, joint),
    ...tones.flatMap((tone, i) => (paths[i] ? [fill(paths[i], tone)] : [])),
    line(lit, light, 0.9),
    line(dark, shade, 0.9),
    line(chips, shade, 0.8),
  ];
}

export interface Floor {
  top: number;
  bottom: number;
  width: number;
  /** Il punto dove convergono le fughe: sopra il muro, la vista viene dall'alto */
  vanish: readonly [number, number];
  /** Larghezza di un'asse sul bordo davanti */
  plank: number;
}

/** Il pavimento: assi che si stringono verso il fondo, chiodi, nodi e venature */
export function planks({ top, bottom, width, vanish, plank }: Floor): Shape[] {
  const roll = dice(41);
  const at = (x: number, y: number) =>
    r1(vanish[0] + ((x - vanish[0]) * (y - vanish[1])) / (bottom - vanish[1]));
  const tones: ColorName[] = ['wood', 'woodMid', 'wood'];
  const paths = tones.map(() => '');
  let seams = '';
  let edges = '';
  let grain = '';
  let nails = '';
  let knots = '';
  const reach = Math.ceil((width / 2 / plank) * 1.9);
  for (let i = -reach; i <= reach; i++) {
    const a = vanish[0] + i * plank;
    const b = a + plank;
    const tone = Math.floor(roll() * tones.length);
    const cut = r1(top + (bottom - top) * (0.2 + roll() * 0.6));
    const quad = (y1: number, y2: number) =>
      `M${at(a, y1)} ${y1}H${at(b, y1)}L${at(b, y2)} ${y2}H${at(a, y2)}Z`;
    paths[tone] += quad(top, cut);
    paths[(tone + 1) % tones.length] += quad(cut, bottom);
    seams += `M${at(a, top)} ${top}L${at(a, bottom)} ${bottom}M${at(a, cut)} ${cut}H${at(b, cut)}`;
    edges += `M${at(a + 1.6, top)} ${top}L${at(a + 1.6, cut - 1)} ${cut - 1}M${at(a + 1.6, cut + 1.4)} ${cut + 1.4}L${at(a + 1.6, bottom)} ${bottom}`;
    for (const y of [cut - 2.6, cut + 3]) {
      nails += `M${at(a + 5, y)} ${r1(y)}h.1M${at(b - 4, y)} ${r1(y)}h.1`;
    }
    for (let g = 0; g < 3; g++) {
      const x = a + 5 + roll() * (plank - 9);
      const y = r1(top + 4 + roll() * (bottom - top - 24));
      grain += `M${at(x, y)} ${y}L${at(x, y + 9)} ${r1(y + 9)}`;
    }
    if (roll() < 0.4) {
      const y = r1(top + 14 + roll() * 60);
      knots += `M${at(a + plank * 0.4, y)} ${y}h2.6M${at(a + plank * 0.36, y)} ${r1(y + 1.8)}h3.4`;
    }
  }
  return [
    fill(`M0 ${top}H${width}V${bottom}H0Z`, 'woodDark'),
    ...tones.map((tone, i) => fill(paths[i], tone)),
    line(grain, 'woodDark', 0.7),
    line(edges, 'woodLight', 0.6),
    line(seams, 'woodDark', 1.3),
    line(knots, 'woodDark', 1),
    line(nails, 'void', 1.5),
  ];
}
