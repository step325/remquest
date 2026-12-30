/** Fuoco: la lama e' gia' passata, quello che resta sono le lingue che la inseguono. */

import { art } from './art';
import { DIAGONAL, SWING, type Arc, type Seed, type StrikeArt, crossed, paint, rim, scatter, sickle, strew, trace } from './strikes_kit';

const TONGUE = 'M-5 4Q-7 -2 -3 -6Q-3 -3 -1 -3Q-3 -9 3 -15Q2 -9 4 -7Q6 -4 5 4Z';
const LICK = [
  rim('bloodDark', TONGUE, 2.4),
  paint('flameDark', TONGUE),
  paint('flame', 'M-3.6 4Q-5 -1 -2.8 -3.6Q-2 -1 0 -2Q-1.6 -7 2 -11Q1.4 -7 3 -5Q4.6 -2 3.8 4Z'),
  paint('gold', 'M-2 4Q-2.6 1 -1 -0.4Q0.6 0 0.8 -5Q3 -1 2.4 4Z'),
];
const EMBER = [rim('bloodDark', 'M0 -4L3 0L0 4L-3 0Z', 1.6), paint('flame', 'M0 -4L3 0L0 4L-3 0Z'), paint('goldLight', 'M0 -4L0 1L-3 0Z')];

const heat = (arc: Arc, thick: number, from = 0, to = 1) => [
  rim('bloodMid', sickle(arc, thick, from, to), 2),
  paint('flame', sickle(arc, thick, from, to)),
  paint('gold', sickle(arc, thick * 0.66, from + 0.05, to - 0.06, -thick * 0.08)),
  paint('goldLight', sickle(arc, thick * 0.34, from + 0.12, to - 0.14, -thick * 0.14)),
  trace('flameDark', 0.8, sickle(arc, 1, from + 0.2, to - 0.3, -thick * 0.36)),
];
const licks = (arc: Arc, seeds: readonly Seed[]) => strew(arc, LICK, seeds);

export const FIRE: StrikeArt = {
  slash: [
    art([...licks(SWING, [[0.16, 0, 0.4, -20], [0.3, 0, 0.55, -25], [0.44, 0, 0.6, -30]]), ...heat(SWING, 18, 0, 0.58)]),
    art([
      ...licks(SWING, [[0.1, 0, 0.4, -40], [0.2, 0, 0.6, -45], [0.31, 0, 0.75, -50], [0.43, 0, 0.8, -50], [0.55, 0, 0.8, -52], [0.67, 0, 0.7, -50], [0.79, 0, 0.55, -45], [0.89, 0, 0.35, -40]]),
      ...strew(SWING, LICK, [[0.36, -11, 0.45, 215], [0.56, -11, 0.5, 215], [0.74, -9, 0.4, 215]]),
      ...heat(SWING, 25),
      ...strew(SWING, EMBER, [[0.34, 13, 0.5], [0.6, 12, 0.6], [0.48, -18, 0.6], [0.66, -17, 0.45], [0.9, 7, 0.5]]),
    ]),
    art([
      ...licks(SWING, [[0.18, 0, 0.4, -20], [0.36, 2, 0.6, -30], [0.54, 3, 0.65, -30], [0.74, 2, 0.5, -30]]),
      ...strew(SWING, EMBER, [[0.1, 2, 0.6], [0.27, 5, 0.7], [0.45, -6, 0.8], [0.63, -5, 0.7], [0.84, 0, 0.7], [0.5, -16, 0.5], [0.3, -12, 0.5]]),
    ]),
  ],
  cross: [
    art([...licks(DIAGONAL, [[0.2, 0, 0.55, -40], [0.36, 0, 0.75, -40], [0.52, 0, 0.8, -40], [0.68, 0, 0.7, -40], [0.84, 0, 0.45, -40]]), ...heat(DIAGONAL, 21)]),
    art([
      ...crossed(licks(DIAGONAL, [[0.1, 0, 0.45, -35], [0.22, 0, 0.65, -35], [0.34, 0, 0.7, -35], [0.66, 0, 0.7, -35], [0.78, 0, 0.6, -35], [0.9, 0, 0.4, -35]])),
      ...crossed(strew(DIAGONAL, LICK, [[0.24, -9, 0.5, 200], [0.76, -9, 0.5, 200]])),
      ...crossed(heat(DIAGONAL, 20)),
      ...scatter(LICK, [[32, 24, 1.1, 0], [23, 32, 0.8, -90], [41, 32, 0.8, 90], [32, 40, 0.8, 180]]),
      paint('gold', 'M32 21Q35 28 42 31Q35 35 32 43Q29 35 22 31Q29 28 32 21Z'),
      paint('goldLight', 'M32 26Q34 30 38 31Q34 33 32 38Q30 33 26 31Q30 30 32 26Z'),
    ]),
    art([
      ...scatter(LICK, [[8, 12, 0.5, -30], [56, 12, 0.5, 30], [10, 54, 0.6, -20], [54, 54, 0.6, 20], [24, 30, 0.6, -10], [40, 32, 0.6, 14], [32, 52, 0.5, 0]]),
      ...scatter(EMBER, [[32, 12, 0.9], [20, 18, 0.6], [45, 20, 0.7], [14, 36, 0.8], [51, 38, 0.7], [32, 38, 0.6], [24, 45, 0.6], [42, 46, 0.7]]),
    ]),
  ],
  contact: art([
    ...scatter(LICK, [[32, 20, 1.2, 0], [44, 26, 1.1, 55], [43, 41, 1.1, 115], [32, 45, 1, 180], [20, 41, 1.1, 240], [20, 25, 1.1, 305]]),
    rim('flameDark', 'M32 16L43 23L45 37L36 48L23 45L17 33L21 21Z', 1.6),
    paint('flame', 'M32 16L43 23L45 37L36 48L23 45L17 33L21 21Z'),
    paint('gold', 'M31 20Q39 22 41 31Q40 42 31 43Q21 40 21 31Q23 22 31 20Z'),
    paint('goldLight', 'M29 23Q35 24 36 31Q34 37 29 37Q24 35 24 30Q25 25 29 23Z'),
    trace('flameDark', 1.2, 'M38 38Q34 42 28 41M40 30L38 26'),
  ]),
  shards: [
    art(scatter(LICK, [[32, 46, 2.6]])),
    art(scatter(EMBER, [[28, 36, 5.4, 15], [50, 14, 2, 15]])),
    // Un tizzone: fuori e' gia' spento, dentro no
    art([
      rim('void', 'M12 30L24 12L44 12L54 30L46 50L24 54Z', 5),
      paint('woodDark', 'M12 30L24 12L44 12L54 30L46 50L24 54Z'),
      paint('woodMid', 'M12 30L24 12L44 12L36 20L24 26Z'),
      trace('blood', 5, 'M24 26L34 32L30 44M34 32L46 28M36 20L34 32'),
      trace('gold', 2.4, 'M24 26L34 32L30 44M34 32L46 28M36 20L34 32'),
    ]),
  ],
  detail: [
    art([
      ...scatter(LICK, [[13, 58, 0.8, -6], [26, 58, 1.2, 4], [39, 58, 1, -4], [51, 58, 1.2, 6]]),
      ...scatter(EMBER, [[20, 34, 0.7], [44, 32, 0.8], [33, 26, 0.6], [55, 38, 0.6]]),
    ]),
  ],
};
