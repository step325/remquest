/**
 * Attrezzi degli stili di colpo.
 *
 * Un fendente e' un arco con sopra molti pezzi piccoli uguali: petali, lingue
 * di fuoco, schegge. Qui l'arco si taglia, si inspessisce e si semina. I pezzi
 * dello stesso colore finiscono in un tracciato solo: il dettaglio resta tanto,
 * i nodi da montare a ogni card restano pochi.
 */

import type { Art, ColorName, Shape } from './art';

/** Tutto quello che cambia da uno stile all'altro. I tempi stanno nel CSS */
export interface StrikeArt {
  /** Il fendente: parte, passa, si spezza */
  readonly slash: readonly Art[];
  /** L'incrocio del critico: primo taglio, tutti e due, quel che resta */
  readonly cross: readonly Art[];
  /** Il punto di contatto */
  readonly contact: Art;
  /** Tre schegge diverse */
  readonly shards: readonly Art[];
  /** Il movimento suo: cio' che cola, cade o salta dopo il taglio */
  readonly detail: readonly Art[];
}

type Point = readonly [number, number];
/** Dove va un pezzo: x, y, scala, rotazione in gradi */
export type Place = readonly [number, number, number?, number?];
/** Dove va lungo un arco: posizione 0-1, distanza in fuori, scala, rotazione */
export type Seed = readonly [number, number, number?, number?];

/** Un arco che si gonfia verso `c` */
export interface Arc {
  readonly a: Point;
  readonly c: Point;
  readonly b: Point;
}

/** Dall'alto a destra al basso a sinistra, com'e' sempre stato */
export const SWING: Arc = { a: [52, 3], c: [68, 43], b: [3, 60] };
/** Il primo taglio del critico; l'altro e' il suo riflesso */
export const DIAGONAL: Arc = { a: [2, 3], c: [40, 24], b: [62, 61] };

const short = (v: number): string => String(Math.round(v * 10) / 10);
const PAIR = /(-?[\d.]+)[ ,](-?[\d.]+)/g;

const mapPoints = (d: string, to: (x: number, y: number) => Point): string =>
  d.replace(PAIR, (_, x: string, y: string) => to(Number(x), Number(y)).map(short).join(' '));

/** Sposta un tracciato scritto a coppie assolute (M L Q C, mai H V A) */
export function move(d: string, [x, y, scale = 1, deg = 0]: Place): string {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad) * scale;
  const sin = Math.sin(rad) * scale;
  return mapPoints(d, (px, py) => [x + px * cos - py * sin, y + px * sin + py * cos]);
}

/** Lo stesso pezzo in piu' posti, con un tracciato per colore */
export const scatter = (piece: readonly Shape[], places: readonly Place[]): Shape[] =>
  piece.map((s) => ({ ...s, d: places.map((p) => move(s.d, p)).join('') }));

/** Il disegno e il suo riflesso: dal taglio singolo all'incrocio */
export const crossed = (shapes: readonly Shape[]): Shape[] =>
  shapes.map((s) => ({ ...s, d: s.d + mapPoints(s.d, (x, y) => [64 - x, y]) }));

const mix = (p: Point, q: Point, t: number): Point => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

/** Il punto dell'arco a `t`, `out` unita' in fuori, girato verso l'esterno */
export function pointOn({ a, c, b }: Arc, t: number, out = 0): readonly [number, number, number] {
  const from = mix(a, c, t);
  const to = mix(c, b, t);
  const [x, y] = mix(from, to, t);
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const middle = mix(a, b, 0.5);
  const side = Math.sign(-dy * (c[0] - middle[0]) + dx * (c[1] - middle[1])) / Math.hypot(dx, dy);
  const [nx, ny] = [-dy * side, dx * side];
  return [x + nx * out, y + ny * out, (Math.atan2(nx, -ny) * 180) / Math.PI];
}

/** Semina un pezzo lungo l'arco: il suo «su» guarda in fuori */
export const strew = (arc: Arc, piece: readonly Shape[], seeds: readonly Seed[]): Shape[] =>
  scatter(piece, seeds.map(([t, out, scale = 1, spin = 0]): Place => {
    const [x, y, deg] = pointOn(arc, t, out);
    return [x, y, scale, deg + spin];
  }));

/** Una falce lungo un tratto dell'arco, appuntita ai due capi */
export function sickle(arc: Arc, thick: number, from = 0, to = 1, out = 0): string {
  const start = pointOn(arc, from, out);
  const end = pointOn(arc, to, out);
  const [cx, cy] = mix(mix(arc.a, arc.c, from), mix(arc.c, arc.b, from), to);
  const [nx, ny] = pointOn(arc, (from + to) / 2, 1).map((v, i) => v - pointOn(arc, (from + to) / 2)[i]);
  const bend = (by: number) => `${cx + nx * by} ${cy + ny * by}`;
  return mapPoints(
    `M${start[0]} ${start[1]}Q${bend(out)} ${end[0]} ${end[1]}Q${bend(out - thick)} ${start[0]} ${start[1]}Z`,
    (x, y) => [x, y]
  );
}

export const paint = (fill: ColorName, d: string, opacity?: number): Shape => ({
  d,
  fill,
  ...(opacity === undefined ? {} : { opacity }),
});

export const trace = (stroke: ColorName, width: number, d: string): Shape => ({ d, stroke, width });

/** Pieno con un bordo dello stesso colore: tiene staccati i pezzi dal fondo */
export const rim = (color: ColorName, d: string, width = 3): Shape => ({ d, fill: color, stroke: color, width });
