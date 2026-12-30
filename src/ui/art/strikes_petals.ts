/** Petali: il taglio e' un filo di vento, e quello che si vede e' cio' che porta. */

import { art } from './art';
import { DIAGONAL, SWING, type Arc, type Seed, type StrikeArt, crossed, paint, rim, scatter, sickle, strew, trace } from './strikes_kit';

/* La tacca in punta e' quella del ciliegio: senza sarebbe una goccia rosa */
const LEAFLET = 'M0 6Q-6 0 -4 -6Q-2 -8 0 -5Q2 -8 4 -6Q6 0 0 6Z';
const PETAL = [
  rim('bloodDark', LEAFLET, 2.2),
  paint('bloodLight', LEAFLET),
  paint('boneLight', 'M0 4Q-4.6 -1 -3.4 -5.4Q-1.6 -6.6 -0.4 -4Q-2.4 -1 0 4Z'),
  paint('blood', 'M0 6Q-1.8 3.6 -2.4 2.4Q0 3.6 2.4 2.4Q1.8 3.6 0 6Z'),
];
const VEINS = trace('blood', 0.6, 'M0 4L0 -2M0 2L1.8 -2.6');

const FIVE = [0, 72, 144, 216, 288];
/** Il fiore intero, largo circa 26 */
const BLOSSOM = [
  ...PETAL.map((s) => ({ ...s, d: scatter([s], FIVE.map((deg) => [8 * Math.sin((deg * Math.PI) / 180), -8 * Math.cos((deg * Math.PI) / 180), 1.05, deg] as const))[0].d })),
  trace('bloodMid', 0.9, 'M0 0L0 -6M0 0L5.7 -1.9M0 0L3.5 4.9M0 0L-3.5 4.9M0 0L-5.7 -1.9'),
  paint('gold', 'M0 -2.6L2.4 -0.8L1.5 2.1L-1.5 2.1L-2.4 -0.8Z'),
  paint('goldLight', 'M0 -7.4L1 -6L0 -5L-1 -6ZM7 -2.3L6.2 -0.9L4.7 -1.6L5.6 -3ZM-7 -2.3L-5.6 -3L-4.7 -1.6L-6.2 -0.9ZM0 -2.6L0 0L-2.4 -0.8Z'),
];

const wind = (arc: Arc, from: number, to: number, thick: number) => [
  rim('bloodMid', sickle(arc, thick, from, to), 2),
  paint('bloodLight', sickle(arc, thick, from, to)),
  paint('boneLight', sickle(arc, thick * 0.45, from + 0.06, to - 0.1, -1)),
];
const threads = (arc: Arc, from: number, to: number) =>
  paint('bloodLight', sickle(arc, 2, from, to - 0.1, 6) + sickle(arc, 2.4, from + 0.14, to, -11) + sickle(arc, 1.8, from + 0.3, to - 0.04, -15), 0.9);
const petals = (arc: Arc, seeds: readonly Seed[]) => strew(arc, [...PETAL, VEINS], seeds);

export const PETALS: StrikeArt = {
  slash: [
    art([...wind(SWING, 0, 0.55, 8), ...petals(SWING, [[0.1, 3, 0.6, 60], [0.28, -2, 0.8, 110], [0.44, 3, 0.9, 150], [0.56, -4, 0.7, 80]])]),
    art([
      threads(SWING, 0.1, 0.98),
      ...wind(SWING, 0, 1, 11),
      ...petals(SWING, [[0.08, 2, 0.55, 40], [0.2, -5, 0.7, 120], [0.3, 4, 0.85, 75], [0.42, -4, 0.95, 160], [0.52, 6, 0.8, 20], [0.62, -2, 1, 100], [0.72, 5, 0.75, 200], [0.8, -5, 0.8, 130], [0.9, 2, 0.6, 70], [0.4, -15, 0.6, 10], [0.66, -14, 0.65, 240]]),
    ]),
    art([
      threads(SWING, 0.16, 0.9),
      ...petals(SWING, [[0.14, 5, 0.55, 90], [0.26, -8, 0.7, 170], [0.38, 6, 0.8, 30], [0.5, -10, 0.85, 220], [0.6, 5, 0.7, 120], [0.72, -6, 0.8, 300], [0.86, 0, 0.6, 60]]),
    ]),
  ],
  cross: [
    art([threads(DIAGONAL, 0.1, 0.9), ...wind(DIAGONAL, 0, 1, 11), ...petals(DIAGONAL, [[0.12, 2, 0.6, 80], [0.28, -5, 0.8, 140], [0.42, 5, 0.9, 40], [0.58, -5, 1, 200], [0.74, 4, 0.8, 100], [0.9, -2, 0.6, 20]])]),
    art([
      ...crossed(wind(DIAGONAL, 0, 1, 10)),
      ...crossed(petals(DIAGONAL, [[0.08, 1, 0.6, 80], [0.2, -4, 0.75, 150], [0.28, 5, 0.6, 30], [0.74, 4, 0.75, 110], [0.84, -5, 0.65, 200], [0.94, 1, 0.5, 60]])),
      ...scatter(BLOSSOM, [[32, 31, 1.15, 12]]),
      ...scatter([...PETAL, VEINS], [[32, 7, 0.6, 30], [10, 33, 0.6, 250], [54, 32, 0.6, 110], [30, 56, 0.6, 170]]),
    ]),
    art([
      ...crossed(wind(DIAGONAL, 0.02, 0.2, 3)),
      ...crossed(wind(DIAGONAL, 0.82, 1, 3)),
      ...scatter([...PETAL, VEINS], [[32, 13, 0.9, 20], [45, 21, 0.8, 80], [50, 36, 0.9, 130], [40, 48, 0.8, 200], [24, 49, 0.9, 170], [13, 38, 0.8, 260], [18, 21, 0.9, 310]]),
    ]),
  ],
  contact: art(scatter(BLOSSOM, [[32, 33, 1.9, -8]])),
  shards: [
    art(scatter([...PETAL, VEINS], [[32, 34, 4, 20]])),
    art(scatter(BLOSSOM, [[32, 33, 1.9]])),
    art([
      ...scatter([rim('leafDark', 'M0 10Q-8 2 0 -12Q8 2 0 10Z', 6), paint('leaf', 'M0 10Q-8 2 0 -12Q8 2 0 10Z'), paint('leafLight', 'M0 10Q-8 2 0 -12Z'), trace('leafDark', 1.6, 'M0 14L0 -8M0 4L3 0M0 0L-3 -4')], [[32, 32, 2.1, 35]]),
    ]),
  ],
  detail: [
    art(scatter([...PETAL, VEINS], [[14, 12, 0.7, 40], [30, 4, 0.8, 120], [47, 14, 0.75, 200], [22, 27, 0.65, 290], [54, 30, 0.7, 80]])),
    art(scatter([...PETAL, VEINS], [[22, 16, 0.75, 260], [40, 22, 0.8, 330], [9, 30, 0.65, 150], [56, 9, 0.6, 20]])),
  ],
};
