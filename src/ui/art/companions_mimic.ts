import type { Shape } from './art';
import { type Placement, type Poses, fill, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

/**
 * Celeste e non di legno, coperchio piatto e zampette: accanto al mimic del
 * bestiario e allo scrigno di fine boss non deve esserci dubbio su chi e' chi.
 */
const LID = 'M-20 0L-21 -9Q-20.6 -15 -14 -16.4L12 -18Q19 -18 20.4 -12L21 0Z';
const SIDE = 'M-20 0L-21 -9Q-20.6 -15 -14 -16.4L-10.6 -16.6Q-14.6 -14 -14.6 -8L-14.6 0Z';

/** Il coperchio, cerniera all'origine: gli occhi stanno qui */
const TOP: readonly Shape[] = [
  outline(LID),
  fill('sky', LID),
  fill('skyMid', SIDE),
  fill('skyLight', 'M-10.6 -16.6L12 -18Q15.6 -18 17.8 -16Q4 -15.8 -9 -13.6Q-12 -13 -14.4 -9.4Q-14 -14 -10.6 -16.6Z'),
  fill('skyMid', 'M17.8 -16Q20 -14.6 20.4 -12L21 0L-14.6 0L-14.6 -2.4L12 -3.4Q18 -5 17.8 -16Z'),
  line('skyDark', 0.9, 'M-19 -7.6L-15.6 -7.6M-18.4 -12L-15.8 -11.6M-9 -11.8L-1 -12.6M4 -13L9 -13.4'),
  // Vernice saltata: sotto e' un cofanetto qualunque
  fill('woodMid', 'M11 -18L15 -17.6L14 -15.4L12.4 -16.2L10.6 -15.2Z'),
  fill('woodLight', 'M11.6 -17.6L14 -17.4L13.2 -16.4Z'),
  fill('goldMid', 'M-20.4 -3.6L21 -3.6L21 0L-20 0Z'),
  fill('gold', 'M-14.6 -3.6L18 -3.6L18 -1.8L-14.6 -1.8Z'),
  fill('goldDark', 'M-20.4 -3.6L-14.6 -3.6L-14.6 0L-20 0Z'),
  line('goldLight', 1, 'M-13 -3L6 -3'),
  fill('goldDark', oval(-10, -1.6, 0.8, 0.8) + oval(18, -1.6, 0.8, 0.8)),
];
const WATCH: readonly Shape[] = [
  outline(oval(-2.6, -9, 5.4, 5.8) + oval(12, -9.2, 4.6, 5.6)),
  fill('boneLight', oval(-2.6, -9, 6, 6.4) + oval(12, -9.2, 5.2, 6.2)),
  fill('bone', 'M3.2 -7.6Q2 -2.6 -2.6 -2.6Q-7 -2.8 -8.4 -7Q-3 -3 3.2 -7.6ZM17 -8Q16 -3 12 -3Q8.4 -3.2 7 -7Q12 -3.6 17 -8Z'),
  ...openEye(-1.4, -8.6, 4.2, 5),
  ...openEye(13, -8.8, 3.6, 4.8),
];

const TUB = 'M-20 0L21 0L19.6 15Q19 17.6 16 17.6L-14 17.6Q-17.4 17.4 -18 15Z';
/** La cassetta, bordo superiore all'origine */
const BOX: readonly Shape[] = [
  outline(TUB),
  fill('sky', TUB),
  fill('skyMid', 'M-20 0L-14.6 0L-13 17.6L-14 17.6Q-17.4 17.4 -18 15ZM21 0L19.6 15Q19 17.6 16 17.6L-13 17.6L-13.4 14Q8 14.6 14 11Q17 8 17 0Z'),
  fill('skyDark', 'M19.6 15Q19 17.6 16 17.6L-14 17.6Q-17 17.4 -17.8 15.4Q4 17 19.6 15Z'),
  line('skyDark', 0.9, 'M-19 6.4L-15 6.6M-18.4 11.4L-14.4 11.6M-12 7.6L-5 7.8M8 8.2L15 7.8M-9 12.6L-3 12.8M3 13L8 12.8'),
  fill('goldMid', 'M-20 0L21 0L20.6 3.6L-19.6 3.6Z'),
  fill('gold', 'M-14.6 0L18 0L17.8 1.9L-14.4 1.9Z'),
  fill('goldDark', 'M-20 0L-14.6 0L-14.2 3.6L-19.6 3.6Z'),
  fill('goldMid', 'M-13 17.6L-13.6 11Q-7.6 12 -7.4 17.6ZM19.6 15Q19 17.6 16 17.6L11.4 17.6Q12 12 20 10.6Z'),
  line('goldLight', 1, 'M-12.6 12.8Q-9.6 13.6 -9 16M13 15.6Q13.8 13 17 12.2'),
  // Una stellina di merito, incollata storta
  { d: 'M4.6 9.6L6 12L8.6 12.2L6.8 14L7.4 16.4L5 15.2L2.6 16.6L3 14L1 12.4L3.6 12Z', fill: 'goldLight', stroke: 'goldDark', width: 1 },
];
/** La serratura gli fa da naso */
const LOCK: readonly Shape[] = [
  outline('M0.6 -0.4L9 -0.4L8.4 5.6L4.8 8.4L1.2 5.6Z'),
  fill('gold', 'M0.6 -0.4L9 -0.4L8.4 5.6L4.8 8.4L1.2 5.6Z'),
  fill('goldDark', 'M5 -0.4L9 -0.4L8.4 5.6L4.8 8.4Z', 0.6),
  fill('void', 'M4.8 1Q6.6 1 6.4 2.8L5.6 3.6L6 6L3.6 6L4 3.6L3.2 2.8Q3 1 4.8 1Z'),
];
const CHEEKS = fill('bloodLight', oval(-9.4, 6, 2.8, 1.7) + oval(15.4, 6, 2, 1.6));

const FOOT = 'M-5.4 0Q-6 -6.6 0 -6.8Q6 -6.6 6.4 0Z';
const foot = (at: Placement): Shape[] =>
  place(
    [
      outline(FOOT),
      fill('skyMid', FOOT),
      fill('sky', 'M-4.8 -1.6Q-4.6 -5.6 0 -5.8Q2.6 -5.6 3.4 -4Q-2 -4 -4.8 -1.6Z'),
      fill('boneLight', 'M-1.6 0L-0.4 -2.6L0.8 0ZM2.2 0L3.4 -2.6L4.8 0Z'),
    ],
    at,
  );

/** Dentini da latte: ne manca uno */
const UPPER = 'M-12 0L-9.6 4.4L-7.2 0ZM-6 0L-3.8 3.4L-1.6 0ZM8.6 0L10.6 3.4L12.6 0ZM13.8 0L16 4.4L18.2 0Z';
const LOWER = 'M-9.6 0L-7.6 -3.6L-5.6 0ZM11 0L13 -3.6L15 0Z';

/** Coda: una chiave appesa a un nastro, che non apre niente */
const KEY: readonly Shape[] = [
  line('void', 5.4, 'M0 0L0 9M0 6L3 6M0 9L3 9' + oval(0, -3.4, 3, 3)),
  line('gold', 1.9, 'M0 0L0 9M0 6L3 6M0 9L3 9' + oval(0, -3.4, 3, 3)),
  line('goldLight', 0.8, 'M-2.4 -5Q-1.4 -6.4 0 -6.4'),
];
const tail = (d: string, at: Placement): Shape[] => [
  line('void', 5.6, d),
  line('blood', 2.4, d),
  ...place(KEY, at),
];

const PENCIL: readonly Shape[] = [
  outline('M-9 -2L9 -2L14 0L9 2L-9 2Z'),
  fill('gold', 'M-6 -2L9 -2L9 2L-6 2Z'),
  fill('goldMid', 'M-6 0.4L9 0.4L9 2L-6 2Z'),
  fill('bloodLight', 'M-9.4 -2L-7 -2L-7 2L-9.4 2Z'),
  fill('steelLight', 'M-7 -2L-5 -2L-5 2L-7 2Z'),
  fill('woodLight', 'M9 -2L14 0L9 2Z'),
  fill('void', 'M12 -0.8L14 0L12 0.8Z'),
  line('woodMid', 0.9, 'M1 -2L1.6 -0.8L2.2 -2M4 -2L4.6 -0.8L5.2 -2M2.6 2L3.2 1L3.8 2'),
];
const mouth = (d: string): Shape[] => [outline(d), fill('bloodDark', d)];

const idle = pose([
  ...tail('M16 44Q5 48 6 38', { x: 6.4, y: 30, turn: 6, sx: 0.95 }),
  ...foot({ x: 23, y: 58 }),
  ...foot({ x: 45.6, y: 58 }),
  ...mouth('M14 24.4L54 23.4L54.6 36L15 36Z'),
  fill('blood', oval(35, 35.4, 11, 5.4)),
  ...place([fill('boneLight', LOWER)], { x: 34, y: 33 }),
  ...place(BOX, { x: 34, y: 34.6 }),
  ...place([...TOP, ...WATCH], { x: 34, y: 27, turn: -5 }),
  ...place([fill('boneLight', UPPER)], { x: 34, y: 27, turn: -5 }),
  ...place(PENCIL, { x: 50, y: 32, turn: -8, sx: 0.95 }),
  ...place([...LOCK, CHEEKS], { x: 34, y: 33 }),
]);

const asleep = pose([
  ...tail('M12 50Q3 48 4 55', { x: 6, y: 56, turn: -78, sx: 0.85 }),
  ...place(BOX, { x: 34, y: 41 }),
  ...place(TOP, { x: 34, y: 41 }),
  // Il compito l'ha mangiato lui
  outline('M42 41L54 41L56 48.6L51 47.4L48.6 50L43.6 48Z'),
  fill('boneLight', 'M42 41L54 41L56 48.6L51 47.4L48.6 50L43.6 48Z'),
  fill('bone', 'M52 41L54 41L56 48.6L51 47.4L48.6 50L48 47Z'),
  line('steelMid', 0.9, 'M44.6 43.6L51 43.6M45 45.6L49 45.6'),
  ...place([shutEye(-2.6, -9, 5, 6, 2.3), shutEye(12.4, -9.2, 4, 6, 2.3)], { x: 34, y: 41 }),
  ...place([outline(UPPER), fill('boneLight', UPPER)].slice(1), { x: 34, y: 41, sx: 0.9 }),
  ...place([...LOCK, CHEEKS], { x: 34, y: 42 }),
  // Un filo di bava, dal dente
  { d: 'M22.4 46Q20 50.4 22.4 51.4Q25 50.4 22.4 46Z', fill: 'skyLight', stroke: 'void', width: 1 },
]);

const happy = pose([
  ...tail('M16 40Q3 40 7 28', { x: 6.4, y: 26, turn: 190, sx: 0.95 }),
  ...foot({ x: 22, y: 57.4, turn: 18 }),
  ...foot({ x: 46, y: 57, turn: -20 }),
  ...mouth('M14 22L52 14.6L53.6 34L15 34Z'),
  line('bloodMid', 1.2, 'M20 22L27 29M28 20L36 27M37 18L45 26M46 16L52 22M24 22L18 29M33 20L25 28M42 17L34 26M50 17L43 25'),
  fill('blood', 'M20 34Q24 27 34 27Q46 26 50 34Z'),
  line('bloodLight', 1.6, 'M25 31Q29 28.6 35 28.6'),
  ...place([fill('boneLight', LOWER)], { x: 34, y: 33 }),
  ...place(BOX, { x: 34, y: 35 }),
  ...place([...TOP, shutEye(-2.6, -7.6, 5, -9, 2.6), shutEye(12.4, -8, 4, -9, 2.6)], { x: 33, y: 23, turn: -13 }),
  ...place([fill('boneLight', UPPER)], { x: 33, y: 23, turn: -13 }),
  ...place([...LOCK, CHEEKS], { x: 34, y: 36.4 }),
]);

export const MIMIC_PUP: Poses = { idle, asleep, happy };
