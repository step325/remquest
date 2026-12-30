/** Le icone delle impostazioni. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const TALK_BACK = 'M27 22H60V48H54V58L43 48H27Z';
const TALK_FRONT = 'M4 5H43V35H22L12 45V35H4Z';

/** Lingua: due voci che si parlano sopra */
export const TALK_ART: Art = art([
  outline(TALK_BACK),
  fill(TALK_BACK, 'mana'),
  fill('M54 22H60V48H54V58L43 48H27V43H54Z', 'manaMid'),
  line('M47 31H54M47 38H51', 'manaLight', 2.6),
  outline(TALK_FRONT),
  fill(TALK_FRONT, 'boneLight'),
  fill('M37 5H43V35H22L12 45V35H4V30H37Z', 'bone'),
  line('M5.4 28V6.4H36', 'white', 1.8),
  line('M12 27L20 12L28 27M15 22H25', 'skyDark', 3.4),
]);

/** L'ora a cui comincia la giornata: il sole che spunta dalle colline */
export const SUNRISE_ART: Art = art([
  line('M32 5V13M12 13L17 19M52 13L47 19M4 32H11M53 32H60', 'void', 8),
  outline('M14 42A18 18 0 0 1 50 42Z'),
  outline('M4 44L18 36L30 42L46 34L60 42V59H4Z'),
  line('M32 5V13M12 13L17 19M52 13L47 19M4 32H11M53 32H60', 'gold', 4),
  fill('M14 42A18 18 0 0 1 50 42Z', 'gold'),
  fill('M14 42A18 18 0 0 1 32 24L22 42Z', 'goldLight'),
  fill('M50 42A18 18 0 0 0 40 25.9L43 42Z', 'flame'),
  fill('M26 45L46 34L60 42V59H20Z', 'leafMid'),
  fill('M27 45L46 34L52 37.6L36 44L30 50Z', 'leaf'),
  fill('M4 44L18 36L30 42L42 50L46 59H4Z', 'leafMid'),
  fill('M4 44L18 36L24 39L12 47L4 50Z', 'leafLight'),
  fill('M4 52L20 47L36 51L46 59H4Z', 'leafDark'),
]);

const MUG = 'M8 24H46V50L40 59H14L8 50Z';

export const COFFEE_ART: Art = art([
  line('M18 17Q13 12 18 7M28 17Q23 11 28 4M38 17Q33 12 38 7', 'void', 7),
  line('M18 17Q13 12 18 7M28 17Q23 11 28 4M38 17Q33 12 38 7', 'steelLight', 3),
  line('M46 30H57V43L50 47H45', 'void', 10),
  outline(MUG),
  line('M46 30H57V43L50 47H45', 'boneDark', 5),
  fill(MUG, 'bone'),
  fill('M8 24H17V55L14 59L8 50Z', 'boneLight'),
  fill('M39 24H46V50L40 59H33L39 48Z', 'boneDark'),
  fill('M8 24H46V30H8Z', 'woodDark'),
  fill('M12 26H42V30H12Z', 'woodMid'),
  fill('M27 52L19 44V39L22 36L27 39L32 36L35 39V44Z', 'blood'),
  fill('M19 44V39L22 36L25 38L21 45.5Z', 'bloodLight'),
]);

/** Zona pericolosa: una miccia gia' accesa */
export const BOMB_ART: Art = art([
  outline(disc(27, 38, 22)),
  outline('M34 13L46 21L42 28L30 20Z'),
  line('M41 16Q45 6 53 11', 'void', 7),
  fill(disc(27, 38, 22), 'steelDark'),
  fill('M46 27A22 22 0 0 1 12 54Q40 54 46 27Z', 'night'),
  line('M8.5 36A19 19 0 0 1 20 20.5', 'steel', 3.4),
  fill('M34 13L46 21L42 28L30 20Z', 'steelMid'),
  line('M34 14.4L31.6 19', 'steelLight', 1.8),
  line('M41 16Q45 6 53 11', 'woodLight', 3),
  outline('M54 3L56 8L62 10L56.5 12.5L55 19L51.5 13L46 12L51 8.5Z', 3),
  fill('M54 3L56 8L62 10L56.5 12.5L55 19L51.5 13L46 12L51 8.5Z', 'flame'),
  fill('M54 6.5L55.2 9.4L58.4 10.2L55.4 11.6L54.4 15L52.6 12L49.8 11.4L52.6 9.6Z', 'goldLight'),
  fill('M18 33H36V43L32 46V50H22V46L18 43Z', 'bone'),
  fill('M18 33H24L20 44L18 43Z', 'boneLight'),
  fill('M20.5 37H25V42H20.5ZM29 37H33.5V42H29Z', 'void'),
  line('M25 47V50M29 47V50', 'void', 1.4),
]);
