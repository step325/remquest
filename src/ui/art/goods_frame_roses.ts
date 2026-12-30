/** Le rose: diciannove spine, un'ape, e una bianca che non ha seguito le istruzioni. */

import type { Art, ColorName, Shape } from './art';
import { type Spot, arc, each, frame, path, placed, spoke } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

/** Un ramo che non sta mai fermo, ma nemmeno ondeggia a tempo */
const STEM = path(arc(0, 360, (t) => 26 + 1.3 * Math.sin(t * Math.PI * 10) + 0.7 * Math.sin(t * Math.PI * 22), 36));

const THORNS: readonly Spot[] = [16, 60, 76, 90, 168, 184, 256, 270, 288, 336]
  .map((a, i) => spoke(a, i % 3 ? 27 : 25, 1, i % 3 ? 16 : 200));

const LEAF = 'M0 0Q-4.4 -3 -2.6 -7L0 -9.6L2.6 -7Q4.4 -3 0 0Z';
const LEAVES: readonly Spot[] = [
  spoke(24, 23, 0.85, -40), spoke(70, 24.6, 0.8, 30), spoke(108, 24.6, 0.9, -20),
  spoke(151, 26, 0.9, -34), spoke(207, 26, 0.9, 40), spoke(240, 25, 0.95, -50), spoke(254, 24.6, 0.8, 24),
  spoke(292, 24.6, 0.85, -26), spoke(336, 23, 0.85, 50),
];

const BLOOM = 'M-7.4 1L-6 -4.6L-1.6 -7.6L4 -6.6L7.4 -2L6.6 4L2 7.6L-4 6.6Z';

/** Una rosa vista da sopra: petali larghi fuori, una spirale stretta in mezzo */
const rose = (dark: ColorName, mid: ColorName, base: ColorName, light: ColorName): readonly Shape[] => [
  outline(BLOOM, 2.8),
  fill(BLOOM, mid),
  fill('M-7.4 1L-6 -4.6L-1.6 -7.6L4 -6.6L1 -4L-4 -2L-5 3Z', light),
  line('M-5 3Q-1.6 6.4 3 4.6M6 -2Q6.4 2 3 4.6L2.6 7M-5 3L-5.6 5M1 -4L4.6 -3.4L6.6 -2.4', dark, 1),
  fill('M-4 0Q-4 -4 0.4 -4Q4.6 -3.6 4.4 0.4Q4 4 0 4Q-3.8 3.6 -4 0Z', base),
  line('M2.8 -0.6Q1.4 -2.4 -0.6 -1.6Q-2.4 -0.4 -1.2 1.4Q0.6 2.8 2.4 1.2M0 -0.2L0.8 0.2', dark, 1.1),
];

const RED = rose('bloodDark', 'bloodMid', 'blood', 'bloodLight');
const WHITE = rose('boneDark', 'bone', 'boneLight', 'white');

const bud: readonly Shape[] = [
  outline('M-3 0Q-3.6 -4.6 0 -7.6Q3.6 -4.6 3 0Z', 2.6),
  fill('M-3 0Q-3.6 -4.6 0 -7.6Q3.6 -4.6 3 0Z', 'blood'),
  fill('M-3 0Q-3.6 -4.6 0 -7.6Q-0.4 -3 -1 0Z', 'bloodLight'),
  fill('M-3.6 1L-3 -3L-1 -0.6L0 -3.4L1 -0.6L3 -3L3.6 1Z', 'leafMid'),
];

export const ROSES_ART: Art = frame([
  { d: STEM, stroke: 'void', width: 5.2 },
  outline(each('M-1.2 0L0 -3.6L1.2 0Z', THORNS), 2.4),
  line(STEM, 'leafDark', 2.8),
  fill(each('M-1.2 0L0 -3.6L1.2 0Z', THORNS), 'woodLight'),
  line(STEM, 'leafMid', 1.1),
  outline(each('M0 0L-3.2 -4.6L0 -9.6L3.2 -4.6Z', LEAVES), 3),
  fill(each(LEAF, LEAVES), 'leafDark'),
  fill(each('M0 0Q-4.4 -3 -2.6 -7L0 -9.6Z', LEAVES), 'leaf'),
  line(each('M0 -0.6V-7.4M0 -3L2.2 -5', LEAVES), 'leafMid', 0.9),
  ...placed(bud, spoke(46, 26, 0.95, 10), spoke(302, 25, 0.95, -14), spoke(94, 24.6, 0.95, 30)),
  // Le grandi negli angoli in basso, dove lo stemma lascia posto
  ...placed(
    RED, { x: 9.6, y: 53.6 }, { x: 54.8, y: 9.6, turn: 14 }, { x: 8.6, y: 10, scale: 0.86, turn: 60 },
    { x: 23, y: 57.8, scale: 0.64, turn: 40 }, { x: 6.2, y: 39.8, scale: 0.64, turn: -30 }, { x: 42, y: 58, scale: 0.64 },
  ),
  ...placed(WHITE, { x: 55, y: 53.6, scale: 1.02, turn: -10 }),
  // Rugiada
  line('M6 50.6V50.7M53 6.4V6.5M58 57V57.1', 'white', 1.5),
  // L'ape, in cima, ancora indecisa
  outline(`M28 5Q28 2 32 2Q36.4 2 37 5Q36.4 8 32 8Q28 8 28 5Z${disc(31, 1.8, 1.6)}${disc(34, 1.6, 1.8)}`, 2.4),
  fill(`${disc(31, 1.8, 1.6)}${disc(34, 1.6, 1.8)}`, 'skyLight'),
  fill('M28 5Q28 2.6 32 2.6Q36.4 2.6 37 5Q36.4 8 32 8Q28 8 28 5Z', 'gold'),
  line('M31.4 3.2V7.4M34 3.4V7.4', 'void', 1.3),
  line('M29.3 4.8V4.9', 'void', 1.2),
  line('M39.6 5L41 5.6M42.6 4.6L43.6 3.8', 'goldLight', 0.9),
  // Petali caduti
  fill('M31 60Q33 57.4 35.6 59.4Q34 62 31 60ZM60 33Q63 34 61.4 37Q58.8 36 60 33ZM38 55.6Q39.6 54.6 40.6 56.4Q39 57.6 38 55.6Z', 'bloodLight'),
]);
