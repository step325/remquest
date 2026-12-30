/** Le stelle: un pezzo di cielo piegato a cerchio, con le costellazioni sbagliate. */

import type { Art, Shape } from './art';
import { type Spot, arc, around, band, each, frame, inked, path, placed, pt, spoke } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

const RING = `${path(arc(0, 360, 27.4, 32))}`;
const HOLE = `${path(arc(0, 360, 21.6, 28))}`;

/** I raggi: lunghi e corti, alternati, tutti d'oro */
const RAYS: readonly Spot[] = [20, 70, 110, 160, 200, 250, 290, 340].map((a) => spoke(a, 26.6, 0.94));
const SHORT: readonly Spot[] = [12, 28, 62, 80, 100, 118, 152, 170, 190, 208, 242, 260, 280, 298, 332, 348].map((a) => spoke(a, 26.8, 0.62));

const SPARK = 'M0 -4L0.9 -0.9L4 0L0.9 0.9L0 4L-0.9 0.9L-4 0L-0.9 -0.9Z';
const SPARKS: readonly Spot[] = [
  { ...spoke(56, 24.1), turn: 0, scale: 0.62 }, { ...spoke(92, 24.3), turn: 0, scale: 0.8 }, { ...spoke(122, 24.1), turn: 0, scale: 0.55 },
  { ...spoke(171, 24.3), turn: 0, scale: 0.75 }, { ...spoke(263, 24.3), turn: 0, scale: 0.8 }, { ...spoke(300, 24.1), turn: 0, scale: 0.62 },
];

/** Costellazioni: il Boccale, la Scala rotta e la Gatta che dorme */
const FIGURES: readonly (readonly (readonly [deg: number, r: number])[])[] = [
  [[66, 22.6], [74, 25.6], [82, 23.0], [92, 24.2], [101, 25.6], [109, 22.8]],
  [[150, 23.0], [158, 25.6], [171, 24.2], [181, 25.6], [191, 23.2], [201, 25.2]],
  [[250, 25.4], [257, 22.8], [263, 24.2], [272, 25.6], [280, 23.0], [289, 25.2]],
];
const LINKS = FIGURES.map((f) => path(f.map(([d, r]) => around(d, r)), false)).join('');
const DOTS = FIGURES.flat().map(([d, r]) => {
  const [x, y] = around(d, r);
  return `M${pt([x, y])}L${pt([x, y + 0.1])}`;
}).join('');

const STAR = 'M0 -9.6L2.6 -3.4L9.2 -3L4.2 1.4L5.8 7.8L0 4.4L-5.8 7.8L-4.2 1.4L-9.2 -3L-2.6 -3.4Z';
const star: readonly Shape[] = [
  ...inked(STAR, 'gold', 1.6),
  fill('M0 -9.6V0L-2.6 -3.4ZM-9.2 -3L0 0L-4.2 1.4ZM0 -9.6ZM-5.8 7.8L0 0V4.4ZM2.6 -3.4L9.2 -3L0 0Z', 'goldLight'),
  fill('M0 0L9.2 -3L4.2 1.4ZM0 0L5.8 7.8L0 4.4ZM0 0L-4.2 1.4L-5.8 7.8Z', 'goldMid'),
  fill(disc(0, 0, 1.5), 'white'),
];

const MOON = 'M3.4 -7.6Q-7.6 -7.4 -7.6 0.6Q-7 8.4 1.6 8Q6.4 7.4 8 3.4Q1 5.6 -0.8 0.4Q-1.6 -4.6 3.4 -7.6Z';

const PLANET: readonly Shape[] = [
  line('M-9 3.4Q-6 7 2 3Q9.4 -1 9 -3.6', 'void', 5),
  outline(disc(0, 0, 5.6), 2.8),
  fill(disc(0, 0, 5.6), 'mana'),
  fill('M-5.4 -1.4Q-4 -5.4 0 -5.6Q3.6 -5.4 5 -2.6Q0 -0.4 -5.4 -1.4Z', 'manaLight'),
  fill('M5.6 0Q5 5.4 0 5.6Q-3 5.4 -4.6 3.2Q2 3.4 5.6 0Z', 'manaDark'),
  line('M-4.8 0.8Q0 1.6 5 -0.8', 'bloodLight', 1.3),
  line('M-9 3.4Q-6 7 2 3Q9.4 -1 9 -3.6', 'goldMid', 2.4),
  line('M-8.6 3.8Q-5.6 6 2 2.4Q8.4 -1 8.8 -3.2', 'goldLight', 0.9),
];

export const STARS_ART: Art = frame([
  outline(each('M-2.4 1L0 -5.4L2.4 1Z', [...RAYS, ...SHORT]), 2.6),
  outline(RING, 2.6),
  fill(each('M-2.4 1L0 -5.4L2.4 1Z', [...RAYS, ...SHORT]), 'goldMid'),
  fill(each('M-2.4 1L0 -5.4V1Z', [...RAYS, ...SHORT]), 'goldLight'),
  fill(RING, 'gold'),
  fill(band(40, 220, 26.4, 27.4, 12), 'goldDark'),
  // Il cielo: tre blu, dal crepuscolo in alto alla notte in basso
  fill(path(arc(0, 360, 26.6, 28)), 'manaDark'),
  fill(band(96, 264, 21.6, 26.6, 13), 'night'),
  fill(band(296, 424, 21.6, 26.6, 10), 'manaMid'),
  line(path(arc(300, 420, 25.6, 10), false), 'mana', 1),
  line(LINKS, 'skyMid', 0.8),
  line(DOTS, 'white', 1.5),
  fill(each(SPARK, SPARKS), 'goldLight'),
  // Il bordo interno, e il vuoto che lascia passare lo stemma
  fill(HOLE, 'goldDark'),
  fill(path(arc(0, 360, 20.9, 28)), 'void'),
  fill(path(arc(0, 360, 20, 20)), 'night'),
  line('M16 20V20.1M47 17V17.1M14 36V36.1M50 40V40.1M44 50V50.1M20 49V49.1M22 14V14.1', 'steel', 1),
  line(path(arc(292, 330, 21.2, 5), false), 'goldLight', 0.9),
  // La luna in basso a sinistra, che ha visto tutto e non commenta
  ...placed([
    ...inked(MOON, 'steelLight', 1.5),
    fill('M3.4 -7.6Q-7.6 -7.4 -7.6 0.6Q-7.2 5 -4.4 6.8Q-6 0 -2.6 -4Q-0.4 -6.4 3.4 -7.6Z', 'white'),
    fill('M8 3.4Q6.4 7.4 1.6 8Q-1.6 8 -3.6 7Q1.6 7 3.4 4.6Q6 4.6 8 3.4Z', 'steel'),
    line('M-4 2.4H-3.9M-1.6 5.4H-1.5M-3.6 -2V-1.9', 'steel', 1.7),
    line('M-3.4 0.4Q-2.6 1.2 -1.8 0.6', 'steelMid', 0.9),
  ], { x: 10, y: 54 }),
  ...placed(PLANET, { x: 54.4, y: 54.4 }),
  // La cometa, in ritardo di settantasei anni
  ...inked('M54 6.6L63 0.8L58 9.6Z', 'sky', 1.2),
  fill('M54 6.6L63 0.8L56 8Z', 'skyLight'),
  ...placed([outline(SPARK, 2.6), fill(SPARK, 'white')], { x: 54.4, y: 9.2, scale: 1.1 }),
  // Il sole piccolo in alto a sinistra, e la stella che da' il nome a tutto
  ...inked(disc(9.4, 9.6, 4.2), 'flame'),
  fill('M5.2 9.6A4.2 4.2 0 0 1 12.4 6.6Q8 7.6 7.4 13.2Q5.2 12 5.2 9.6Z', 'goldLight'),
  line('M9.4 3.4V2.2M3.2 9.6H2M5 5.2L4.2 4.4M13.8 5.2L14.6 4.4M5 14L4.2 14.8', 'gold', 1.3),
  ...placed(star, { x: 32, y: 10 }),
]);
