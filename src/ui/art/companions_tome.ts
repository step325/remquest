import type { Shape } from './art';
import { type Poses, fill, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

const COVER = 'M33 53L5 47L4 13L33 19L60 12L59 45Z';
const LEAF_L = 'M33 48Q20 40 8 43L7 9Q21 5 33 15Z';
const LEAF_R = 'M33 48Q44 39 56 41L57 8Q44 5 33 15Z';

const BOOK: readonly Shape[] = [
  outline(COVER, LEAF_L, LEAF_R),
  fill('goldMid', COVER),
  fill('goldDark', 'M33 53L33 19L60 12L59 45Z'),
  line('gold', 1.6, 'M5 14L6 46L32 51.6'),
  fill('gold', 'M5 47L5 40L12 48.4ZM59 45L59.2 38L52 46.8Z'),
  fill('boneDark', 'M33 51Q20 43 8 45.5L8 42L33 47L56 40L56 43.5Q44 42 33 51Z'),
  fill('boneLight', LEAF_L),
  fill('bone', LEAF_R),
  fill('bone', 'M33 48L33 15Q30 12 27 10.8Q30 28 28 45.4Z'),
  fill('boneDark', 'M33 48L33 15Q36 12 38.5 10.8Q36 28 36.5 45Z'),
  line('white', 1.4, 'M8 10Q19 7 27 11.5'),
];

const LINES = line('boneDark', 1.4, 'M12 37.5L22 38M12 33.6L16 33.8M45 37L53 36.4');

/** Il segnalibro fa da coda: e' lui a toccare terra mentre il libro vola */
const ribbon = (d: string, light: string): Shape[] => [
  outline(d),
  fill('blood', d),
  fill('bloodLight', light),
];

const idle = pose([
  ...ribbon('M30 44L36 44Q35 50 41 52L47 57L40 56L36 58.6Q29 53 30 44Z', 'M30.6 46L32.6 46Q32.4 52 37 56L36 57.4Q30 53 30.6 46Z'),
  ...place(
    [
      ...BOOK,
      LINES,
      ...openEye(23, 25, 5.6, 7.4),
      ...openEye(47, 24, 5, 7.4),
      line('void', 2.2, 'M15.5 15.4Q20 11.6 26 14M43 9.6Q48 8 52.4 11.4'),
      line('void', 1.9, 'M27 36Q33 40.5 39.5 34.5'),
    ],
    { x: 2.6, y: -1.5, sx: 0.92, sy: 0.94 },
  ),
]);

const LID = 'M9 37L19 27L55 26L61 36L61 40L9 41Z';
const SPINE = 'M12 34Q3 36 3 47Q3 57 11 58L15 58L15 36Z';
const SLAB = 'M9 53L60 53L61 58L10 58Z';
const EDGE = 'M12 40L58 39L57 54L12 54Z';

/** Chiuso e coricato: la copertina gli fa da coperta, il muso resta di carta */
const asleep = pose([
  outline(LID, SPINE, SLAB, EDGE),
  fill('boneLight', EDGE),
  fill('bone', 'M12 50L57 49L57 54L12 54ZM52 39L58 39L57 54L50 54Z'),
  line('boneDark', 1.1, 'M15 44L20 44M15 47.4L18.6 47.4M54 43L57 43M53 46.4L57 46.4M17 51.6L30 51.8M44 51.6L55 51.2'),
  fill('goldDark', SLAB + SPINE),
  fill('goldMid', 'M12 34Q3 36 3 47Q3 52 5.6 55Q9 44 14 41L15 36Z'),
  line('gold', 1.4, 'M4.6 45.6Q5.4 38 11 36'),
  fill('goldMid', LID),
  fill('gold', 'M9 37L19 27L55 26L56.4 28.4L21 29.4L13.6 36.8Z'),
  fill('goldDark', 'M9 37.6L61 36L61 40L9 41Z'),
  fill('goldLight', 'M38 29.6L40.4 31.4L46 32L40.8 33L38.4 35L36 33.2L30.6 32.6L35.6 31.6Z'),
  shutEye(28, 44.6, 4.8, 5, 2.2),
  shutEye(45, 44.4, 4.4, 5, 2.2),
  line('void', 1.6, 'M35.4 49.6L38 49.6'),
  ...ribbon('M12 53L17 53L20 57L24 58L10 58Z', 'M12.4 54L14.4 54L15 57.4L11.6 57.4Z'),
]);

const COVER_UP = 'M33 50L10 46L2 9L33 20L62 8L56 44Z';
const UP_L = 'M33 45Q21 38 13 42L5 6Q21 4 33 16Z';
const UP_R = 'M33 45Q43 37 53 40L59 5Q44 4 33 16Z';

/** Spalancato, con una pagina che si gira da sola per l'entusiasmo */
const happy = pose([
  ...ribbon('M30 46L36 46Q38 51 45 50L54 47L52 52L56 56Q42 61 34 57Q29 53 30 46Z', 'M31 48L33 48Q34 54 41 55.6Q47 56 52 54L54.6 55.6Q42 60 35 56Q31 53 31 48Z'),
  outline(COVER_UP, UP_L, UP_R),
  fill('goldMid', COVER_UP),
  fill('goldDark', 'M33 50L33 20L62 8L56 44Z'),
  line('gold', 1.6, 'M3 10.4L11 45L32 48.8'),
  fill('gold', 'M10 46L8.4 39L16 47ZM56 44L57.2 37L49 46Z'),
  fill('boneDark', 'M33 48Q21 41 13 45L12.4 41L33 44L53.4 39L53 43Q43 40 33 48Z'),
  fill('boneLight', UP_L),
  fill('bone', UP_R),
  fill('bone', 'M33 45L33 16Q30 13 26.6 10.8Q31 27 29 42.6Z'),
  fill('boneDark', 'M33 45L33 16Q36 12.6 39 10.4Q36.4 27 36.6 42.4Z'),
  line('white', 1.4, 'M6.4 7.4Q18 6.4 26 11.6'),
  outline('M33 18Q30 8 37 3Q43 6 48 4Q40 9 36 18Z'),
  fill('boneLight', 'M33 18Q30 8 37 3Q43 6 48 4Q40 9 36 18Z'),
  shutEye(22, 25, 5.6, -10, 2.8),
  shutEye(46, 24, 5, -10, 2.8),
  fill('void', 'M26 29Q33 32 40 28Q39 39 33 39Q27 39 26 29Z'),
  fill('blood', oval(33.4, 36, 3, 2)),
]);

export const TOME: Poses = { idle, asleep, happy };
