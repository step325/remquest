/**
 * Su cosa sta esposto un accessorio, nelle misure del manichino di
 * goods_hats.ts. Solo a chi da solo sarebbe una striscia in mezzo al vuoto.
 */

import type { Shape } from './art';
import { fill, line, outline, oval, place } from './companions_kit';

const PILLOW = 'M10 19Q32 14 54 19Q58 17 58 21Q56 26 58 32Q58 36 54 34Q32 39 10 34Q6 36 6 32Q8 26 6 21Q6 17 10 19Z';
const CUSHION: readonly Shape[] = [
  outline(PILLOW),
  fill('manaMid', PILLOW),
  fill('manaDark', 'M56.6 25Q56 28 58 32Q58 36 54 34Q32 39 10 34Q6 36 6 32Q32 36 56.6 25Z'),
  fill('mana', 'M10 19Q20 16.6 32 16.6Q16 20 11 27Q8.4 25 6 21Q6 17 10 19Z'),
  line('manaDark', 1.1, 'M18 24Q22 27 24 31M46 24Q42 27 40 31M32 26L32 33M12 22L16 25M52 22L48 25'),
  line('manaLight', 1, 'M9.4 20.4Q14 19 19 18.4M8.4 23Q9.6 26 8.8 29'),
  line('goldMid', 1.6, 'M10 34Q32 39 54 34'),
  line('goldLight', 0.8, 'M12 33.8Q22 36 32 36'),
  line('void', 5, 'M7 34L5 40M57 34L59 40'),
  line('gold', 2.6, 'M7 34L5 40M57 34L59 40'),
  line('goldDark', 0.8, 'M6.4 36.6L7.8 37M56.2 37L57.6 36.6M5.4 38.4L5 41M58.6 38.4L59 41'),
];

const PUFFS = 'M14 33Q7 33 8 26Q10 21 16 22.4Q18 15 26 17Q32 11 39 17Q47 15 48.6 22Q56 21 56.6 27Q56 33 50 33Z';
const CLOUD: readonly Shape[] = [
  outline(PUFFS),
  fill('ink', PUFFS),
  fill('steelLight', 'M56.6 27Q56 33 50 33L14 33Q9 33 8 29Q18 31 30 29.4Q48 30 48.6 22Q56 21 56.6 27Z'),
  fill('steel', 'M56 29Q54.6 33 50 33L14 33Q11 33 9.4 31.4Q34 33.4 56 29Z'),
  fill('white', 'M10 26Q11 23 16 24Q19 17.4 26 19Q20 21 18.6 26.4Q14 25 10 26Z'),
  line('steel', 1, 'M22 27Q24 23 28 24.4M37 25Q41 22 44 25M29 20.6Q31 18.4 34 19'),
  line('white', 1, 'M34 27Q38 25.6 40 28M48 26Q51 24 53.6 25.6'),
];

const FACE = 'M32 9Q48 9 48.6 26Q48 38 39 43L39 48L25 48L25 43Q16 38 15.4 26Q16 9 32 9Z';
const BASE = 'M19 48L45 48L48 54L16 54Z';
const LINEN_HEAD: readonly Shape[] = [
  outline(FACE, BASE),
  fill('bone', FACE),
  fill('boneDark', 'M41 12Q48.4 16 48.6 26Q48 38 39 43L39 48L31 48Q31 43 35 40Q46 32 41 12Z'),
  fill('boneLight', 'M17.4 27Q18 13 28 10.6Q21 18 21.4 30Q22 36 25 40Q17.8 35 17.4 27Z'),
  line('boneDark', 1, 'M32 18Q33.4 30 32 47M16.4 27Q32 33 48 27'),
  line('boneLight', 0.7, 'M31 20Q32.2 30 31 45M18 28.8Q32 34.4 46 29'),
  line('woodMid', 0.9, 'M30.6 36L34 36M30.8 39L33.8 39M24 29L24.4 32M40 29L39.8 32'),
  fill('blood', oval(41, 35, 1.4, 1.4)),
  line('steel', 0.8, 'M41 35L44.6 38.6'),
  fill('woodMid', BASE),
  fill('woodDark', 'M38 48L45 48L48 54L16 54L17 52L39 52Z'),
  line('woodLight', 1, 'M20 49.2L36 49.2'),
];

const FOOT = 'M19 50Q19 45.6 25 45.6L39 45.6Q45 45.6 45 50L45 52L19 52Z';
const POST = 'M30 14L34 14L35 46L29 46Z';
const REST = 'M22 17Q32 9 42 17L41 21Q32 14.6 23 21Z';
const HEADPHONE_STAND: readonly Shape[] = [
  outline(FOOT, POST, REST),
  fill('wood', POST),
  fill('woodDark', 'M32.6 14L34 14L35 46L32.4 46Z'),
  line('woodLight', 0.9, 'M30.8 20L30 44'),
  fill('woodMid', REST),
  line('woodLight', 1, 'M24 17.4Q30 12.6 36 14'),
  fill('wood', FOOT),
  fill('woodDark', 'M45 49L45 52L19 52L19 50Z'),
  fill('woodLight', 'M20 49Q20.4 46.8 25 46.8L34 46.8Q26 47.4 24 49Z'),
  line('woodMid', 0.8, 'M27 49L38 48.6M36 47.4L42 47.6'),
  fill('gold', 'M29 38L35 38L35.2 41L28.8 41Z'),
  fill('goldDark', 'M33 38L35 38L35.2 41L33 41Z'),
];

const LID = 'M13 38L16 16Q32 11 48 16L51 38Z';
const BOX = 'M10 37L54 37Q55 47 49 50L15 50Q9 47 10 37Z';
const GLASSES_CASE: readonly Shape[] = [
  outline(LID, BOX),
  fill('bloodMid', LID),
  fill('blood', 'M16.4 36L18.6 18.6Q32 14 45.4 18.6L47.6 36Z'),
  fill('bloodDark', 'M45.4 18.6L47.6 36L16.4 36L16.8 33Q40 34 41 17.4Z'),
  line('bloodLight', 0.9, 'M19.4 27L20.4 20Q26 17.6 33 17.2'),
  line('goldMid', 0.9, 'M27 21L37 21M29 23.4L35 23.4'),
  fill('woodMid', BOX),
  fill('woodDark', 'M54 37Q55 47 49 50L15 50Q11.4 48.4 10.4 45Q44 48 54 37Z'),
  fill('wood', 'M10 37L36 37L34 40L10.2 41Z'),
  line('woodLight', 0.8, 'M12 43.6L14 43.8M17 44.4L19 44.5M22 44.8L24 44.9M27 45L29 45M32 45L34 45M37 44.8L39 44.7M42 44.2L44 44M47 43.2L49 42.8'),
  outline('M29 40.6L35 40.6L35 46L29 46Z'),
  fill('gold', 'M29 40.6L35 40.6L35 46L29 46Z'),
  fill('goldDark', 'M33.4 40.6L35 40.6L35 46L29 46L30 44.8L33.4 44.8Z'),
];

const PLANK = 'M6 13L58 13L58 24L6 24Z';
const PEGS = oval(13.5, 20, 3, 3) + oval(50.5, 20, 3, 3);
const COAT_RACK: readonly Shape[] = [
  outline(PLANK),
  fill('woodMid', PLANK),
  fill('woodDark', 'M58 13L58 24L6 24L6 22L56 22L56 13Z'),
  fill('wood', 'M6 13L56 13L56 15L8 15L8 22L6 22Z'),
  line('woodDark', 0.8, 'M18 17.4Q26 16 34 17.6M22 20Q30 18.6 45 20M38 16.6L46 16.4'),
  line('woodLight', 0.8, 'M8 14L30 14'),
  fill('steel', oval(9.6, 16.4, 0.9, 0.9) + oval(54, 16.4, 0.9, 0.9)),
  line('void', 6.4, 'M13.5 20L13.5 28M50.5 20L50.5 28'),
  line('goldDark', 3, 'M13.5 20L13.5 28M50.5 20L50.5 28'),
  outline(PEGS),
  fill('gold', PEGS),
  fill('goldDark', 'M16.5 20Q16.5 23 13.5 23Q11.6 23 11 21.6Q15 22 16.5 20ZM53.5 20Q53.5 23 50.5 23Q48.6 23 48 21.6Q52 22 53.5 20Z'),
  fill('goldLight', oval(12.6, 19, 1, 1) + oval(49.6, 19, 1, 1)),
];

export const HAT_STANDS: Readonly<Record<string, readonly Shape[]>> = {
  'hat:crown': CUSHION,
  'hat:halo': CLOUD,
  'hat:flower': LINEN_HEAD,
  'hat:headphones': HEADPHONE_STAND,
  'hat:glasses': place(GLASSES_CASE, { y: 5 }),
  'hat:scarf': place(COAT_RACK, { y: 4 }),
};
