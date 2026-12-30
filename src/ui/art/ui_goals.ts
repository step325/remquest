/** Le icone di quello che si fa in una giornata: missioni, statistiche, imprese. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const CARD_BACK = 'M8 15L36 5L51 44L23 55Z';
const CARD_FRONT = 'M24 13H57V59H24Z';

export const CARDS_ART: Art = art([
  outline(CARD_BACK),
  fill(CARD_BACK, 'sky'),
  fill('M12 26L8 15L36 5L38 10Z', 'skyLight'),
  fill('M16 36L23 55L30 52V31Z', 'skyMid'),
  outline(CARD_FRONT),
  fill(CARD_FRONT, 'boneLight'),
  fill('M51 13H57V59H24V54H51Z', 'bone'),
  line('M25.4 52V14.4H50', 'white', 1.8),
  line('M31 24H50M31 32H50M31 40H42', 'skyDark', 3.2),
]);

const STAR = 'M32 5L39.4 23L58.6 24.4L43.9 36.9L48.5 55.7L32 45.5L15.5 55.7L20.1 36.9L5.4 24.4L24.7 23Z';

/** Gli XP: una stella sfaccettata, mezza in luce e mezza in ombra */
export const XP_ART: Art = art([
  outline(STAR, 5),
  fill(STAR, 'gold'),
  fill('M32 5L24.7 23L32 33ZM5.4 24.4L24.7 23L32 33Z', 'goldLight'),
  fill('M32 5L39.4 23L32 33Z', 'gold'),
  fill('M58.6 24.4L43.9 36.9L32 33ZM48.5 55.7L43.9 36.9L32 33ZM15.5 55.7L32 45.5L32 33Z', 'goldMid'),
  fill('M48.5 55.7L32 45.5L32 33Z', 'goldDark'),
]);

const FLAME = 'M35 3L45 17L54 30L55 44L47 56L37 60H26L15 55L9 44L11 31L18 21L22 29L27 18Z';

export const STREAK_ART: Art = art([
  outline(FLAME),
  fill(FLAME, 'flame'),
  fill('M35 3L45 17L54 30L55 44L47 56L37 60L46 46L45 31L37 18Z', 'flameDark'),
  fill('M18 21L22 29L18 36L17 48L21 57L15 55L9 44L11 31Z', 'flameLight'),
  fill('M33 24L41 37L42 47L36 56L31 58L23 54L20 45L25 36L29 40Z', 'gold'),
  fill('M31 38L36 46L35 53L30 56L26 51L26 46L29 48Z', 'boneLight'),
]);

const CUP = 'M15 6H49V24L44 35L36 40V48H45V59H19V48H28V40L20 35L15 24Z';
const HANDLES = 'M15 11H6V22L12 30H18M49 11H58V22L52 30H46';

/** Il record: una coppa, perche' quella non la toglie nessuno */
export const TROPHY_ART: Art = art([
  line(HANDLES, 'void', 9),
  outline(CUP),
  line(HANDLES, 'goldMid', 4),
  line('M15 10.4H6V21', 'goldLight', 1.4),
  fill(CUP, 'gold'),
  fill('M15 6H25V22L30 38L20 35L15 24Z', 'goldLight'),
  fill('M42 6H49V24L44 35L36 40V48H31L33 39L40 26Z', 'goldMid'),
  fill('M15 6H49V11H15Z', 'goldMid'),
  fill('M15 6H49V8H15Z', 'goldLight'),
  fill('M19 48H45V59H19Z', 'woodMid'),
  fill('M19 48H45V51H19Z', 'woodLight'),
  fill('M38 51H45V59H38Z', 'woodDark'),
  fill('M32 14L34 19L39 20L35 23.6L36.4 29L32 26L27.6 29L29 23.6L25 20L30 19Z', 'goldDark'),
]);

const DONE_CARD = 'M10 6H46V54H10Z';
const CHECK = 'M27 42L36 51L56 26';

/** Coda svuotata: l'ultima card, spuntata */
export const CLEAR_ART: Art = art([
  outline(DONE_CARD),
  fill(DONE_CARD, 'boneLight'),
  fill('M40 6H46V54H10V48H40Z', 'bone'),
  line('M17 16H38M17 24H38M17 32H28', 'boneDark', 3.2),
  line(CHECK, 'void', 15),
  line(CHECK, 'leafMid', 9),
  line('M27 41L36 50L55.4 25.4', 'leaf', 5.5),
  line('M26.4 40.4L35.4 48.6', 'leafLight', 1.8),
]);

const BOLT = 'M38 3L14 35H28L22 61L50 26H35L46 3Z';

/** Sapute al volo */
export const BOLT_ART: Art = art([
  outline(BOLT, 5),
  fill(BOLT, 'gold'),
  fill('M46 3L35 26H50L22 61L31 32H20L42 3Z', 'goldMid'),
  fill('M38 3H44L31 27H45L26 51L31 32H16Z', 'gold'),
  line('M37.6 5.4L17.4 33H29.6', 'goldLight', 2.4),
]);

const POLE = 'M12 4H18V60H12Z';
const CLOTH = 'M18 8H56L48 21L56 35H18Z';

/** Prime vittorie: la bandiera piantata su una card nuova */
export const FLAG_ART: Art = art([
  outline(POLE + CLOTH + 'M6 54H26V60H6Z'),
  fill(POLE, 'wood'),
  fill('M12 4H14.4V60H12Z', 'woodLight'),
  fill('M6 54H26V60H6Z', 'steelMid'),
  fill('M6 54H26V56H6Z', 'steelLight'),
  fill(CLOTH, 'leaf'),
  fill('M18 28H52L56 35H18Z', 'leafMid'),
  fill('M18 8H23V35H18Z', 'leafMid'),
  line('M24 9.4H53', 'leafLight', 1.8),
  fill('M35 12.5L37.6 18.6L44 19.4L39.4 23.6L40.6 30L35 26.8L29.4 30L30.6 23.6L26 19.4L32.4 18.6Z', 'boneLight'),
]);

/** Colpi critici: freccia nel centro */
export const CRIT_ART: Art = art([
  outline(disc(28, 36, 24)),
  fill(disc(28, 36, 24), 'blood'),
  line('M7.6 31A21 21 0 0 1 25 14.4', 'bloodLight', 2),
  fill(disc(28, 36, 17.5), 'ink'),
  fill(disc(28, 36, 11.5), 'blood'),
  fill('M47 52A24 24 0 0 1 12 54.5L16 49.5A17.5 17.5 0 0 0 41.5 48Z', 'bloodMid'),
  fill(disc(28, 36, 5), 'ink'),
  line('M28 36L51 13', 'void', 7),
  fill('M45 11L52 3L54 10L61 12L53 19H45Z', 'void'),
  line('M28 36L51 13', 'gold', 3),
  outline('M46 11.6L52 5L53.4 10.6L59 12L52.4 18H46Z', 3),
  fill('M46 11.6L52 5L53.4 10.6L59 12L52.4 18H46Z', 'sky'),
  fill('M46 11.6L52 5L53.4 10.6L46 18Z', 'skyLight'),
]);
