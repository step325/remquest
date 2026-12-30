import type { Shape } from './art';
import { type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

/** La margherita in testa: il segno che questo viene in pace */
const DAISY: readonly Shape[] = [
  line('void', 5, 'M0 9L0 3'),
  line('leaf', 2, 'M0 9L0 3'),
  outline(oval(-4, -1, 3, 2.6) + oval(4, -1, 3, 2.6) + oval(-2.2, -5, 2.6, 3) + oval(2.4, -5, 2.6, 3) + oval(0, 2.6, 2.6, 2.6)),
  fill('white', oval(-4, -1, 3, 2.6) + oval(-2.2, -5, 2.6, 3) + oval(2.4, -5, 2.6, 3)),
  fill('steelLight', oval(4, -1, 3, 2.6) + oval(0, 2.6, 2.6, 2.6)),
  fill('gold', oval(0, -1.4, 2.6, 2.6)),
];

const BLOB = 'M4 53Q5 48 10 47Q12 40 12 32Q14 18 25 13L36 11Q48 14 52 26L54 41Q54 46 59 48Q63 53 59 58L8 58Q3 58 4 53Z';

/** Il corpo gia' dipinto: le pose lo schiacciano o lo tirano */
const JELLY: readonly Shape[] = [
  outline(BLOB),
  fill('sky', BLOB),
  fill('skyMid', 'M46 16Q50 20 52 26L54 41Q54 46 59 48Q63 53 59 58L8 58Q3 58 4 53Q14 54 27 51Q48 48 46 16Z'),
  fill('skyDark', 'M54 41Q54 46 59 48Q63 53 59 58L8 58Q4 58 4 55L16 56L19 53.6L24 56L36 55.4L40 52L44 54Q53 51 54 41Z'),
  fill('skyLight', 'M10.6 47Q13 40 13 32Q15 19.4 25 14.6L35 12.6Q22 19 19 32Q18 42 10.6 47Z'),
  fill('white', 'M18 27L20 21L26 17L28.4 19.4L22.6 23L20.4 28.4Z' + oval(19, 32.6, 1.6, 2)),
  line('skyLight', 1.3, oval(48, 50, 1.8, 1.8) + oval(31, 21.6, 1.4, 1.4) + 'M43 19.6L43.2 19.6M52 45.6L52.2 45.6'),
];
const CHEEKS = fill('bloodLight', oval(20.5, 42, 3.4, 2) + oval(50, 42, 2.6, 2));

const idle = pose([
  ...JELLY,
  ...openEye(28, 34, 4.8, 6.4),
  ...openEye(45, 34, 4.2, 6.4),
  CHEEKS,
  line('void', 1.8, 'M32.5 41.5Q36.5 45.5 40.5 41'),
  ...place(DAISY, { x: 19, y: 12, turn: -24, sx: 1.1 }),
]);

const asleep = pose([
  ...place(JELLY, { x: -1, y: 25.5, sx: 1.02, sy: 0.56 }),
  shutEye(27, 44, 5, 5, 2.2),
  shutEye(45, 44, 4.6, 5, 2.2),
  ...place([CHEEKS], { x: 0.5, y: 7.6 }),
  fill('void', oval(36.6, 49, 2, 1.6)),
  // La bolla del russare
  outline(oval(47, 52, 3.6, 3.6)),
  fill('skyLight', oval(47, 52, 4, 4)),
  fill('white', oval(45.6, 50.4, 1.3, 1.3)),
  ...place(DAISY, { x: 18, y: 33, turn: -48, sx: 1.1 }),
]);

const happy = pose([
  ...limb('M17 38Q8 35 7 25', 6, 'sky'),
  ...limb('M49 38Q57 35 58 25', 6, 'skyMid'),
  line('skyLight', 1.4, 'M12.4 34Q7.6 31 6.6 25'),
  ...place(JELLY, { x: 6.4, y: -3.8, sx: 0.8, sy: 1.065 }),
  shutEye(27, 30, 4.4, -8, 2.6),
  shutEye(41.6, 30, 4, -8, 2.6),
  ...place([CHEEKS], { x: 5.4, y: -4, sx: 0.82, sy: 1 }),
  fill('void', 'M29 34L40 34Q39.5 42.5 34.6 42.5Q29.5 42.5 29 34Z'),
  fill('blood', oval(34.8, 40, 2.8, 1.8)),
  ...place(DAISY, { x: 22, y: 11, turn: -20, sx: 1.05 }),
]);

export const SLIME: Poses = { idle, asleep, happy };
