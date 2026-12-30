import type { Shape } from './art';
import { type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';
import { type Curve, along, blush, dots, ribbon, short } from './companions_bits';

interface Arm {
  readonly c: Curve;
  readonly wide: number;
  /** Da che lato si vedono le ventose */
  readonly cups: 1 | -1;
}

const arms = (list: readonly Arm[]): Shape[] => [
  outline(...list.map((a) => ribbon(a.c, a.wide))),
  fill('mana', list.map((a) => ribbon(a.c, a.wide)).join('')),
  fill('manaMid', list.map((a) => ribbon(a.c, a.wide, a.cups * 0.1, a.cups)).join('')),
    line('manaLight', 1.9, dots(list.flatMap((a) => [0.32, 0.5, 0.66, 0.82].map((t): [number, number] => {
      const [x, y, nx, ny] = along(a.c, t);
      const off = a.wide * (1 - t * 0.62) * 0.26 * a.cups;
      return [short(x + nx * off), short(y + ny * off)];
    })))),
    line('manaLight', 0.9, list.map((a) => {
      const [p, q] = [along(a.c, 0.12), along(a.c, 0.34)];
      const side = -a.cups * a.wide * 0.3;
      return `M${short(p[0] + p[2] * side)} ${short(p[1] + p[3] * side)}L${short(q[0] + q[2] * side)} ${short(q[1] + q[3] * side)}`;
    }).join('')),
];

const DOME = 'M-16 6Q-15 2 -17.4 -4Q-20 -14 -12 -21Q-5 -26 4 -25Q16 -23.6 19.4 -13Q21 -6 18 0Q16.4 3 17 7Q14 12 0 12Q-14 12 -16 6Z';

/** Il cappuccio e la faccia attorno all'origine; gli occhi stanno in basso */
const HEAD: readonly Shape[] = [
  outline(DOME),
  fill('mana', DOME),
  fill('manaMid', 'M19.4 -13Q21 -6 18 0Q16.4 3 17 7Q14 12 0 12Q-14 12 -16 6L-15.8 4Q-6 9 6 7.6Q17 5 13 -8Q12 -18 5 -24.8Q16 -23.6 19.4 -13Z'),
  fill('manaDark', 'M17 7Q14 12 0 12Q-14 12 -16 6Q-8 10.4 2 10Q12 9.6 17 7Z'),
  fill('manaLight', 'M-16.6 -7Q-18 -14 -11.4 -19.6Q-6 -24 1 -23.6Q-8 -19.6 -11 -13Q-13 -9 -16.6 -7Z'),
  line('white', 1.8, 'M-14 -12.4Q-12.4 -17 -8.4 -19.4M-5.6 -21L-5.2 -21.2'),
  fill('manaMid', oval(-3, -14.6, 3, 2.3)),
  line('manaMid', 3.4, dots([[4, -18.8], [3.4, -11.6], [-9, -9.6]])),
  line('manaDark', 2.8, 'M14.4 -14L14.8 -12.6M16.4 -7.6L16.4 -7.4'),
  blush('bloodLight', [[-9.6, 5, 3.1, 1.9], [15.2, 4.6, 1.9, 1.8]]),
];
const EYES: readonly Shape[] = [
  ...openEye(-3.6, -0.6, 4.7, 5.8).slice(0, 2),
  ...openEye(10.6, -0.8, 4, 5.6).slice(0, 2),
  line('steel', 2, dots([[-2.2, 2.4], [11.8, 2.2]])),
  // Sopracciglia da chi e' alla terza stesura
  line('manaDark', 1.6, 'M-8.6 -8Q-5 -10 -1 -8.4M8 -8.6Q11 -10.4 14.4 -8.4'),
  line('void', 1.6, 'M1.4 6.6Q4 9 6.8 6.4'),
];

const MUG_BODY = 'M-6 -6L6 -6L5.2 6L-5.2 6Z';
/** La tazza: smalto scheggiato, una stella e il giro di caffe' */
const MUG: readonly Shape[] = [
  line('void', 6, 'M-6 -3Q-11 -3.4 -10.4 0.6Q-10 3.6 -5.6 3'),
  line('bone', 2.2, 'M-6 -3Q-11 -3.4 -10.4 0.6Q-10 3.6 -5.6 3'),
  outline(MUG_BODY),
  fill('boneLight', MUG_BODY),
  fill('bone', 'M1.6 -6L6 -6L5.2 6L0.6 6Z'),
  fill('boneDark', 'M4.2 -6L6 -6L5.2 6L3.6 6Z'),
  fill('woodDark', oval(0, -6, 6, 1.9)),
  line('woodMid', 1.6, 'M-3.6 -5.6L2 -5.6'),
  fill('blood', 'M-1 -2.4L0 -0.4L2.2 -0.2L0.6 1.2L1 3.4L-1 2.3L-3 3.4L-2.6 1.2L-4.2 -0.2L-2 -0.4Z'),
  line('wood', 1, 'M3.4 -4L3.2 -0.6'),
];
const STEAM: readonly Shape[] = [
  line('steelLight', 1.6, 'M-2.4 -10.4Q-4.8 -12.6 -2.6 -14.8Q-0.6 -17 -2.6 -19.4M2.4 -10.4Q0.6 -12.4 2.4 -14.2Q3.8 -15.8 2.6 -17.4'),
];

/** La penna d'oca: punta all'origine, piuma verso l'alto */
const VANE = 'M-0.6 -7L-4.4 -11L-3.6 -13L-5.6 -17L-4 -19L-4.6 -23Q-1 -27 2.4 -29Q5 -22 4.4 -17L2.4 -15.6L3.6 -13L1 -7Z';
const QUILL: readonly Shape[] = [
  outline('M0 1L-1.4 -4L-0.8 -8L1 -8L1.2 -4Z', VANE),
  fill('ink', VANE),
  fill('steel', 'M0.4 -7L1.6 -20L2.4 -29Q5 -22 4.4 -17L2.4 -15.6L3.6 -13L1 -7Z'),
  line('steelMid', 0.9, 'M0.2 -6L0.9 -17L1.6 -25M-3 -12.6L0.4 -10M-3.8 -18.4L0.7 -15L3.4 -18M-2.8 -22.6L1 -19.6'),
  fill('gold', 'M0 1.2L-1.5 -4L-0.8 -8L1 -8L1.3 -4Z'),
  fill('goldDark', 'M0 1.2L0.1 -8L1 -8L1.3 -4Z'),
];
/** La punta che si chiude attorno all'oggetto, davanti a tutto */
const grip = (d: string): Shape[] => [...limb(d, 3.6, 'mana'), line('manaLight', 1, d)];

const LEGS: readonly Arm[] = [
  { c: [25, 41, 15, 49, 12, 60, 4, 53], wide: 10, cups: 1 },
  { c: [31, 41, 27, 54, 24, 60, 15, 56], wide: 9, cups: 1 },
  { c: [43, 41, 47, 53, 50, 60, 59, 54], wide: 10, cups: -1 },
  { c: [36, 41, 35, 56, 40, 60, 47, 56.4], wide: 9, cups: -1 },
];

const idle = pose([
  ...arms(LEGS),
  ...arms([
    { c: [24, 41, 12, 52, 2, 48, 9, 38], wide: 9, cups: 1 },
    { c: [44, 40, 56, 48, 64, 42, 56, 33], wide: 9, cups: -1 },
  ]),
  ...place([...HEAD, ...EYES], { x: 33.4, y: 33, sx: 0.98 }),
  ...place(QUILL, { x: 55.4, y: 37, turn: 6, sx: 0.96 }),
  ...place(STEAM, { x: 10, y: 34, sx: 0.95 }),
  ...place(MUG, { x: 11, y: 34.4, sx: 0.9 }),
  ...grip('M8 41Q14 42.4 16 37.4M59 36.6Q57.4 31.6 53 33.4'),
  line('night', 1.8, dots([[52, 43.4], [55, 45], [50, 45.4]])),
]);

const asleep = pose([
  ...arms([
    { c: [16, 44, -4, 54, 6, 62, 18, 57], wide: 10, cups: 1 },
    { c: [42, 46, 48, 63, 63, 62, 60, 48], wide: 9, cups: -1 },
    { c: [26, 48, 22, 58, 28, 59, 36, 57], wide: 9, cups: -1 },
  ]),
  ...place([...HEAD], { x: 28, y: 43.4, sx: 1.12, sy: 0.84, turn: -4 }),
  shutEye(22.4, 42.4, 5, 5.4, 2.3),
  shutEye(37.8, 41.4, 4.4, 5.4, 2.3),
  fill('void', oval(30.6, 47, 1.9, 1.5)),
  ...place(QUILL, { x: 39, y: 57.4, turn: -84, sx: 0.8 }),
  ...place(MUG, { x: 53, y: 48.4, sx: 0.92 }),
  ...grip('M59.6 53.4Q56 56.4 49.6 53'),
]);

const happy = pose([
  ...arms([
    { c: [25, 42, 18, 50, 12, 46, 5, 53], wide: 9.4, cups: 1 },
    { c: [30, 44, 26, 54, 20, 50, 17, 58], wide: 9, cups: 1 },
    { c: [42, 42, 48, 50, 54, 46, 60, 52], wide: 9.4, cups: -1 },
    { c: [37, 44, 39, 54, 45, 50, 49, 57], wide: 9, cups: -1 },
    { c: [22, 36, 8, 42, 2, 34, 9, 25], wide: 9, cups: 1 },
    { c: [46, 36, 58, 42, 64, 36, 57, 26], wide: 9, cups: -1 },
  ]),
  ...place(
    [
      ...HEAD,
      shutEye(-3.6, 0, 4.6, -9, 2.6),
      shutEye(10.6, -0.2, 3.9, -9, 2.6),
      fill('void', 'M-1.4 3.4Q4 5 9.4 3.2Q9 10 4 10Q-1 10 -1.4 3.4Z'),
      fill('blood', oval(4.2, 8, 2.8, 1.5)),
    ],
    { x: 33, y: 29.6, turn: 4, sx: 0.94 },
  ),
  ...place(QUILL, { x: 55, y: 32, turn: 8, sx: 0.94 }),
  ...place(MUG, { x: 10, y: 21, turn: -14, sx: 0.88 }),
  // Il caffe' prende il volo con lui, e nessuno dei due si versa addosso
  ...place([outline('M-4 -7L-5 -12L-1 -10L2 -14L4 -7Z' + oval(7, -13, 1, 1.4)), fill('woodMid', 'M-4 -6L-5 -12L-1 -10L2 -14L4 -6Z' + oval(7, -13, 1.3, 1.7)), line('woodLight', 1, 'M-3.4 -9.6L-3 -7.6M1.4 -11.4L1.4 -8.6')], { x: 10, y: 21, turn: -14, sx: 0.88 }),
  ...grip('M8 28Q14 29 15.4 23.6M59.6 29.6Q58 25 54 27'),
]);

export const OCTOPUS: Poses = { idle, asleep, happy };
