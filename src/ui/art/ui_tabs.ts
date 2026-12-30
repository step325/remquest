/** Le icone delle schede: si leggono a 26 pixel, quindi poche masse nette. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';
import { REFUGE_TAB } from './refuge_tab';

const BOOK = 'M11 9L16 4H53V55L49 60H16L11 55Z';

/** Diario: chiuso, col segnalibro della giornata */
const JOURNAL: Art = art([
  outline(BOOK),
  fill('M13 48H51V58H16L13 55Z', 'bone'),
  fill('M46 48H51V58H46Z', 'boneDark'),
  line('M18 51.5H49M18 55H49', 'boneDark', 1.2),
  fill('M16 4H53V49H18Q13 49 11 53V9Z', 'blood'),
  fill('M53 22V49H24Z', 'bloodMid'),
  fill('M16 4H21V49H18Q13 49 11 53V9Z', 'bloodMid'),
  line('M12.5 47V9.8L16.8 5.4H51', 'bloodLight', 1.8),
  fill('M44 4H53V13ZM53 40V49H44Z', 'gold'),
  fill('M53 40V49H44Z', 'goldMid'),
  fill('M37 13L41 23L51 26.5L41 30L37 40L33 30L23 26.5L33 23Z', 'bloodDark'),
  fill('M37 15L40.2 23.4L48.5 26.5L40.2 29.6L37 38L33.8 29.6L25.5 26.5L33.8 23.4Z', 'gold'),
  fill('M37 15V26.5H25.5L33.8 23.4Z', 'goldLight'),
  outline('M26 47H33V61L29.5 57.5L26 61Z', 2.4),
  fill('M26 47H33V61L29.5 57.5L26 61Z', 'sky'),
  fill('M30.5 47H33V61L30.5 58.5Z', 'skyMid'),
]);

/** Cronache: il rotolo delle imprese, sigillato con una stella */
const CHRONICLE: Art = art([
  outline('M9 5H51L57 10V17L51 21V44H57V55L52 60H13L7 55V46L13 43V21L7 17V9Z'),
  fill('M13 16H51V50H13Z', 'bone'),
  fill('M13 16H20V50H13Z', 'boneLight'),
  fill('M45 16H51V50H45Z', 'boneDark'),
  fill('M13 19H51V22.5H13Z', 'boneDark'),
  fill('M9 5H51L57 10V17L52 20H12L7 17V8Z', 'bone'),
  fill('M9 5H51L54 7.5L51 10H10L7 13V8Z', 'boneLight'),
  fill('M7 16.5H57V17L52 20H12L7 17Z', 'boneDark'),
  fill('M50 9.5H54V16H50Z', 'woodMid'),
  line('M21 28H43M21 34H36M21 40H31', 'woodMid', 3),
  fill('M12 45H52L57 48V55L52 60H13L7 55V48Z', 'bone'),
  fill('M12 45H52L55 47L52 50H11L7 53V48Z', 'boneLight'),
  fill('M7 55.5H57L52 60H13Z', 'boneDark'),
  outline(disc(43, 42, 9.5), 3),
  fill(disc(43, 42, 9.5), 'blood'),
  line('M35.4 40.6A8 8 0 0 1 42 34.4', 'bloodLight', 1.8),
  fill('M43 34.6L45.2 39.6L50.4 42L45.2 44.4L43 49.4L40.8 44.4L35.6 42L40.8 39.6Z', 'gold'),
]);

const SKULL = 'M18 20L24 15H40L46 20L49 31L46 41L42 44V55L38 60H26L22 55V44L18 41L15 31Z';
const HORNS = 'M19 25L10 22L4 13L5 3L11 11L22 15ZM45 25L54 22L60 13L59 3L53 11L42 15Z';

/** Bestiario: un teschio con le corna, che di amichevole non ha niente */
const BESTIARY: Art = art([
  outline(SKULL + HORNS),
  fill(HORNS, 'woodMid'),
  fill('M5 3L11 11L22 15L20.5 19L10 15.5ZM59 3L53 11L42 15L43 18L52 14.5Z', 'woodLight'),
  line('M12.5 13L10 19M52 13.5L54.5 19', 'woodDark', 1.8),
  fill(SKULL, 'bone'),
  fill('M18 20L24 15H38L27 23L20 40L18 41L15 31Z', 'boneLight'),
  fill('M46 20L49 31L46 41L42 44V55L38 60H34L38 46L43 38Z', 'boneDark'),
  fill('M19 29L30 34L28 41H22L18.5 37ZM45 29L34 34L36 41H42L45.5 37Z', 'void'),
  fill('M22.5 34L28 36L26.5 39H23ZM41.5 34L36 36L37.5 39H41Z', 'blood'),
  fill('M23 35H25V37H23ZM38.5 35H40.5V37H38.5Z', 'bloodLight'),
  fill('M32 41L35 47H29Z', 'void'),
  line('M27 51V59M32 51V59.5M37 51V59', 'void', 1.8),
  line('M23.5 50.5H40.5', 'void', 1.8),
  line('M35 16L33.5 21L36 25', 'boneDark', 1.6),
]);

/** Emporio: lo stesso banco con la tenda a strisce che c'e' dentro */
const SHOP: Art = art([
  outline('M9 5H55L61 24V28L56 32V59H8V32L3 28V24Z'),
  fill('M8 26H56V59H8Z', 'woodDark'),
  fill('M12 28H52V44H12Z', 'night'),
  fill('M8 28H12V59H8ZM52 28H56V59H52Z', 'wood'),
  fill('M8 43H56V59H8Z', 'woodMid'),
  fill('M6 41H58V46H6Z', 'woodLight'),
  fill('M6 44.4H58V46H6Z', 'wood'),
  line('M20 49V58M32 49V58M44 49V58', 'woodDark', 1.8),
  fill(disc(23, 35.5, 5.5), 'goldMid'),
  fill(disc(22.4, 35, 4), 'gold'),
  fill('M37 30H43V33L46 37V41H34V37L37 33Z', 'mana'),
  fill('M37 30H39.5V33.5L36.5 37.5V41H34V37L37 33Z', 'manaLight'),
  fill('M9 5H55L61 24V26A5.8 5.8 0 0 1 49.4 26A5.8 5.8 0 0 1 37.8 26A5.8 5.8 0 0 1 26.2 26A5.8 5.8 0 0 1 14.6 26A5.8 5.8 0 0 1 3 26V24Z', 'ink'),
  fill('M9 5H18.2L14.6 24V26A5.8 5.8 0 0 1 3 26V24ZM27.4 5H36.6L37.8 24V26A5.8 5.8 0 0 1 26.2 26V24ZM45.8 5H55L61 24V26A5.8 5.8 0 0 1 49.4 26V24Z', 'blood'),
  line('M10 6.4H54', 'bloodLight', 1.8),
  fill('M4 21.5H60.2L61 24V26A5.8 5.8 0 0 1 49.4 26A5.8 5.8 0 0 1 37.8 26A5.8 5.8 0 0 1 26.2 26A5.8 5.8 0 0 1 14.6 26A5.8 5.8 0 0 1 3 26V24Z', 'bloodDark', 0.35),
]);

const GEAR =
  'M26.4 11.8L27.2 3.9L36.8 3.9L37.6 11.8L42.3 13.8L48.5 8.7L55.3 15.5L50.2 21.7L52.2 26.4L60.1 27.2L60.1 36.8L52.2 37.6L50.2 42.3L55.3 48.5L48.5 55.3L42.3 50.2L37.6 52.2L36.8 60.1L27.2 60.1L26.4 52.2L21.7 50.2L15.5 55.3L8.7 48.5L13.8 42.3L11.8 37.6L3.9 36.8L3.9 27.2L11.8 26.4L13.8 21.7L8.7 15.5L15.5 8.7L21.7 13.8Z';

/** Impostazioni: ingranaggio con una gemma nel mozzo */
const SETTINGS: Art = art([
  outline(GEAR),
  fill(GEAR, 'steel'),
  fill('M55.3 15.5L50.2 21.7L52.2 26.4L60.1 27.2V36.8L52.2 37.6L50.2 42.3L55.3 48.5L48.5 55.3L42.3 50.2L37.6 52.2L36.8 60.1H27.2L26.4 52.2L21.7 50.2L15.5 55.3L12 52Z', 'steelMid'),
  line('M10.4 15.5L15.5 10.4L21.6 15.4L27.6 12.8L28.5 5.2H35.5M5.2 35.8V28.4L12.8 27.5', 'steelLight', 2),
  fill(disc(32, 32, 14), 'steelDark'),
  line('M21.4 40.4A13.4 13.4 0 0 0 44.6 27.6', 'steel', 1.8),
  fill('M32 20L42 28V36L32 44L22 36V28Z', 'void'),
  fill('M32 22L40 28.6V35.4L32 42L24 35.4V28.6Z', 'goldMid'),
  fill('M32 22L40 28.6L32 32L24 28.6Z', 'gold'),
  fill('M32 22V32L24 35.4V28.6Z', 'goldLight'),
]);

export const TAB_ART = {
  diario: JOURNAL,
  rifugio: REFUGE_TAB,
  cronache: CHRONICLE,
  bestiario: BESTIARY,
  emporio: SHOP,
  impostazioni: SETTINGS,
} as const;
