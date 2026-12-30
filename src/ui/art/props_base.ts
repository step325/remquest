import type { ColorName, Shape } from './art';

/** Il contorno continuo: la sagoma stessa, ingrossata dal suo tratto */
export const outline = (d: string, width = 4): Shape => ({ d, fill: 'void', stroke: 'void', width });

export const fill = (d: string, color: ColorName, opacity?: number): Shape => ({
  d,
  fill: color,
  ...(opacity === undefined ? {} : { opacity }),
});

export const line = (d: string, color: ColorName, width = 1.5): Shape => ({
  d,
  stroke: color,
  width,
});

/** Un decimale basta, e toglie le code dei conti in virgola mobile */
const round = (n: number): number => Math.round(n * 10) / 10;

/** Un cerchio come tracciato (monete, borchie), in senso orario come il resto */
export const disc = (x: number, y: number, r: number): string => {
  const side = round(2 * r);
  return `M${round(x - r)} ${y}a${r} ${r} 0 1 1 ${side} 0a${r} ${r} 0 1 1 ${-side} 0Z`;
};
