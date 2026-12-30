/** L'ossario: femori, costole e tre crani che non hanno piu' voglia di parlare. */

import type { Art, Shape } from './art';
import { type Spot, around, each, frame, inked, placed, round, spoke } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

const FEMUR =
  'M-1.8 -11Q-5 -12 -4.6 -15Q-3.4 -17.6 0 -15.6Q3.4 -17.6 4.6 -15Q5 -12 1.8 -11L1.6 11Q5 12 4.6 15Q3.4 17.6 0 15.6Q-3.4 17.6 -4.6 15Q-5 12 -1.6 11Z';

const femur: readonly Shape[] = [
  ...inked(FEMUR, 'bone', 1.6),
  fill('M-1.8 -11Q-5 -12 -4.6 -15Q-3.4 -17.6 -1 -16L-0.8 11L-1.4 15.8Q-3.6 17.4 -4.6 15Q-5 12 -1.6 11Z', 'boneLight'),
  fill('M1.8 -11L0.8 -10L0.8 11L2.6 16.4Q4.2 16.6 4.6 15Q5 12 1.6 11Z', 'boneDark'),
  line('M-0.4 -4L0.6 -1.4L-0.2 1M0.2 6V9M-2.6 -14.4H-1.4M1.4 14H2.8', 'woodMid', 0.8),
];

const CRANIUM = 'M-6.4 -1.4Q-6.6 -7.6 0 -7.8Q6.6 -7.6 6.4 -1.4L5 2H3.8V5.4H-3.8V2H-5Z';

const skull: readonly Shape[] = [
  ...inked(CRANIUM, 'bone', 1.6),
  fill('M-6.4 -1.4Q-6.6 -7.6 0 -7.8Q-3.6 -5.6 -3.8 -1L-2.6 5.4H-3.8V2H-5Z', 'boneLight'),
  fill('M3.8 -6.6Q6.6 -5 6.4 -1.4L5 2H3.8V5.4H2.4Q4.8 -1 3.8 -6.6Z', 'boneDark'),
  fill(`${disc(-2.7, -1.2, 1.9)}${disc(2.7, -1.2, 1.9)}M0 0.4L1.2 2.4H-1.2Z`, 'void'),
  line('M-1.7 3.4V5.4M0 3.6V5.4M1.7 3.4V5.4', 'void', 0.8),
  line('M1.4 -7.4L0.6 -5.4L2 -4.2', 'woodMid', 0.8),
];

/** Le vertebre: una fila che chiude il giro in basso */
const SPINE: readonly Spot[] = [152, 162, 171, 180, 189, 198, 208].map((a) => spoke(a, 27, 1.1));
const VERTEBRA = 'M-2 -1.8H2L3 0L2 2H-2L-3 0ZM-1 -1.8L0 -5L1 -1.8Z';

/** Le costole in alto, aperte come le dita di un ventaglio */
const RIBS = [-60, -48, -36, -24, 24, 36, 48, 60].map((a) => {
  const [x0, y0] = around(a, 22.6);
  const [x1, y1] = around(a + (a < 0 ? -9 : 9), 31);
  const [mx, my] = around(a + (a < 0 ? 4 : -4), 28.6);
  return `M${round(x0)} ${round(y0)}Q${round(mx)} ${round(my)} ${round(x1)} ${round(y1)}`;
}).join('');

const CANDLE: readonly Shape[] = [
  outline('M-1.8 0V-4H1.8V0ZM0 -9L1.6 -6L0 -4.2L-1.6 -6Z', 2.2),
  fill('M-1.8 0V-4H1.8V0Z', 'boneLight'),
  fill('M0.6 0V-4H1.8V0Z', 'boneDark'),
  line('M-1 -3.6V-1.4M1.4 -3.6V0.6', 'white', 0.9),
  fill('M0 -9L1.6 -6L0 -4.2L-1.6 -6Z', 'flame'),
  fill('M0 -7L0.8 -5.6L0 -4.4L-0.8 -5.6Z', 'goldLight'),
];

export const BONES_ART: Art = frame([
  { d: RIBS, stroke: 'void', width: 5 },
  line(RIBS, 'boneDark', 2.6),
  line(RIBS, 'bone', 1.5),
  ...inked(each(VERTEBRA, SPINE), 'bone', 1.4),
  line(each('M-1.6 -1H1', SPINE), 'boneLight', 1),
  line(each('M-1.6 1.2H1.8', SPINE), 'boneDark', 0.9),
  ...placed(femur, { x: 5.6, y: 31, turn: 3 }, { x: 58.4, y: 31, turn: -3 }),
  // Legature di cuoio: tengono insieme quello che i legamenti non tengono piu'
  line('M2.4 24.4L7.6 26M2.2 27L7.4 28.4M56.6 35L62 33.6M56.8 37.6L62 36', 'void', 2.8),
  line('M2.4 24.4L7.6 26M2.2 27L7.4 28.4M56.6 35L62 33.6M56.8 37.6L62 36', 'bloodMid', 1.4),
  // Il mazzo d'ossa sotto ai crani d'angolo
  ...placed(femur, { x: 12.6, y: 55.6, turn: 62, scale: 0.6 }, { x: 51.4, y: 55.6, turn: -62, scale: 0.6 }),
  ...placed(CANDLE, { x: 8.4, y: 46.6, scale: 1 }),
  // Quello in cima tiene gli occhi aperti e un dente d'oro
  ...placed(skull, { x: 8.6, y: 54, turn: -8 }, { x: 55.4, y: 54, turn: 8 }, { x: 32, y: 9 }),
  // Il cranio di destra ha un inquilino
  line('M58 53Q61.4 50.6 60.4 47.4', 'void', 3.4),
  line('M58 53Q61.4 50.6 60.4 47.4', 'bloodLight', 1.8),
  line('M59.8 47.2V47.3M61 47.2V47.3', 'void', 0.7),
  line('M29.3 7.8V7.9M34.7 7.8V7.9', 'flame', 1.6),
  line('M31.2 13.4V13.5', 'gold', 1.3),
  // Muschio e una margherita, perche' la vita insiste
  fill('M1 38Q3.4 36 6 38.4Q7.6 41 5 43Q1.4 43 1 38Z', 'leafMid'),
  line('M2.6 39.4V39.5M4.6 41V41.1', 'leafLight', 1.2),
  line('M59 17.6V17.7M61.4 19.4V19.5M60.4 22V22.1M57.6 22V22.1M56.8 19.4V19.5', 'white', 2),
  line('M59.2 20V20.1', 'gold', 1.9),
]);
