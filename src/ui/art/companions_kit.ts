/**
 * Ferri del mestiere dei compagni.
 *
 * Le tre pose di una creatura riusano gli stessi pezzi (testa, ali, corna)
 * spostati e inclinati: `place` li sposta senza riscriverli, cosi' un ritocco
 * al muso arriva in tutte le pose.
 */

import { type Art, type ColorName, type Shape, art } from './art';

export type Mood = 'asleep' | 'idle' | 'happy';
export type Poses = Readonly<Record<Mood, Art>>;

const round = (n: number): number => Math.round(n * 10) / 10;

export const fill = (color: ColorName, d: string, opacity?: number): Shape =>
  opacity === undefined ? { d, fill: color } : { d, fill: color, opacity };

export const line = (color: ColorName, width: number, d: string): Shape => ({
  d,
  stroke: color,
  width,
});

/** Contorno continuo: i pezzi pieni, ingrassati di due unita' per lato */
export const outline = (...parts: readonly string[]): Shape => ({
  d: parts.join(''),
  fill: 'void',
  stroke: 'void',
  width: 4,
});

export function oval(cx: number, cy: number, rx: number, ry: number): string {
  const [kx, ky] = [rx * 0.55, ry * 0.55];
  const p = (x: number, y: number) => `${round(x)} ${round(y)}`;
  return (
    `M${p(cx - rx, cy)}C${p(cx - rx, cy - ky)} ${p(cx - kx, cy - ry)} ${p(cx, cy - ry)}` +
    `C${p(cx + kx, cy - ry)} ${p(cx + rx, cy - ky)} ${p(cx + rx, cy)}` +
    `C${p(cx + rx, cy + ky)} ${p(cx + kx, cy + ry)} ${p(cx, cy + ry)}` +
    `C${p(cx - kx, cy + ry)} ${p(cx - rx, cy + ky)} ${p(cx - rx, cy)}Z`
  );
}

export interface Placement {
  readonly x?: number;
  readonly y?: number;
  /** Gradi, in senso orario */
  readonly turn?: number;
  readonly sx?: number;
  readonly sy?: number;
}

/**
 * Sposta un tracciato: scala, ruota attorno all'origine, trasla.
 * Capisce solo M, L, C, Q e Z assoluti, gli unici usati dai compagni.
 */
export function placePath(d: string, { x = 0, y = 0, turn = 0, sx = 1, sy = sx }: Placement): string {
  const a = (turn * Math.PI) / 180;
  const [cos, sin] = [Math.cos(a), Math.sin(a)];
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, px: string, py: string) => {
    const [u, v] = [Number(px) * sx, Number(py) * sy];
    return `${round(u * cos - v * sin + x)} ${round(u * sin + v * cos + y)}`;
  });
}

export const place = (shapes: readonly Shape[], where: Placement): Shape[] =>
  shapes.map((s) => ({ ...s, d: placePath(s.d, where) }));

/**
 * La posa finita, rimpicciolita appena verso la linea di terra: ali e braccia
 * alzate si disegnano fino al bordo e qui ritrovano il margine comune.
 */
export const pose = (shapes: readonly Shape[]): Art =>
  art(place(shapes, { x: 1.6, y: 2.4, sx: 0.95 }));

/** Coda o braccio: un tratto grosso con il suo contorno */
export const limb = (d: string, width: number, base: ColorName): Shape[] => [
  line('void', width + 4, d),
  line(base, width, d),
];

/** Occhio spalancato, tutto pupilla: due riflessi lo tengono vivo */
export const openEye = (cx: number, cy: number, rx: number, ry: number): Shape[] => [
  fill('void', oval(cx, cy, rx, ry)),
  fill('white', oval(cx - rx * 0.25, cy - ry * 0.4, rx * 0.42, ry * 0.34)),
  fill('steel', oval(cx + rx * 0.3, cy + ry * 0.5, rx * 0.25, ry * 0.18)),
];

/** Occhi chiusi: all'ingiu' nel sonno, all'insu' nella festa */
export const shutEye = (cx: number, cy: number, w: number, bend: number, width = 2): Shape =>
  line('void', width, `M${cx - w} ${cy}Q${cx} ${round(cy + bend)} ${cx + w} ${cy}`);
