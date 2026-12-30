/** Fulmine: non passa, si pianta. E poi salta via cercando terra. */

import { art } from './art';
import { type Place, type StrikeArt, crossed, paint, rim, scatter, trace } from './strikes_kit';

const SPARK_D = 'M0 -6L1.4 -1.4L6 0L1.4 1.4L0 6L-1.4 1.4L-6 0L-1.4 -1.4Z';
const SPARK = [rim('manaDark', SPARK_D, 1.8), paint('gold', SPARK_D), paint('goldLight', 'M0 -6L1.4 -1.4L0 0L-6 0L-1.4 -1.4Z')];

/** Una saetta spezzata: corpo pieno, faccia in luce, anima chiara */
const bolt = (body: string, lit: string, core: string) => [
  rim('manaDark', body, 4),
  rim('mana', body, 1.4),
  paint('flame', body),
  paint('gold', lit),
  trace('goldLight', 2, core),
  trace('white', 0.7, core),
];
/** Le diramazioni, sottili: finiscono sempre nel vuoto */
const veins = (d: string) => [trace('manaDark', 4, d), trace('mana', 2.2, d), trace('manaLight', 0.9, d)];

const FULL = bolt(
  'M57 2L46 21L54 20L38 37L46 37L4 61L27 41L19 42L38 23L31 24Z',
  'M57 2L38 25L45 25L29 40L36 39L4 61L27 41L19 42L38 23L31 24Z',
  'M53 7L38.6 23.4L43 23.6L28 39.6L31 40.6L16 52'
);
const FIRST = bolt(
  'M2 2L26 15L22 20L43 30L38 35L62 62L31 43L36 38L15 28L20 23Z',
  'M2 2L26 15L22 20L43 30L38 35L62 62L35 36L39 31L19 22L23 17Z',
  'M8 6L23 15.6L20 20.6L40 30.6L36.4 35L50 48'
);

const sparks = (places: readonly Place[]) => scatter(SPARK, places);
/** Un salto: arco sottile fra due punti, con la bruciatura ai capi */
const jump = (d: string, ends: readonly Place[]) =>
  art([trace('manaDark', 6, d), trace('mana', 3.6, d), trace('gold', 2, d), trace('goldLight', 0.8, d), ...sparks(ends)]);

export const LIGHTNING: StrikeArt = {
  slash: [
    art([...bolt('M57 2L46 21L54 20L36 39L40 26L32 27Z', 'M57 2L41 24L47 24L36 39L40 26L32 27Z', 'M53 7L40 24L45 24L40 31'), ...sparks([[58, 14, 0.5], [30, 20, 0.4]])]),
    art([
      ...veins('M50 13L60 19L57 27L63 32M34 31L22 24L20 14L11 12M40 38L50 46L47 53L55 60M20 48L12 42L5 44M22 24L14 27'),
      ...FULL,
      ...sparks([[60, 38, 0.6], [12, 20, 0.5], [30, 56, 0.6], [44, 8, 0.4]]),
    ]),
    art([
      ...veins('M56 5L50 14L53 18M46 25L38 32L43 36M34 42L26 46M20 52L8 59'),
      ...sparks([[58, 22, 0.7], [30, 22, 0.6], [48, 44, 0.8], [17, 38, 0.6], [30, 55, 0.6]]),
    ]),
  ],
  cross: [
    art([...veins('M26 15L36 9L44 12M22 25L12 34L14 42M43 32L54 30L60 36M36 42L30 53L20 55'), ...FIRST]),
    art([
      ...veins('M32 20L32 9L27 3M32 44L33 55L38 62M20 32L9 30L3 35M45 32L55 34L61 29'),
      ...crossed(FIRST),
      rim('manaDark', 'M32 17L36 27L47 24L40 32L48 41L36 38L32 49L28 38L16 41L24 32L17 24L28 27Z', 2.4),
      paint('gold', 'M32 17L36 27L47 24L40 32L48 41L36 38L32 49L28 38L16 41L24 32L17 24L28 27Z'),
      paint('goldLight', 'M32 23L34.6 29L41 28L36.6 32L41 37L34.6 35.6L32 42L29.4 35.6L23 37L27.4 32L23 28L29.4 29Z'),
      ...sparks([[50, 12, 0.5], [13, 14, 0.4], [52, 50, 0.5], [11, 50, 0.5]]),
    ]),
    art([
      ...crossed(veins('M3 3L10 6L9 11L17 14M61 61L55 54L50 54L46 48')),
      ...sparks([[32, 13, 0.9], [47, 27, 0.7], [49, 41, 0.8], [32, 50, 0.9], [15, 40, 0.7], [18, 25, 0.8], [32, 32, 0.6]]),
    ]),
  ],
  contact: art([
    ...veins('M32 32L36 18L30 12L34 3M32 32L47 26L50 18L60 16M32 32L46 41L55 38L61 45M32 32L34 47L28 52L31 61M32 32L18 42L16 50L6 52M32 32L17 26L14 17L5 16'),
    rim('manaDark', 'M32 18L44 24L46 36L36 46L23 43L17 32L22 22Z', 2.4),
    paint('mana', 'M32 18L44 24L46 36L36 46L23 43L17 32L22 22Z'),
    paint('manaLight', 'M32 18L44 24L33 27L23 35L17 32L22 22Z'),
    ...scatter(SPARK, [[32, 32, 2]]),
    paint('goldLight', 'M32 25L34 30L39 32L34 34L32 39L30 34L25 32L30 30Z'),
  ]),
  shards: [
    art(bolt('M40 4L14 36L28 36L22 60L50 26L35 26Z', 'M40 4L14 36L28 36L22 60L31 32L20 32Z', 'M36 12L20 32')),
    art(scatter(SPARK, [[30, 34, 4], [52, 12, 1.4]])),
    art([
      ...scatter([rim('manaDark', 'M0 -7L6 -4L7 3L1 7L-6 4L-7 -3Z', 6), paint('mana', 'M0 -7L6 -4L7 3L1 7L-6 4L-7 -3Z'), paint('manaLight', 'M0 -7L6 -4L-1 -1L-7 -3Z')], [[32, 32, 2.8]]),
      trace('gold', 3.4, 'M20 38L29 30L33 38L44 26'),
    ]),
  ],
  detail: [
    jump('M50 14L42 18L46 25L36 27L38 34', [[50, 14, 0.7], [38, 34, 0.5]]),
    jump('M38 34L28 33L30 41L19 41L20 49', [[38, 34, 0.5], [20, 49, 0.6]]),
    jump('M20 49L30 50L28 56L42 55L46 61', [[20, 49, 0.5], [46, 60, 0.7]]),
  ],
};
