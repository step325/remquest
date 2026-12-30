import type { Shape } from './art';
import { type Placement, type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';
import { type Crown, blush, dots, quills, tips, twin } from './companions_bits';

/** Due giri di aculei: scuri quelli fuori, piu' chiari quelli dentro */
const coat = (c: Crown): Shape[] => {
  const mid: Crown = { ...c, rx: c.rx * 0.74, ry: c.ry * 0.74, long: c.long * 0.9, from: c.from + 3, to: c.to + 3, count: c.count - 2 };
  return [
    outline(quills(c)),
    fill('woodDark', quills(c)),
    line('wood', 1.2, tips(c)),
    fill('woodMid', quills(mid)),
    line('woodLight', 1.1, tips(mid)),
  ];
};

const LEAF = 'M0 3L-1 0L-5 0.6L-4 -3L-7.4 -5L-4 -6.6L-4.6 -10L-1.6 -9L0 -13.4L1.8 -9L4.8 -10L4 -6.6L7.4 -5L4 -3L5 0.6L1 0Z';
const leaf = (dark: 'flameDark' | 'bloodMid' | 'goldMid', base: 'flame' | 'blood' | 'gold', at: Placement): Shape[] =>
  place(
    [
      { d: LEAF, fill: base, stroke: 'void', width: 2.8 },
      fill(dark, 'M0 3L0 -13.4L1.8 -9L4.8 -10L4 -6.6L7.4 -5L4 -3L5 0.6L1 0Z'),
      line(base === 'gold' ? 'goldLight' : 'flameLight', 0.9, 'M0 2.4L0 -10M-4 -5L0 -2.4L4 -5'),
    ],
    { ...at, sx: (at.sx ?? 1) * 1.16 },
  );
/** Una carta da ripassare, rimasta infilzata chissa' quando */
const CARD: readonly Shape[] = [
  { d: 'M-6 -5L6 -5L6 5L-6 5Z', fill: 'boneLight', stroke: 'void', width: 2.4 },
  fill('sky', 'M-5 -4L5 -4L5 -2L-5 -2Z'),
  line('steelMid', 0.9, 'M-3 0L2.6 0M-3 2L0.6 2'),
];
const CUP = 'M-5.8 -1.4Q-5 -5 0 -5Q5 -5 5.8 -1.4Q3 1 0 0.8Q-3 1 -5.8 -1.4Z';
const ACORN: readonly Shape[] = [
  outline('M-4.6 -1Q-4.6 5 0 7.6Q4.6 5 4.6 -1Z', CUP),
  fill('gold', 'M-4.6 -1Q-4.6 5 0 7.6Q4.6 5 4.6 -1Z'),
  fill('goldMid', 'M1 -1L4.6 -1Q4.6 5 0 7.6Q2.4 4 1 -1Z'),
  line('goldLight', 1.2, 'M-2.8 1.4Q-2.6 3.4 -1.4 4.8'),
  fill('woodMid', CUP),
  line('woodLight', 0.9, 'M-3 -3.4L0.6 -0.4M2.8 -3.4L-0.6 -0.4'),
  line('woodDark', 1.8, 'M0 -5L0.8 -6.6'),
];

const FACE = 'M-14.6 0L-12.4 -6L-10 -4L-7 -9.4L-4.4 -6.6L-1 -10.6L2 -7.4L5.6 -9.6L9.6 -6L15 -1.4Q17.6 1 15.4 4.6Q11 9.8 3 10.4Q-8 11 -13 5.6Q-14.8 3 -14.6 0Z';
const EAR = 'M-13.4 -4.6Q-18 -13 -11 -14.4Q-5.6 -14 -6 -7.4Z';
/** Il ciuffo sulla fronte: senza, di faccia sembra una talpa */
const CREST: Crown = { cx: -3, cy: 0, rx: 13, ry: 12, from: 176, to: 326, count: 9, long: 6.4 };
const FRINGE: Crown = { ...CREST, rx: 9.6, ry: 9.4, from: 196, to: 330, count: 6, long: 4.6 };
/** Muso a punta verso destra, attorno all'origine */
const HEAD: readonly Shape[] = [
  outline(FACE, quills(CREST)),
  fill('woodDark', quills(CREST)),
  line('wood', 1.2, tips(CREST)),
  fill('woodMid', quills(FRINGE)),
  line('woodLight', 1.1, tips(FRINGE)),
  fill('boneLight', FACE),
  fill('bone', 'M9.6 -6L15 -1.4Q17.6 1 15.4 4.6Q11 9.8 3 10.4Q-8 11 -13 5.6Q-14 4 -14.4 1.4Q-9 6.4 1 6.4Q11 6 9.6 -6Z'),
  fill('boneDark', 'M15.4 4.6Q11 9.8 3 10.4Q-8 11 -13 5.6Q-5 8.8 4 8.2Q11 7.6 15.4 4.6Z'),
  outline(EAR),
  fill('wood', EAR),
  fill('bloodLight', 'M-12 -6.4Q-14 -11.6 -11 -12Q-7.8 -11.8 -8 -7.8Z'),
  fill('void', oval(15.2, 0, 2.9, 2.6)),
  fill('white', oval(14.4, -1, 0.9, 0.7)),
  blush('bloodLight', [[-7.6, 4, 3.1, 1.9], [9.4, 4, 1.9, 1.5]]),
];
const SMILE = line('void', 1.4, 'M14 3.6Q10 8 3.4 5.4');

const PAW = 'M-7 0Q-7.4 -5.4 -1 -5.6Q6 -5.6 7 0Z';
const PAWS: readonly Shape[] = [
  outline(PAW),
  fill('woodLight', PAW),
  fill('wood', 'M-7 0L-6.8 -1.6Q0 -0.4 6.4 -2.4L7 0Z'),
  line('woodDark', 1, 'M1 -2.6L1.2 -0.6M3.8 -2.6L4.2 -0.6'),
];

const TUMMY = 'M27 36Q20 45 22 55L26 58L46 58L50 53Q51 44 45 36Z';
const BELLY: readonly Shape[] = [
  outline(TUMMY),
  fill('bone', TUMMY),
  fill('boneDark', 'M45 36Q51 44 50 53L46 58L26 58L23 56Q42 57 42 36Z'),
  fill('boneLight', 'M28 40Q23 46 24 53Q29 55 35 54Q37 46 34 40Z'),
  line('boneDark', 1, 'M28 48L29.4 50L31 48.4'),
];

/** Foglie e carta sporgono a sinistra: tutto il riccio si sposta per farci stare */
const RIGHT: Placement = { x: 3.6, y: 1.2, sx: 0.98 };
const BACK: Crown = { cx: 28, cy: 35, rx: 18.4, ry: 20, from: 122, to: 290, count: 8, long: 7.4 };

const idle = pose(place([
  ...coat(BACK),
  ...leaf('flameDark', 'flame', { x: 10.4, y: 27, turn: -62, sx: 0.95 }),
  ...leaf('bloodMid', 'blood', { x: 9, y: 49, turn: -104, sx: 0.72 }),
  ...place(CARD, { x: 11.6, y: 38.6, turn: -20, sx: 0.86 }),
  ...BELLY,
  ...twin(PAWS, { x: 27, y: 58 }, { x: 45, y: 58, sx: 0.9 }),
  ...place([...HEAD, ...openEye(-3.4, -1.6, 3.9, 4.8).slice(0, 2), ...openEye(7.4, -1.8, 3, 4.5).slice(0, 2), line('steel', 1.9, dots([[-2.2, 1], [8.2, 0.8]])), SMILE], { x: 38, y: 27, sx: 1.08 }),
  ...leaf('goldMid', 'gold', { x: 19, y: 15, turn: -30, sx: 0.74 }),
  ...place(ACORN, { x: 41, y: 46.4, turn: 8, sx: 1.06 }),
  ...limb('M29 43Q29.4 49 34 49.4M50 43Q51.4 47.6 47.6 49', 4, 'woodLight'),
], RIGHT));

const BALL: Crown = { cx: 30, cy: 43, rx: 21, ry: 13.6, from: 172, to: 374, count: 13, long: 6.4 };
const HUG = 'M8 45Q8 58 20 58L46 58Q55 57 54 46Z';

const asleep = pose(place([
  outline(HUG),
  ...coat(BALL),
  fill('woodMid', HUG),
  fill('woodDark', 'M8 45Q8 58 20 58L46 58Q52 57 53.6 52Q34 57 20 53Q10 51 8 45Z'),
  line('wood', 1.2, 'M11 47L13.4 50M15 46L17.6 49.6M12.6 52L15.4 54.4M20 50L22.4 53'),
  ...place([...HEAD, shutEye(-2.6, -1, 3.8, 5, 2.2), shutEye(7.4, -1, 2.8, 4.6, 2.2), line('void', 1.4, 'M14 4.6Q11 6.4 8 5')], { x: 37, y: 47, turn: 10, sx: 0.9 }),
  ...twin(PAWS, { x: 30, y: 58.4, sx: 0.86 }, { x: 44, y: 58.4, sx: 0.8 }),
  // Le foglie fanno da coperta
  ...leaf('bloodMid', 'blood', { x: 14, y: 42, turn: -58, sx: 0.8 }),
  ...leaf('goldMid', 'gold', { x: 9, y: 50, turn: -84, sx: 0.7 }),
  ...leaf('flameDark', 'flame', { x: 22, y: 36, turn: -20, sx: 1.05 }),
], { x: 2.6 }));

const PUFF: Crown = { cx: 29, cy: 31, rx: 18, ry: 18.6, from: 118, to: 296, count: 9, long: 9.6 };

const happy = pose(place([
  ...coat(PUFF),
  ...leaf('bloodMid', 'blood', { x: 7.6, y: 40, turn: -112, sx: 0.75 }),
  ...place(CARD, { x: 9, y: 28, turn: -34, sx: 0.86 }),
  ...place(BELLY, { x: 1.4, y: -4.6 }),
  ...twin(PAWS, { x: 26.4, y: 57.6, turn: 14, sx: 0.94 }, { x: 46, y: 57, turn: -18, sx: 0.86 }),
  ...limb('M29 39Q22 42 17.4 38', 4, 'woodLight'),
  ...place(
    [
      ...HEAD,
      shutEye(-2.6, -1, 4, -7.6, 2.4),
      shutEye(7.4, -1, 3, -7.4, 2.4),
      fill('void', 'M5 3.2Q11 5.4 16 3Q14.6 9 9.4 9Q5.4 8.6 5 3.2Z'),
      fill('blood', oval(10, 7.4, 2.6, 1.2)),
    ],
    { x: 38, y: 24, turn: -9, sx: 1.04 },
  ),
  ...place(ACORN, { x: 57, y: 33, turn: 24, sx: 0.8 }),
  ...limb('M48 40Q53 41.6 55 38.6', 3.8, 'wood'),
  // Il salto ne ha staccate due
  ...leaf('goldMid', 'gold', { x: 17, y: 11, turn: -34, sx: 0.74 }),
  ...leaf('flameDark', 'flame', { x: 8.6, y: 19, turn: -70, sx: 0.8 }),
], RIGHT));

export const HEDGEHOG: Poses = { idle, asleep, happy };
