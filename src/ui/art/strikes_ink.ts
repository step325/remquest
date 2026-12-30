/** Inchiostro: una pennellata sola, con le setole che si aprono in coda. */

import { type Shape, art } from './art';
import { DIAGONAL, SWING, type Arc, type Place, type Seed, type StrikeArt, crossed, move, paint, rim, sickle, strew, trace } from './strikes_kit';

/* Macchie storte apposta: tonde sembravano bolle di sapone */
const BLOB = 'M-1 -5Q2 -6 4 -3Q6 -2 4.6 1Q5.6 4 2 4.6Q-1 6.4 -3 4Q-6.4 3 -5 -0.6Q-5.6 -4 -1 -5Z';
const DROP = 'M0 -11Q1 -4 4 0Q6 6 0 7Q-6 6 -4 0Q-1 -4 0 -11Z';
const wet = (d: string, shine: string) => ({ d, shine });
const SPLASH = wet(BLOB, 'M-3.4 0Q-3 -3.4 0.6 -3.8Q-1.8 -2.2 -3.4 0Z');
const DRIP = wet(DROP, 'M-2.6 1Q-1.6 -1 -0.6 -4Q-0.6 1 -1.4 4.4Q-3 3.6 -2.6 1Z');

/** Tutto il nero insieme, con un filo di carta attorno alla macchia intera */
interface Puddle { body: string; mid: string; shine: string }
const pool = (...parts: readonly Puddle[]): Shape[] => {
  const all = (key: keyof Puddle) => parts.map((p) => p[key]).join('');
  return [
    rim('steelLight', all('body'), 2),
    paint('night', all('body')),
    ...(all('mid') ? [paint('skyDark', all('mid'))] : []),
    paint('sky', all('shine')),
  ];
};

const drops = (piece: ReturnType<typeof wet>, places: readonly Place[]): Puddle => ({
  body: places.map((p) => move(piece.d, p)).join(''),
  mid: '',
  shine: places.map((p) => move(piece.shine, p)).join(''),
});
/** Gocce lungo la pennellata: la coda guarda da dove vengono */
const flung = (arc: Arc, piece: ReturnType<typeof wet>, seeds: readonly Seed[]): Puddle => ({
  body: strew(arc, [paint('night', piece.d)], seeds)[0].d,
  mid: '',
  shine: strew(arc, [paint('sky', piece.shine)], seeds)[0].d,
});

/** Il corpo: nero, le setole che si leggono in blu, il lucido del bagnato */
const stroke = (arc: Arc, thick: number, from = 0, to = 1): Puddle => ({
  body: sickle(arc, thick, from, to),
  mid: [[0.2, 0.08, 0.12, 0.14], [0.1, 0.2, 0.04, 0.3], [0.07, 0.12, 0.2, 0.42]]
    .map(([w, late, early, out]) => sickle(arc, thick * w, from + late, to - early, -thick * out)).join(''),
  shine: sickle(arc, thick * 0.1, from + 0.14, to - 0.34, -thick * 0.06),
});
/** Le setole asciutte: fili sempre piu' corti che escono dal corpo */
const bristles = (arc: Arc, from: number): Puddle => ({
  body: [[3, 0, 4], [-7, 0.04, 5], [-11, 0.12, 4], [7, 0.16, 3], [-15, 0.22, 3]]
    .map(([out, late, w]) => sickle(arc, w, from + late, 0.98 - late / 4, out)).join(''),
  mid: sickle(arc, 1, from + 0.1, 0.9, -8.6),
  shine: '',
});

const SPLAT = 'M30 9Q34 14 38 15Q44 13 50 6Q49 15 47 20Q53 24 61 24Q54 29 48 32Q50 39 58 46Q49 45 43 44Q41 51 43 61Q36 54 32 49Q26 53 17 58Q20 49 19 43Q12 43 3 45Q9 39 15 34Q13 28 5 20Q15 21 21 21Q25 16 30 9Z';

export const INK: StrikeArt = {
  slash: [
    art(pool(stroke(SWING, 20, 0, 0.6), flung(SWING, DRIP, [[0.62, -2, 0.7, 100]]), flung(SWING, SPLASH, [[0.22, 6, 0.4], [0.5, 7, 0.26], [0.7, 0, 0.3]]))),
    art(pool(
      bristles(SWING, 0.4),
      stroke(SWING, 25, 0, 0.94),
      flung(SWING, SPLASH, [[0.3, 6, 0.5], [0.42, 9, 0.26], [0.62, 7, 0.66], [0.7, 11, 0.3], [0.36, -19, 0.34], [0.12, 6, 0.24], [0.5, -22, 0.24]]),
      flung(SWING, DRIP, [[0.82, 6, 0.5, 20], [0.5, 7, 0.42, 30], [0.2, 5, 0.4, 40]])
    )),
    art(pool(
      bristles(SWING, 0.3),
      stroke(SWING, 9, 0.08, 0.4),
      flung(SWING, SPLASH, [[0.46, 1, 0.5], [0.54, -5, 0.3], [0.62, 6, 0.6], [0.3, -12, 0.3], [0.2, 7, 0.3], [0.76, -4, 0.4]])
    )),
  ],
  cross: [
    art(pool(bristles(DIAGONAL, 0.5), stroke(DIAGONAL, 22), flung(DIAGONAL, SPLASH, [[0.3, 8, 0.4], [0.7, 9, 0.5], [0.5, -15, 0.3]]), flung(DIAGONAL, DRIP, [[0.42, 8, 0.5, 60]]))),
    art([
      ...crossed(pool(bristles(DIAGONAL, 0.55), stroke(DIAGONAL, 21))),
      ...pool(drops(SPLASH, [[32, 31, 1.9], [32, 12, 0.7], [27, 5, 0.3], [9, 30, 0.6], [56, 33, 0.7], [59, 25, 0.3], [32, 52, 0.6], [37, 59, 0.3]]), drops(DRIP, [[22, 20, 0.5, 130], [43, 19, 0.6, 220]])),
    ]),
    art([
      ...crossed(pool(stroke(DIAGONAL, 7, 0, 0.3), stroke(DIAGONAL, 7, 0.72, 1))),
      ...pool(drops(SPLASH, [[32, 14, 0.7], [27, 24, 0.4], [40, 28, 0.5], [14, 34, 0.5], [52, 36, 0.6], [38, 53, 0.4]]), drops(DRIP, [[30, 44, 0.8], [20, 47, 0.5], [45, 46, 0.6]])),
    ]),
  ],
  contact: art([
    ...pool({ body: SPLAT, mid: 'M24 25Q33 18 43 26Q35 24 27 29Q22 35 25 43Q17 34 24 25ZM42 34Q42 40 36 44Q39 39 42 34Z', shine: 'M25 27Q29 22 36 22Q29 25 26 32Z' }),
    ...pool(drops(SPLASH, [[12, 9, 0.7], [57, 56, 0.6], [59, 13, 0.4], [7, 55, 0.4]])),
  ]),
  shards: [
    art(pool(drops(DRIP, [[32, 36, 3.2]]))),
    art(pool(drops(SPLASH, [[27, 37, 4], [50, 14, 1.6]]))),
    art(pool(drops(DRIP, [[24, 38, 2.4, 40], [48, 20, 1.5, 40]]))),
  ],
  // Cola: quattro rivoli di lunghezza diversa, il piu' lungo ancora bagnato
  detail: [
    art([
      ...pool({
        body: 'M50 16Q52 32 51.7 44Q54.4 50 50 52Q45.6 50 48.3 44Q48 32 50 16ZM41 24Q43 40 42.7 53Q45.4 59 41 61Q36.6 59 39.3 53Q39 40 41 24ZM30 38Q32 46 31.7 50Q34.4 56 30 58Q25.6 56 28.3 50Q28 46 30 38ZM18 42Q20 50 19.7 54Q22.4 60 18 62Q13.6 60 16.3 54Q16 50 18 42Z',
        mid: 'M50.6 26L51.4 26L50.8 46L50 46ZM41.6 38L42.4 38L41.8 55L41 55Z',
        shine: 'M48.6 47Q48 50 49.6 50.6Q49 48.6 49.4 46ZM39.6 56Q39 59 40.6 59.6Q40 57.6 40.4 55Z',
      }),
      trace('sky', 0.7, 'M49.2 27L49.4 40M40.2 39L40.4 49'),
    ]),
  ],
};
