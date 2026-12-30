/** Le altre icone delle missioni: armi, appunti e punti vita. */

import { type Art, art, type Shape } from './art';
import { fill, line, outline } from './props_base';

const BLADE = 'M44 9L60 4L55 20L28 47L17 36Z';
const HILT = 'M11 31L33 53L28 58L6 36Z';
const GRIP = 'M14 44L20 50L12 58L6 52Z';

/** Danni al boss */
export const SWORD_ART: Art = art([
  outline(BLADE + HILT + GRIP, 5),
  fill(BLADE, 'steelLight'),
  fill('M60 4L55 20L28 47L22.5 41.5Z', 'steel'),
  line('M19 36L45 10.4L56 6.4', 'white', 1.8),
  line('M27 43L51 18', 'steelDark', 2),
  fill(GRIP, 'blood'),
  fill('M17 47L20 50L12 58L9 55Z', 'bloodMid'),
  fill(HILT, 'gold'),
  fill('M22 42L33 53L28 58L17 47Z', 'goldMid'),
  line('M11.6 33L20 41.4', 'goldLight', 1.8),
]);

const LEFT = 'M4 4L16 7L48 41L42 47L8 15Z';
const RIGHT = 'M60 4L48 7L16 41L22 47L56 15Z';
const LEFT_HILT = 'M53 34L57 38L40 55L36 51ZM49 47L58 56L54 60L45 51Z';
const RIGHT_HILT = 'M11 34L7 38L24 55L28 51ZM15 47L6 56L10 60L19 51Z';

const blade = (d: string, shade: string, hilt: string, edge: string): readonly Shape[] => [
  outline(d + hilt),
  fill(d, 'steelLight'),
  fill(shade, 'steel'),
  line(edge, 'white', 1.6),
  fill(hilt, 'gold'),
];

/** Colpi di fila: due lame che non smettono di incrociarsi */
export const COMBO_ART: Art = art([
  ...blade(LEFT, 'M4 4L45 44L42 47L8 15Z', LEFT_HILT, 'M6.6 5.6L15.4 8L45 39.6'),
  fill('M57 38L40 55L38 53L55 36ZM58 56L54 60L45 51L47 49Z', 'goldMid'),
  ...blade(RIGHT, 'M60 4L19 44L22 47L56 15Z', RIGHT_HILT, 'M57.4 5.6L48.6 8L19 39.6'),
  fill('M9 36L7 38L24 55L26 53ZM17 49L8 58L10 60L19 51Z', 'goldMid'),
  outline('M32 13L35 21L43 24L35 27L32 35L29 27L21 24L29 21Z', 3),
  fill('M32 13L35 21L43 24L35 27L32 35L29 27L21 24L29 21Z', 'gold'),
  fill('M32 18L33.6 22.4L38 24L33.6 25.6L32 30L30.4 25.6L26 24L30.4 22.4Z', 'white'),
]);

const PAGE = 'M6 12H42V60H6Z';
const QUILL = 'M60 3L61 14L53 31L38 46L33 44L35 30L45 13Z';

/** XP dagli appunti */
export const NOTES_ART: Art = art([
  outline(PAGE),
  fill(PAGE, 'boneLight'),
  fill('M37 12H42V60H6V55H37Z', 'bone'),
  line('M13 23H29M13 31H26M13 39H24', 'boneDark', 3),
  outline(QUILL),
  line('M38 42L26 55', 'void', 6),
  fill(QUILL, 'skyLight'),
  fill('M60 3L61 14L53 31L38 46L36 41Z', 'sky'),
  fill('M61 14L53 31L38 46L42 37Z', 'skyMid'),
  line('M57 8L26 55', 'skyDark', 2),
  line('M14 51L19 47L22 52L26 55', 'manaMid', 2.4),
]);

const HEART = 'M32 57L7 33V19L16 9H25L32 16L39 9H48L57 19V33Z';

/** Punti vita del boss */
export const HEART_ART: Art = art([
  outline(HEART, 5),
  fill(HEART, 'blood'),
  fill('M57 19V33L32 57L24 49L46 33L49 10Z', 'bloodMid'),
  fill('M12 20L18 13.5H24L19 19L14 28H12Z', 'bloodLight'),
]);
