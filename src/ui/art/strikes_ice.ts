/** Ghiaccio: il taglio cresce come un cristallo, e come un cristallo si spacca. */

import { art } from './art';
import { DIAGONAL, SWING, type Arc, type Seed, type StrikeArt, crossed, paint, rim, scatter, sickle, strew, trace } from './strikes_kit';

/* Tre facce, sempre: una in luce, una in ombra, una che riflette */
const SPIKE = 'M-4 3L-3 -7L0 -15L4 -6L5 3Z';
const CRYSTAL = [
  rim('skyDark', SPIKE, 2.4),
  paint('sky', SPIKE),
  paint('skyLight', 'M-4 3L-3 -7L0 -15L0 -5L-1 3Z'),
  paint('skyMid', 'M0 -5L4 -6L5 3L2 3Z'),
  trace('white', 0.7, 'M-2.4 -6.4L-0.6 -11.4'),
];
const CHIP_D = 'M-4 1L-1 -5L4 -2L2 4Z';
const CHIP = [rim('skyDark', CHIP_D, 2), paint('sky', CHIP_D), paint('skyLight', 'M-4 1L-1 -5L0 0Z'), paint('skyMid', 'M4 -2L2 4L0 0Z')];

const edge = (arc: Arc, thick: number, from = 0, to = 1) => [
  rim('skyDark', sickle(arc, thick, from, to), 2.4),
  paint('skyMid', sickle(arc, thick, from, to)),
  paint('sky', sickle(arc, thick * 0.74, from + 0.03, to - 0.04, -1)),
  paint('skyLight', sickle(arc, thick * 0.4, from + 0.08, to - 0.12, -1.6)),
];
/** Le venature: dove poi si rompera' */
const cracks = (arc: Arc, at: readonly number[], depth: number) =>
  strew(arc, [trace('skyDark', 0.9, `M0 0L1.4 ${depth * 0.4}L-1 ${depth * 0.6}L0.6 ${depth}`), trace('white', 0.6, `M-1 0.6L0.4 ${depth * 0.4}`)], at.map((t): Seed => [t, -1]));
const spikes = (arc: Arc, seeds: readonly Seed[]) => strew(arc, CRYSTAL, seeds);

const STAR = [0, 60, 120, 180, 240, 300];

/* La crosta sul mostro, gia' in due meta' lungo la crepa */
const HALVES = [
  ['M12 18L22 8L33 10L29 21L35 30L28 41L32 55L18 53L8 40Z', 'M12 18L22 8L25 20L17 34L8 40Z', 'M28 41L32 55L18 53L22 44Z', 'M14.6 19L22 11.4M12 26L11 34', 'M29 21L22 26L24 34L17 40M28 41L23 46'],
  ['M36 10L47 12L56 24L54 42L44 55L35 55L31 41L38 30L32 21Z', 'M36 10L47 12L43 24L38 30L32 21Z', 'M56 24L54 42L44 55L46 36Z', 'M38.6 12.4L45 13.8M36 22L39 27', 'M38 30L45 28L49 33M31 41L38 43L40 49'],
] as const;

export const ICE: StrikeArt = {
  slash: [
    art([...spikes(SWING, [[0.2, 0, 0.45, -20], [0.36, 0, 0.55, -20], [0.5, 0, 0.5, -20]]), ...edge(SWING, 19, 0, 0.58), ...cracks(SWING, [0.3], 6)]),
    art([
      ...spikes(SWING, [[0.1, 0, 0.4, -30], [0.2, 0, 0.6, -10], [0.3, 0, 0.5, -35], [0.4, 0, 0.75, -12], [0.52, 0, 0.6, -32], [0.62, 0, 0.75, -10], [0.73, 0, 0.55, -30], [0.84, 0, 0.5, -12]]),
      ...edge(SWING, 25),
      ...cracks(SWING, [0.26, 0.44, 0.58, 0.74], 8),
      ...strew(SWING, CHIP, [[0.36, -18, 0.6, 20], [0.5, -20, 0.45, 80], [0.62, -18, 0.6, 140], [0.94, 6, 0.5, 0]]),
    ]),
    art([
      ...[[0.06, 0.2], [0.27, 0.42], [0.5, 0.63], [0.72, 0.9]].flatMap(([from, to]) => edge(SWING, 4, from, to)),
      ...strew(SWING, CHIP, [[0.2, 7, 0.6, 20], [0.34, -8, 0.8, 90], [0.46, 7, 0.8, 160], [0.58, -8, 0.7, 40], [0.68, 6, 0.7, 210], [0.8, -7, 0.6, 120]]),
    ]),
  ],
  cross: [
    art([...spikes(DIAGONAL, [[0.2, 0, 0.5, -20], [0.34, 0, 0.7, 5], [0.48, 0, 0.55, -20], [0.62, 0, 0.75, 5], [0.76, 0, 0.5, -20]]), ...edge(DIAGONAL, 20), ...cracks(DIAGONAL, [0.35, 0.6], 8)]),
    art([
      ...crossed(spikes(DIAGONAL, [[0.12, 0, 0.45, -20], [0.23, 0, 0.6, 8], [0.76, 0, 0.6, -10], [0.88, 0, 0.45, 12]])),
      ...crossed(edge(DIAGONAL, 19)),
      ...crossed(cracks(DIAGONAL, [0.24, 0.76], 6)),
      // Nel mezzo nasce un fiocco
      ...scatter(CRYSTAL, STAR.map((deg) => [32 + 5 * Math.sin((deg * Math.PI) / 180), 32 - 5 * Math.cos((deg * Math.PI) / 180), 1, deg] as const)),
      paint('skyLight', 'M32 26L37 29L37 35L32 38L27 35L27 29Z'),
      paint('white', 'M32 26L32 32L27 35L27 29Z', 0.8),
    ]),
    art([
      ...crossed(edge(DIAGONAL, 3.4, 0.02, 0.18)),
      ...crossed(edge(DIAGONAL, 3.4, 0.82, 0.98)),
      ...scatter(CHIP, [[32, 12, 1.1, 20], [44, 19, 0.9, 80], [51, 33, 1.1, 150], [42, 45, 1, 30], [31, 52, 0.9, 200], [20, 45, 1.1, 260], [12, 32, 0.9, 110], [21, 19, 1, 300], [33, 32, 0.8, 0]]),
    ]),
  ],
  contact: art([
    ...scatter(CRYSTAL, STAR.map((deg) => [32 + 9 * Math.sin((deg * Math.PI) / 180), 32 - 9 * Math.cos((deg * Math.PI) / 180), 1.3, deg] as const)),
    ...scatter(CHIP, [[47, 12, 0.7, 30], [55, 32, 0.6, 80], [17, 52, 0.7, 150], [9, 32, 0.6, 210]]),
    rim('skyMid', 'M32 19L43 25L43 39L32 45L21 39L21 25Z', 1),
    paint('sky', 'M32 19L43 25L43 39L32 45L21 39L21 25Z'),
    paint('skyLight', 'M32 19L43 25L32 32L21 39L21 25Z'),
    trace('skyDark', 1.3, 'M32 32L43 25M32 32L21 39M32 32L36 43M32 32L27 21'),
    paint('white', 'M24 27L31 22L28 30Z'),
  ]),
  shards: [
    art([...scatter(CRYSTAL, [[30, 46, 2.6, 14]])]),
    art(scatter(CHIP, [[28, 36, 5], [50, 13, 1.8, 60]])),
    art([
      rim('skyDark', 'M8 40L30 10L56 22L42 54Z', 5),
      paint('sky', 'M8 40L30 10L56 22L42 54Z'),
      paint('skyLight', 'M8 40L30 10L34 32Z'),
      paint('skyMid', 'M42 54L56 22L34 32Z'),
      trace('white', 2.4, 'M16 34L27 19'),
      trace('skyDark', 1.8, 'M34 32L30 40L34 46'),
    ]),
  ],
  detail: HALVES.map(([whole, light, dark, glint, split]) =>
    art([
      rim('skyDark', whole, 2.6),
      paint('sky', whole),
      paint('skyLight', light),
      paint('skyMid', dark),
      trace('white', 1, glint),
      trace('skyDark', 1, split),
    ])
  ),
};
