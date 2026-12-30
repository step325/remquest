/**
 * Gli attrezzi dei campi di battaglia: timbri, ingranaggi, manciate di punti.
 *
 * Una scena ha centinaia di pezzi uguali (abeti, mattoni, denti d'ingranaggio):
 * si scrive il pezzo una volta e si timbra dove serve.
 */

import { type ReactNode, createElement } from 'react';
import { type ColorName, COLORS, type Shape, colorVar } from './art';

export { fill } from './monsters_uncommon_kit';

export const line = (color: ColorName, width: number, d: string, opacity?: number): Shape =>
  opacity === undefined ? { d, stroke: color, width } : { d, stroke: color, width, opacity };

const round = (n: number) => String(Math.round(n * 10) / 10);
const join = (n: readonly number[]) => n.map(round).join(' ');

/** Dove va un timbro: punto, e quanto ingrandirlo in orizzontale e in verticale */
export type Place = readonly [x: number, y: number, sx?: number, sy?: number];

/**
 * Ripete un pezzo in piu' punti. Il pezzo comincia con `m0 0` e usa solo
 * comandi relativi senza archi; `sx` negativo lo specchia.
 */
export function stamp(piece: string, ...places: readonly Place[]): string {
  const parts = [...piece.matchAll(/([a-z])([^a-z]*)/g)].map(([, cmd, args]) => ({
    cmd,
    nums: (args.match(/-?\d*\.?\d+/g) ?? []).map(Number),
  }));
  return places
    .map(([x, y, sx = 1, sy = Math.abs(sx)]) =>
      parts
        .map(({ cmd, nums }, i) => {
          const out = nums.map((n, k) => n * (cmd === 'v' || (cmd !== 'h' && k % 2) ? sy : sx));
          if (i > 0) return cmd + join(out);
          return `M${join([x + out[0], y + out[1]])}`;
        })
        .join('')
    )
    .join('');
}

/** Cerchio, in senso orario; al contrario serve da buco dentro un altro */
export const disc = (x: number, y: number, r: number, hole = false): string => {
  const s = hole ? 0 : 1;
  return `M${join([x - r, y])}A${r} ${r} 0 1 ${s} ${join([x + r, y])}A${r} ${r} 0 1 ${s} ${join([x - r, y])}Z`;
};

export const box = (x: number, y: number, w: number, h: number): string =>
  `M${join([x, y])}h${round(w)}v${round(h)}h${round(-w)}Z`;

/** Ruota dentata piena; `tooth` e' quanto sporge il dente oltre il raggio */
export function gear(x: number, y: number, r: number, teeth: number, tooth = 3, turn = 0): string {
  const step = (Math.PI * 2) / teeth;
  const at = (radius: number, a: number) => join([x + radius * Math.cos(a), y + radius * Math.sin(a)]);
  const dents = Array.from({ length: teeth }, (_, i) => {
    const a = (i + turn) * step;
    return `${at(r, a - step * 0.3)}L${at(r + tooth, a - step * 0.17)}L${at(r + tooth, a + step * 0.17)}L${at(r, a + step * 0.3)}`;
  });
  return `M${dents.join('L')}Z`;
}

/** Raggi di una ruota, dal mozzo al cerchione */
export const spokes = (x: number, y: number, from: number, to: number, n: number, turn = 0): string =>
  Array.from({ length: n }, (_, i) => {
    const a = ((i + turn) * Math.PI * 2) / n;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    return `M${join([x + from * c, y + from * s])}L${join([x + to * c, y + to * s])}`;
  }).join('');

/** Caso ripetibile: la scena dev'essere la stessa a ogni disegno */
export function dice(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export type Area = readonly [x0: number, y0: number, x1: number, y1: number];

/** Quadratini sparsi: stelle, fiocchi, faville. Quadrati, come nel resto del gioco */
export function specks(seed: number, n: number, [x0, y0, x1, y1]: Area, min: number, max: number): string {
  const roll = dice(seed);
  return Array.from({ length: n }, () => {
    const side = min + roll() * (max - min);
    return box(x0 + roll() * (x1 - x0), y0 + roll() * (y1 - y0), side, side);
  }).join('');
}

/** Corsi di mattoni sfalsati: solo le fughe, sopra una campitura gia' stesa */
export function courses([x0, y0, x1, y1]: Area, h: number, w: number): string {
  const rows = Math.floor((y1 - y0) / h);
  return Array.from({ length: rows }, (_, r) => {
    const y = y0 + r * h;
    const cuts: string[] = [];
    for (let x = x0 + (r % 2 ? w / 2 : w); x < x1; x += w) cuts.push(`M${join([x, y])}v${round(h)}`);
    return `M${join([x0, y])}H${round(x1)}${cuts.join('')}`;
  }).join('');
}

const paint = (name?: ColorName) => (name ? `var(${colorVar(name)}, ${COLORS[name]})` : 'none');

/** Gli stessi tracciati, come nodi: servono ai pezzi che si muovono */
export const nodes = (shapes: readonly Shape[]): ReactNode =>
  shapes.map((s, i) =>
    createElement('path', {
      key: i,
      d: s.d,
      opacity: s.opacity,
      strokeWidth: s.stroke ? (s.width ?? 2) : undefined,
      strokeLinejoin: 'round',
      style: { fill: paint(s.fill), stroke: paint(s.stroke) },
    })
  );

/** Un gruppo animato: la classe dice come, in hud_scenes_b.css */
export const moving = (className: string, shapes: readonly Shape[], key?: string | number): ReactNode =>
  createElement('g', { key, className }, nodes(shapes));

/** Pezzi mobili ripetuti con le campate, specchiati come il fondale */
export const everywhere = (piece: (side: number) => ReactNode): ReactNode =>
  [-2, -1, 0, 1].map((side) =>
    createElement(
      'g',
      { key: side, transform: `translate(${(side + (side % 2 ? 1 : 0)) * 400} 0) scale(${side % 2 ? -1 : 1} 1)` },
      piece(side)
    )
  );
