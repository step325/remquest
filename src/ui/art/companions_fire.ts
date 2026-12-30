import type { Shape } from './art';
import { type Poses, fill, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

const BLAZE =
  'M32 57Q13 57 11 40Q11 30 17 22L21 28Q26 22 25 13Q26 7 35 3Q33 11 40 17Q45 21 45 27L50 21Q55 31 53 41Q50 57 32 57Z';
const HEART = 'M33 55Q18 55 17 42Q17 35 22 31L25 34Q30 28 31 17Q36 25 39 29L41 35L46 31Q49 37 48 43Q46 55 33 55Z';
const CORE = 'M33 54Q21 54 20.5 44Q21 37 27 35Q32 31 34 27Q38 33 42 36Q46 40 45 45Q43 54 33 54Z';

const FLAME: readonly Shape[] = [
  outline(BLAZE),
  fill('flame', BLAZE),
  fill('blood', 'M50 21Q55 31 53 41Q50 57 32 57Q18 57 13 47Q24 55 36 54Q50 51 49 36Q49 28 50 21Z'),
  fill('flameLight', 'M13 40Q13 31 17 25L20 30Q14 34 15 45ZM27 14Q28 9 32 6.6Q30 11 32 16L27 24Q28.4 19 27 14Z'),
  fill('gold', HEART),
  fill('goldLight', CORE),
];

/** Il ceppo su cui siede: chi dorme ci si accoccola sopra */
const LOG = 'M10 53L52 52L56 55L54 59L12 59L8 56Z';
const EMBERS: readonly Shape[] = [
  outline(LOG),
  fill('woodMid', LOG),
  fill('wood', 'M10 53L52 52L50 54.4L12 55Z'),
  fill('woodDark', 'M12 59L54 59L55 57L20 57.4Z'),
  fill('woodLight', oval(53, 55.4, 2.6, 3)),
  line('flame', 1.4, 'M18 56L22 56M30 56.4L33 56.4M41 56L45 56'),
];

/** Manine appoggiate al ceppo, come a un davanzale */
const PAWS: readonly Shape[] = [
  outline('M16 56Q14 50 19 49L23 50.4L23 56ZM43 56L43 50.4L47 49Q52 50 50 56Z'),
  fill('flame', 'M16 56Q14 50 19 49L23 50.4L23 56ZM43 56L43 50.4L47 49Q52 50 50 56Z'),
  fill('flameLight', 'M16 53Q15 50 19 49L23 50.4Q18 50.4 17.4 54ZM43 50.4L47 49L49 49.8Q45 50.4 44.6 54L43 54Z'),
];

const idle = pose([
  ...FLAME,
  ...EMBERS,
  ...PAWS,
  ...openEye(27, 41, 4.2, 5.6),
  ...openEye(41, 41, 3.8, 5.6),
  line('void', 1.8, 'M30.6 47.4Q34 51 37.6 47.4'),
]);

const asleep = pose([
  ...place(FLAME, { x: 0.5, y: 19, sx: 1, sy: 0.65 }),
  ...EMBERS,
  shutEye(27, 44, 4.4, 5, 2.2),
  shutEye(41, 44, 4, 5, 2.2),
  line('void', 1.6, 'M32.6 49.4L35.6 49.4'),
]);

/** Braccia a lingua di fuoco: un tubo tondo sembrerebbe appiccicato */
const ARM_L = 'M20 48Q4 43 4 29L7 31L9 21L13 30L15 27Q14 35 22 39Z';
const ARM_R = 'M46 48Q61 43 61 29L58 31L56 21L52 30L50 27Q51 35 44 39Z';

const happy = pose([
  outline(ARM_L, ARM_R),
  fill('flame', ARM_L + ARM_R),
  fill('gold', 'M16 42Q9 38 7.6 30L10 33L11 29Q12 36 18 38Z'),
  fill('blood', 'M48 46Q59 41 60 30Q61 41 50 49Z'),
  ...place(FLAME, { x: 3.6, y: -1, sx: 0.88, sy: 1 }),
  ...EMBERS,
  shutEye(27, 39, 4.4, -8, 2.6),
  shutEye(40, 39, 4, -8, 2.6),
  fill('void', 'M28.5 42.5L38.5 42.5Q38 50 33.5 50Q29 50 28.5 42.5Z'),
  fill('blood', oval(33.6, 47.8, 2.6, 1.6)),
]);

export const FIRE: Poses = { idle, asleep, happy };
