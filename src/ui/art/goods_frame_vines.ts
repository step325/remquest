/** Il rampicante: due tralci intrecciati e chi ci abita. */

import type { Art, Shape } from './art';
import { type Spot, arc, each, frame, path, placed, spoke } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

/** Un tralcio che ondeggia attorno al giro; due sfasati fanno la treccia */
const vine = (phase: number): string =>
  path(arc(0, 360, (t) => 26 + 1.9 * Math.sin(t * Math.PI * 16 + phase), 42));

const LEAF = 'M0 1Q-4 -1 -3.4 -5L-1.6 -5.4L0 -9L1.6 -5.4L3.4 -5Q4 -1 0 1Z';
/** La sagoma semplice della foglia: per il contorno basta, e pesa la meta' */
const HULL = 'M0 1L-3.4 -5L0 -9L3.4 -5Z';
const HALF = 'M0 1Q-4 -1 -3.4 -5L-1.6 -5.4L0 -9Z';

const OUT: readonly Spot[] = [
  ...[22, 62, 96, 150, 208, 262, 300, 340].map((a, i) => spoke(a, 25, 0.7 + (i % 3) * 0.1, i % 2 ? 34 : -30)),
  spoke(126, 25.6, 1.05, -18), spoke(143, 25.6, 1, 30), spoke(217, 25.6, 1.05, 18), spoke(236, 25.6, 0.95, -36),
];
const IN: readonly Spot[] = [42, 80, 112, 184, 248, 282, 318].map((a, i) => spoke(a, 24.4, 0.62, i % 2 ? 150 : 205));

const BERRY: readonly Shape[] = [
  fill(disc(1.6, 1.5, 4.9), 'void'),
  line('M0 0V0.1M3.4 1V1.1M1.4 3.4V3.5', 'blood', 4),
  line('M-0.6 -0.6V-0.5M2.9 0.4V0.5M0.9 2.8V2.9', 'bloodLight', 1.3),
];

const FLOWER = [0, 72, 144, 216, 288].map((turn): Spot => ({ x: 0, y: 0, turn }));
const PETAL = 'M0 0Q-3.4 -3 0 -5Q3.4 -3 0 0Z';
const BLOOM: readonly Shape[] = [
  fill(disc(0, 0, 6), 'void'),
  fill(each(PETAL, FLOWER), 'manaLight'),
  fill(each(PETAL, FLOWER.slice(1, 3)), 'mana'),
  fill(disc(0, 0, 1.5), 'gold'),
];

/** Rampicante: la chiocciola e' partita dal livello uno */
const VINES: readonly Shape[] = [
  { d: vine(0) + vine(Math.PI), stroke: 'void', width: 5.4 },
  line(vine(0), 'leafDark', 2.8),
  line(vine(0), 'leafMid', 1.4),
  line(vine(Math.PI), 'woodMid', 2.6),
  line(vine(Math.PI), 'woodLight', 0.9),
  outline(each(HULL, [...IN, ...OUT]), 3),
  fill(each(LEAF, IN), 'leafDark'),
  fill(each(LEAF, OUT), 'leafMid'),
  fill(each(HALF, OUT), 'leaf'),
  line(each('M0 0V-6.4M-2 -4.4L0 -3L2 -4.4', OUT), 'leafDark', 0.8),
  // Viticci
  line('M60 22Q63 18 60.6 16Q58.6 15.4 58.8 17.4M4 42Q0.6 46 3 48Q5 48.6 4.8 46.6', 'void', 2.6),
  line('M60 22Q63 18 60.6 16Q58.6 15.4 58.8 17.4M4 42Q0.6 46 3 48Q5 48.6 4.8 46.6', 'leafLight', 1),
  ...placed(BERRY, { x: 56, y: 41 }, { x: 20.6, y: 57.6 }, { x: 5, y: 17 }),
  ...placed(BLOOM, { x: 7.6, y: 55, scale: 1.15 }, { x: 55, y: 8.4, scale: 1.15, turn: 20 }, { x: 44.6, y: 57.8, scale: 0.8, turn: 50 }),
  // La chiocciola in cima
  outline('M24 6.4H37.4L39.4 2.4M27 6Q24.4 1.6 28.4 0.8Q33.6 0.6 33 5Z', 2.4),
  line('M24.4 6.4H37L38.4 4M38.6 3.4L38 1.4M39 3.6L40.4 2', 'boneLight', 1.5),
  fill('M26.8 6Q24.4 1.6 28.4 1Q33.6 0.8 33 5.4L31.6 6.2Z', 'flame'),
  line('M31 5Q31.8 2.6 29.4 2.4Q27.6 3 28.8 4.4', 'flameDark', 0.9),
  // La coccinella, in fondo a destra
  outline('M52 55Q52 51 56 51Q60 51 60 55Q60 58.6 56 58.6Q52 58.6 52 55Z', 2.2),
  fill('M52 55Q52 51 56 51Q60 51 60 55Q60 58.6 56 58.6Q52 58.6 52 55Z', 'blood'),
  fill('M52 55Q52 51 56 51Q53.6 53 54 58Q52 57 52 55Z', 'bloodLight'),
  fill('M53.4 52Q56 49.6 58.6 52Q56 53.4 53.4 52Z', 'void'),
  line('M56 53V58.4M54 55.4V55.5M58 55.4V55.5M54.8 57.2V57.3M57.4 57.2V57.3', 'void', 1.1),
];

export const VINES_ART: Art = frame(VINES);
