/** Costellazioni: il taglio unisce i punti, e per un attimo e' una figura del cielo. */

import { art } from './art';
import { DIAGONAL, SWING, type Arc, type Place, type StrikeArt, crossed, paint, pointOn, rim, scatter, sickle, trace } from './strikes_kit';

const STAR_D = 'M0 -9L1.9 -1.9L9 0L1.9 1.9L0 9L-1.9 1.9L-9 0L-1.9 -1.9Z';
const STAR = [
  rim('night', STAR_D, 2.6),
  paint('gold', STAR_D),
  paint('goldLight', 'M0 -9L1.9 -1.9L0 0L-9 0L-1.9 -1.9ZM9 0L1.9 1.9L0 0Z'),
  paint('white', 'M0 -2L2 0L0 2L-2 0Z'),
];
const DOT = [rim('night', 'M0 -2L2 0L0 2L-2 0Z', 1.6), paint('skyLight', 'M0 -2L2 0L0 2L-2 0Z')];

/** La fetta di notte dietro al taglio: tiene le stelle leggibili anche di giorno */
const sky = (arc: Arc, thick: number, from = 0, to = 1) => [
  rim('night', sickle(arc, thick, from, to), 3),
  paint('skyDark', sickle(arc, thick, from, to)),
  paint('manaDark', sickle(arc, thick * 0.7, from + 0.04, to - 0.08, -thick * 0.14)),
  paint('manaMid', sickle(arc, thick * 0.26, from + 0.1, to - 0.3, -thick * 0.3)),
  paint('sky', sickle(arc, thick * 0.12, from + 0.02, to - 0.02)),
];
/** I punti dell'arco da unire, un po' dentro e un po' fuori */
const nodes = (arc: Arc, at: readonly (readonly [number, number, number])[]): Place[] =>
  at.map(([t, out, scale]) => {
    const [x, y] = pointOn(arc, t, out);
    return [x, y, scale];
  });
const joined = (places: readonly Place[]) => {
  const d = places.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  return [trace('night', 3, d), trace('goldLight', 1.1, d)];
};

const PATH = nodes(SWING, [[0.02, 0, 0.5], [0.2, -8, 0.4], [0.36, 1, 0.7], [0.52, -10, 0.5], [0.66, 0, 0.8], [0.82, -7, 0.45], [0.97, 0, 0.6]]);
const HALF = nodes(DIAGONAL, [[0.03, 0, 0.5], [0.2, -6, 0.45], [0.36, 3, 0.55], [0.64, 3, 0.55], [0.8, -6, 0.45], [0.97, 0, 0.5]]);

/* La spada in cielo: i tre tempi in cui si accende, dalla punta all'elsa */
const SWORD: readonly (readonly Place[])[] = [
  [[12, 52, 0.7], [27, 37, 0.5]],
  [[27, 37, 0.4], [42, 22, 0.7]],
  [[34, 14, 0.5], [42, 22, 0.5], [50, 30, 0.5], [42, 22, 0.4], [52, 12, 0.7]],
];

export const STARS: StrikeArt = {
  slash: [
    art([...sky(SWING, 16, 0, 0.56), ...joined(PATH.slice(0, 4)), ...scatter(STAR, PATH.slice(0, 4))]),
    art([
      ...sky(SWING, 25),
      ...scatter(DOT, [[50, 14, 0.6], [55, 30, 0.6], [46, 40, 0.6], [36, 50, 0.6], [24, 53, 0.5], [30, 18, 0.7], [18, 34, 0.6], [59, 50, 0.7], [8, 48, 0.5]]),
      ...joined(PATH),
      ...scatter(STAR, PATH),
    ]),
    art([
      ...sky(SWING, 3, 0.1, 0.34),
      ...sky(SWING, 3, 0.7, 0.94),
      ...joined(PATH.slice(2, 5)),
      ...scatter(STAR, PATH),
      ...scatter(DOT, [[30, 18, 0.8], [18, 34, 0.7], [59, 50, 0.8], [40, 56, 0.6]]),
    ]),
  ],
  cross: [
    art([...sky(DIAGONAL, 20), ...joined(HALF), ...scatter(STAR, HALF), ...scatter(DOT, [[44, 12, 0.7], [16, 44, 0.7], [52, 30, 0.6]])]),
    art([
      ...crossed(sky(DIAGONAL, 19)),
      ...crossed(joined(HALF)),
      ...crossed(scatter(STAR, HALF)),
      // Il cerchio dell'astrolabio attorno alla stella di mezzo
      trace('night', 4.4, 'M32 15C42 15 49 22 49 32C49 42 42 49 32 49C22 49 15 42 15 32C15 22 22 15 32 15Z'),
      trace('goldMid', 2, 'M32 15C42 15 49 22 49 32C49 42 42 49 32 49C22 49 15 42 15 32C15 22 22 15 32 15Z'),
      trace('goldLight', 1, 'M32 13L32 17M51 32L47 32M32 51L32 47M13 32L17 32'),
      ...scatter(STAR, [[32, 32, 1.5]]),
      ...scatter(DOT, [[32, 6, 0.8], [6, 32, 0.7], [58, 33, 0.8], [32, 58, 0.7]]),
    ]),
    art([
      ...crossed(scatter(STAR, [HALF[0], HALF[1], HALF[4], HALF[5]])),
      ...joined([[32, 14], [47, 26], [42, 46], [22, 46], [17, 26], [32, 14]]),
      ...scatter(STAR, [[32, 14, 0.8], [47, 26, 0.6], [42, 46, 0.7], [22, 46, 0.6], [17, 26, 0.7]]),
      ...scatter(DOT, [[32, 32, 1], [27, 36, 0.6], [38, 28, 0.6]]),
    ]),
  ],
  contact: art([
    trace('night', 6, 'M32 11C45 11 53 20 53 32C53 45 44 53 32 53C19 53 11 44 11 32C11 20 19 11 32 11Z'),
    trace('goldMid', 3, 'M32 11C45 11 53 20 53 32C53 45 44 53 32 53C19 53 11 44 11 32C11 20 19 11 32 11Z'),
    trace('goldLight', 1.2, 'M14 24C17 16 23 12 32 11M47 17L44 20M47 47L44 44M17 47L20 44M17 17L20 20'),
    ...scatter(STAR, [[32, 32, 3.1]]),
    ...scatter(DOT, [[46, 18, 1.1], [18, 46, 1.1]]),
  ]),
  shards: [
    art(scatter(STAR, [[32, 32, 3.2]])),
    art([
      rim('night', 'M42 8Q14 8 12 32Q14 56 42 56Q26 46 26 32Q26 18 42 8Z', 6),
      paint('gold', 'M42 8Q14 8 12 32Q14 56 42 56Q26 46 26 32Q26 18 42 8Z'),
      paint('goldLight', 'M42 8Q14 8 12 32Q18 16 42 8Z'),
      paint('goldMid', 'M20 26L23 28L20 31L18 28ZM22 42L25 45L22 47Z'),
      ...scatter(STAR, [[46, 30, 1.1]]),
    ]),
    art([
      rim('night', 'M32 14Q50 15 50 32Q49 50 32 50Q14 49 14 32Q15 15 32 14Z', 5),
      paint('mana', 'M32 14Q50 15 50 32Q49 50 32 50Q14 49 14 32Q15 15 32 14Z'),
      paint('manaLight', 'M32 14Q42 15 46 22L15 30Q17 15 32 14Z'),
      paint('manaMid', 'M50 34Q48 50 32 50Q22 49 17 42Z'),
      trace('night', 6, 'M4 42Q32 42 60 20'),
      trace('gold', 3.4, 'M4 42Q32 42 60 20'),
    ]),
  ],
  detail: SWORD.map((points) => art([...joined(points), ...scatter(STAR, points)])),
};
