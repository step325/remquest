/** Il teatrino di carta sul suo zoccolo: la cornice comune dei campi di battaglia in vetrina. */

import { type Art, type ColorName, type Shape, art } from './art';
import { at, fill, line } from './scenes_a_kit';

const CARD = 'M7 46V13L14 6H50L57 13V46Z';
const BASE = 'M3 45H61V54L57 60H7L3 54Z';

/** I tratti si assottigliano meno del disegno, o in vetrina sparirebbero */
export const mini = (shapes: readonly Shape[], x: number, y: number, s: number): Shape[] =>
  shapes.map((shape) => ({
    ...shape,
    d: at(shape.d, x, y, s),
    ...(shape.width === undefined ? {} : { width: Math.round(shape.width * Math.abs(s) * 13) / 10 }),
  }));

interface Stage {
  readonly sky: ColorName;
  readonly soil: readonly [dark: ColorName, mid: ColorName, light: ColorName];
  readonly back: readonly Shape[];
  readonly cast: readonly Shape[];
  /** Dettagli dello zoccolo: il terreno visto in sezione */
  readonly ground: readonly Shape[];
}

export const diorama = ({ sky, soil: [dark, mid, light], back, cast, ground }: Stage): Art =>
  art([
    { d: CARD + BASE, fill: 'void', stroke: 'void', width: 4 },
    fill('goldDark', CARD),
    fill('goldMid', 'M7 46V13L14 6H50L51 7.6H15L8.8 13.8V46Z'),
    fill(sky, 'M9 46V14L15 8H49L55 14V46Z'),
    ...back,
    fill(dark, BASE),
    fill(mid, 'M3 45H61V50L54 52L46 50.6L36 52.6L26 50.6L16 52.4L3 50Z'),
    line(light, 1.2, 'M3.6 45.6H60.4'),
    ...ground,
    fill('void', 'M61 45V54L57 60H52L56 54V45Z', 0.35),
    ...cast,
  ]);

