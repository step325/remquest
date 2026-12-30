/** Dove sta ogni cosa nella stanza, nelle sue coordinate 380x232. */

import type { Spot } from '../lib/goods/index';

export const ROOM_W = 380;
export const ROOM_H = 232;

export interface Place {
  x: number;
  y: number;
  /** Lato della figura */
  size: number;
}

export const PLACES: Readonly<Record<Spot, Place>> = {
  wall: { x: 20, y: 48, size: 56 },
  window: { x: 228, y: 64, size: 72 },
  shelf: { x: 300, y: 30, size: 72 },
  bed: { x: 2, y: 122, size: 96 },
  desk: { x: 294, y: 107, size: 80 },
  rug: { x: 130, y: 114, size: 120 },
  lamp: { x: 258, y: 154, size: 48 },
  plant: { x: 330, y: 183, size: 48 },
};

/** Dal piu' lontano al piu' vicino; il compagno passa fra i due gruppi */
export const BEHIND: readonly Spot[] = ['wall', 'window', 'shelf', 'desk', 'rug', 'bed'];
export const IN_FRONT: readonly Spot[] = ['lamp', 'plant'];

/** Come si dorme in un letto, nelle coordinate 64x64 della sua figura */
export interface Rest {
  /** Dove poggia il compagno */
  x: number;
  y: number;
  /** Quanto si rimpicciolisce per starci */
  scale: number;
  /** Lo stesso con qualcosa in testa, dove il letto ha un tetto */
  hatScale?: number;
  /** La parte del letto che gli passa davanti: sponda, cuscini, tende */
  front?: string;
}

const RESTS: Readonly<Record<string, Rest>> = {
  '': { x: 37, y: 41, scale: 1 },
  'decor:nest': {
    x: 32, y: 46, scale: 1,
    front: 'M0 64V42L6 35.4L24 38L24.6 40L41 39.4L41.4 37.6L53.6 35.4V40L64 42V64Z',
  },
  'decor:hammock': {
    x: 30, y: 45, scale: 0.9,
    front: 'M10 22L13.6 23L17 30.4L22 35L28 36.6H48V64H10Z',
  },
  // Il vano fra le tende, a rovescio: tutto il resto del baldacchino sta davanti
  'decor:canopy': {
    x: 32, y: 49, scale: 0.78, hatScale: 0.62,
    front: 'M0 0V64H64V0ZM24.4 22L23.4 23.6L18 31L14.4 33.4L16 40L17.4 46H46.6L48 40L49.6 33.4L46 31L40.6 23.6L39.6 22Z',
  },
};

export function restIn(bed: string, hat = ''): Rest {
  const rest = RESTS[bed] ?? RESTS[''];
  return hat !== '' && rest.hatScale ? { ...rest, scale: rest.hatScale } : rest;
}

/** Dal tappeto, dove nasce, al letto: passi in unita' della stanza */
export function wayToBed({ x, y, scale }: Rest): { x: number; y: number } {
  const { x: left, y: top, size } = PLACES.bed;
  const unit = size / 64;
  // La figura del compagno poggia tre pixel e mezzo sopra il suo riquadro
  return { x: left + x * unit - ROOM_W / 2, y: top + y * unit + 3.5 * scale - 218 };
}

/** Le targhe sulla mensola: la prima, il passo, il lato */
export const TROPHY = { x: 107, y: 14, step: 41, size: 40 } as const;
/** Le due frecce per sfogliare, ai capi della mensola */
export const ARROWS = { left: 79, right: 271, y: 18, w: 26, h: 32 } as const;

/** Una misura della stanza in percentuale del suo riquadro */
export const across = (x: number) => `${(x / ROOM_W) * 100}%`;
export const down = (y: number) => `${(y / ROOM_H) * 100}%`;
