/** Tracciati calcolati: tentacoli, aculei e puntini, troppo fitti da scrivere a mano. */

import type { Shape } from './art';
import { type Placement, fill, place } from './companions_kit';

export type Curve = readonly [number, number, number, number, number, number, number, number];
export const short = (n: number): number => Math.round(n * 10) / 10;

/** Un punto della cubica e la sua normale: servono sia al bordo sia alle ventose */
export function along([x0, y0, x1, y1, x2, y2, x3, y3]: Curve, t: number): [number, number, number, number] {
  const u = 1 - t;
  const mix = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  const slope = (a: number, b: number, c: number, d: number) => u * u * (b - a) + 2 * u * t * (c - b) + t * t * (d - c);
  const [dx, dy] = [slope(x0, x1, x2, x3), slope(y0, y1, y2, y3)];
  const size = Math.hypot(dx, dy) || 1;
  return [mix(x0, x1, x2, x3), mix(y0, y1, y2, y3), -dy / size, dx / size];
}

const STEPS = [0, 0.24, 0.46, 0.66, 0.84, 1];

/** Tentacolo che si assottiglia: `from` e `to` sono i bordi, -1 e 1 quelli esterni */
export function ribbon(c: Curve, wide: number, from = -1, to = 1): string {
  const edge = (side: number) =>
    STEPS.map((t) => {
      const [x, y, nx, ny] = along(c, t);
      const half = (wide * (1 - t * 0.62)) / 2;
      return `${short(x + nx * half * side)} ${short(y + ny * half * side)}`;
    });
  return `M${[...edge(from), ...edge(to).reverse()].join('L')}Z`;
}

/** Puntini tondi: un tratto lungo un decimo con le estremita' arrotondate */
export const dots = (spots: ReadonlyArray<readonly [number, number]>): string =>
  spots.map(([x, y]) => `M${x} ${y}L${short(x + 0.1)} ${y}`).join('');

/** Lo stesso pezzo in due posti con un tracciato solo per colore: zampe, mani */
export function twin(shapes: readonly Shape[], a: Placement, b: Placement): Shape[] {
  const second = place(shapes, b);
  return place(shapes, a).map((s, i) => ({ ...s, d: s.d + second[i].d }));
}

/** Guance: due ovali leggeri, meta' del testo di quelli in cubiche */
export const blush = (color: 'blood' | 'bloodLight', spots: ReadonlyArray<readonly [number, number, number, number]>, opacity = 0.85): Shape =>
  fill(
    color,
    spots
      .map(([x, y, rx, ry]) => {
        const [l, r, t, b] = [short(x - rx), short(x + rx), short(y - ry), short(y + ry)];
        return `M${l} ${y}Q${l} ${t} ${x} ${t}Q${r} ${t} ${r} ${y}Q${r} ${b} ${x} ${b}Q${l} ${b} ${l} ${y}Z`;
      })
      .join(''),
    opacity,
  );

export interface Crown {
  readonly cx: number;
  readonly cy: number;
  readonly rx: number;
  readonly ry: number;
  /** Gradi: 0 a destra, 90 in basso, 180 a sinistra, 270 in alto */
  readonly from: number;
  readonly to: number;
  readonly count: number;
  readonly long: number;
}

/** Una corona di aculei piegati all'indietro, chiusa sul centro */
export function quills({ cx, cy, rx, ry, from, to, count, long }: Crown): string {
  const step = (to - from) / count;
  const at = (deg: number, grow: number) => {
    const a = (deg * Math.PI) / 180;
    return `${short(cx + Math.cos(a) * (rx + grow))} ${short(cy + Math.sin(a) * (ry + grow))}`;
  };
  const spikes = Array.from({ length: count }, (_, i) => {
    const start = from + step * i;
    return `L${at(start, 0)}L${at(start + step * 0.25, long * (i % 2 ? 0.8 : 1))}`;
  });
  return `M${cx} ${cy}${spikes.join('')}L${at(to, 0)}Z`;
}

/** Solo le punte chiare di una corona */
export function tips({ cx, cy, rx, ry, from, to, count, long }: Crown): string {
  const step = (to - from) / count;
  return Array.from({ length: count }, (_, i) => {
    const a = ((from + step * (i + 0.25)) * Math.PI) / 180;
    const reach = long * (i % 2 ? 0.8 : 1);
    const p = (grow: number, bend: number) =>
      `${short(cx + Math.cos(a + bend) * (rx + grow))} ${short(cy + Math.sin(a + bend) * (ry + grow))}`;
    return `M${p(reach * 0.35, 0.02)}L${p(reach * 0.85, 0)}`;
  }).join('');
}
