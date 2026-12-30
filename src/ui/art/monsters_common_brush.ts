import type { ColorName, Shape } from './art';

/**
 * Pennelli dei mostri comuni: accorciano le figure senza cambiarne il formato.
 * Il contorno e' la sagoma stessa ingrossata dal tratto, cosi' resta largo
 * uguale ovunque anche quando si ritocca la posa.
 */

/** Sagoma dei volumi pieni, ingrossata di 2 unita' */
export const outline = (d: string): Shape => ({ d, fill: 'void', stroke: 'void', width: 4 });

/** Sagoma degli arti disegnati a tratto: `width` e' quello dell'arto */
export const limbOutline = (d: string, width: number): Shape => ({
  d,
  stroke: 'void',
  width: width + 4,
});

export const fill = (color: ColorName, d: string, opacity?: number): Shape => ({
  d,
  fill: color,
  ...(opacity === undefined ? {} : { opacity }),
});

export const line = (color: ColorName, width: number, d: string): Shape => ({
  d,
  stroke: color,
  width,
});
