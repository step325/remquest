/** Il cuscino: lo usano l'amaca e, a mucchi, il nido. */

import { type ColorName, type Shape } from './art';
import { fill, place } from './decor_kit';

interface Cushion {
  readonly at: readonly [x: number, y: number];
  readonly half: readonly [w: number, h: number];
  readonly turn: number;
  readonly tones: readonly [dark: ColorName, base: ColorName, light: ColorName];
  readonly trim: readonly Shape[];
}

/** Un cuscino gonfio con gli angoli a punta; `trim` e' il suo ricamo */
export function cushion({ at: [x, y], half: [w, h], turn, tones: [dark, base, light], trim }: Cushion): Shape[] {
  const body = `M${-w} ${-h}Q0 ${-h * 1.35} ${w} ${-h}Q${w * 0.94} 0 ${w} ${h}Q0 ${h * 1.35} ${-w} ${h}Q${-w * 0.94} 0 ${-w} ${-h}Z`;
  const shapes: Shape[] = [
    { d: body, fill: 'void', stroke: 'void', width: 3 },
    fill(base, body),
    fill(dark, `M${w} ${-h * 0.2}L${w} ${h}Q0 ${h * 1.35} ${-w} ${h}Q0 ${h * 0.7} ${w * 0.7} ${h * 0.2}Z`),
    fill(light, `M${-w} ${-h}Q0 ${-h * 1.35} ${w} ${-h}Q0 ${-h * 0.9} ${-w * 0.8} ${h * 0.4}Z`),
    ...trim,
  ];
  return place(shapes, { x, y, turn });
}
