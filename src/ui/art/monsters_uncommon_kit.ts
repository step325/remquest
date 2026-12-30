import { type ColorName, type Shape } from './art';

/** Campitura piena */
export const fill = (color: ColorName, d: string, opacity?: number): Shape =>
  opacity === undefined ? { d, fill: color } : { d, fill: color, opacity };

/** Solo tratto: pieghe, crepe, fili di luce */
export const line = (color: ColorName, width: number, d: string): Shape => ({
  d,
  stroke: color,
  width,
});

/**
 * La sagoma scura che contorna la figura.
 *
 * Nasce dagli stessi volumi disegnati sopra, ingrossati dal tratto: cosi' il
 * contorno non puo' scollarsi quando si corregge un arto.
 */
export const contour = (...volumes: readonly string[]): Shape => ({
  d: volumes.join(''),
  fill: 'void',
  stroke: 'void',
  width: 3.4,
});

/**
 * La stessa forma dall'altro lato della tela, per le creature di fronte.
 *
 * Vale per i tracciati fatti solo di M, L, Q, C e Z assoluti: un arco
 * specchiato avrebbe bisogno anche del verso invertito.
 */
export const mirror = (d: string): string =>
  d.replace(
    /(-?[\d.]+)[ ,](-?[\d.]+)/g,
    (_, x: string, y: string) => `${Math.round((64 - Number(x)) * 10) / 10} ${y}`,
  );
