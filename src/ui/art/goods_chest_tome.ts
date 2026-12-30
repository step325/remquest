/** Il librone cavo: chiuso fa l'occhio da guardiano, aperto non ha piu' trama. */

import { art, type Shape } from './art';
import type { ChestArt } from './goods_chests';
import { disc, fill, line, outline } from './props_base';
import { coins, dots } from './props_chest';

const BASE = 'M4 53H60V60H4Z';
const PAGES = 'M8 38H56V54H8Z';
const SPINE = 'M4 34Q1.6 47 4 60H12V34Z';

/** Dorso, pagine e piatto di sotto: gli stessi nelle due figure */
const block: readonly Shape[] = [
  fill(PAGES, 'bone'),
  fill('M8 38H56V41.4H8Z', 'boneDark'),
  fill('M46 38H56V54H48Z', 'boneDark', 0.7),
  line('M13 43.6H55M13 46.4H44M50 46.4H55M13 49.2H55M13 52H38M42 52H55', 'boneDark', 0.9),
  line('M13 45H30M34 47.8H46M13 50.6H25', 'boneLight', 1),
  // Pagine storte, un'orecchia, e una bruciacchiata
  fill('M50 43L57.6 44.4L57 46L50 45.2Z', 'boneLight'),
  fill('M44 48.6L48 48.2L52 49.6L50 51.4L45.6 51Z', 'woodDark'),
  line('M46 49.8H50', 'flame', 1),
  fill(BASE, 'bloodMid'),
  fill('M4 53H60V55H4Z', 'blood'),
  fill('M44 55H60V60H42Z', 'bloodDark'),
  line('M12 54H42', 'bloodLight', 1),
  // Il dorso tondo, con i nervi
  outline(SPINE, 2),
  fill(SPINE, 'bloodMid'),
  fill('M4 34Q1.6 47 4 60H6.4Q4 47 6.4 34Z', 'bloodLight'),
  fill('M9.6 34H12V60H9.6Z', 'bloodDark'),
  fill('M3 39H12V42.4H2.8ZM2.8 51H12V54.4H3Z', 'goldMid'),
  line('M3.6 40H9M3.6 52H9', 'goldLight', 1.1),
  line('M6 45.4H9M6 48H9', 'gold', 1.1),
];

const COVER = 'M12 15H52L61 36V40H4V34Z';
const EYE = 'M18.4 27Q25 18.4 32.6 18.4Q41 18.4 46.4 27Q41 34.4 32.6 34.4Q24 34.4 18.4 27Z';

/** Il fermaglio: una zampa di bronzo che tiene chiuso */
const clasp = (x: number): readonly Shape[] => [
  outline(`M${x - 3} 33H${x + 3}V49L${x} 52L${x - 3} 49Z`, 2.8),
  fill(`M${x - 3} 33H${x + 3}V49L${x} 52L${x - 3} 49Z`, 'goldMid'),
  fill(`M${x - 3} 33H${x - 0.6}V51.4L${x - 3} 49Z`, 'goldLight'),
  line(`M${x + 1} 37V42`, 'goldDark', 1),
  fill(disc(x, 47, 1.4), 'void'),
];

const closed = art([
  outline(COVER + PAGES + SPINE + BASE),
  ...block,
  fill('M12 40H56V43H12Z', 'void', 0.45),
  // Il piatto di sopra, in pelle
  fill(COVER, 'bloodMid'),
  fill('M12 15H52L61 36H4V34Z', 'blood'),
  fill('M52 15L61 36H50L44 15Z', 'bloodMid'),
  fill('M4 36H61V40H4Z', 'bloodDark'),
  line('M12.8 16H51M12 16.6L5.4 33', 'bloodLight', 1.4),
  line('M6 37H40', 'bloodMid', 1.2),
  line('M15 19L14 21.4M20 30L18 32M49 19L50 22M52 29.6L54 32.6M24 17.4H27M40 33.6H43', 'bloodDark', 1),
  // Cornice d'oro impressa
  line('M16 18.4H48.6L55.6 33.4H9.8Z', 'goldDark', 2),
  line('M16 18H48.6L55.6 33H9.8Z', 'gold', 1),
  // Angoli di metallo
  fill('M12 15H21L18.6 18L12.8 22.4L9.4 21.4ZM52 15H43L45.6 18L51 22.4L54.8 21.4ZM4 34L6.4 28L11 31L14.4 36V40H4ZM61 36L57.8 28.6L53 31L50 36V40H61Z', 'goldMid'),
  fill('M12 15H21L20 16.4L12.4 17.6L10.4 21.6L9.4 21.4ZM52 15H43L44.4 16.6L51 17ZM4 34L6.4 28L7.6 28.8L6 35H4ZM57.8 28.6L53 31L54 32L58 30.4Z', 'goldLight'),
  dots([[14, 18.2], [50.4, 18.2], [8, 35], [57, 35.4]], 'goldDark', 1.9),
  // L'occhio: palpebre di pelle, iride d'oro. Guarda chi legge
  outline(EYE, 3.4),
  fill(EYE, 'bloodDark'),
  fill('M20.6 27Q26 21 32.6 21Q40 21 44.2 27Q40 32.4 32.6 32.4Q25.4 32.4 20.6 27Z', 'void'),
  fill('M21.8 27.4Q26.4 23 32.6 23Q39.4 23 43 27.4Q39 31.6 32.6 31.6Q26 31.6 21.8 27.4Z', 'boneLight'),
  fill('M38 24Q41.6 25.4 43 27.4Q39 31.6 32.6 31.6Q37.6 29 38 24Z', 'bone'),
  fill('M26.8 27.2A5.8 4.4 0 0 1 38.4 27.2A5.8 4.4 0 0 1 26.8 27.2Z', 'goldDark'),
  fill('M27.8 27A4.8 3.6 0 0 1 37.4 27A4.8 3.6 0 0 1 27.8 27Z', 'gold'),
  fill('M31.4 23.4H33.8L34.4 27L33.8 30.8H31.4L30.8 27Z', 'void'),
  fill(disc(30.4, 25.4, 1.1), 'white'),
  line('M23.4 28.6L26 28.4M40.4 26L42 27M24.6 25.8L26.4 26.4', 'blood', 0.8),
  line('M20.4 24Q26 19.4 32.6 19.4Q39.4 19.4 44.4 24', 'bloodLight', 1.1),
  line('M32.6 35.6V36.6M24 34L23 35.6M41.4 34L42.4 35.6', 'gold', 1.3),
  ...clasp(20),
  ...clasp(46),
  // Il segnalibro, con la lingua di fuori
  outline('M31 40H36V56L33.5 53.6L31 56Z', 2.4),
  fill('M31 40H36V56L33.5 53.6L31 56Z', 'mana'),
  fill('M31 40H32.6V54.4L31 56Z', 'manaLight'),
  // Candela consumata sul bordo, tre sere fa
  outline('M51 19V11.6H57V19Q60.4 20 60 23.4Q57.8 23.6 57.6 28L55.4 24L52 25.4L50.6 22.6Q48.4 20.4 51 19Z', 2.4),
  fill('M51 19V11.6H57V19Q60.4 20 60 23.4Q57.8 23.6 57.6 28L55.4 24L52 25.4L50.6 22.6Q48.4 20.4 51 19Z', 'boneLight'),
  fill('M55.4 11.6H57V19Q60.4 20 60 23.4Q57.8 23.6 57.6 28L55.4 24Z', 'boneDark'),
  line('M52.2 13V18', 'white', 1),
  line('M54 11.4V9.6L55 8.6', 'void', 1.3),
  line('M55 6.6Q53.4 5 55 3.4', 'steelLight', 1.1),
]);

const LID = 'M9 38L6 6L9 3H55L58 6L55 38Z';

const open = art([
  outline(LID + PAGES + SPINE + BASE),
  // Il piatto alzato, foderato di carta con la mappa del dungeon
  fill(LID, 'bloodMid'),
  fill('M9 38L6 6L9 3H55L56 4H11L9.4 6.6L12 38Z', 'bloodLight'),
  fill('M52 38L54.6 6.6L58 6L55 38Z', 'bloodDark'),
  fill('M6 6L9 3H16L10 12H6.6ZM58 6L55 3H48L54 12H57.4Z', 'goldMid'),
  fill('M6 6L9 3H16L14.6 5H9.6L7.6 7.4L8 12H6.6Z', 'goldLight'),
  fill('M12.6 38L10.4 8L12.4 6.4H51.6L53.6 8L51.4 38Z', 'bone'),
  fill('M12.6 38L10.4 8L12.4 6.4H26L17 38Z', 'boneLight'),
  fill('M51.6 6.4L53.6 8L51.4 38H46L49 8Z', 'boneDark', 0.6),
  line('M15.4 12H22V17H28V11M28 14H35V20H42V12H48M22 17V23H15.6M35 20V25M42 20H47.6V25', 'woodMid', 1.2),
  line('M18 20Q20 27 26 23Q31 20 32 25', 'blood', 1.1),
  line('M38 9L40.6 11.6M40.6 9L38 11.6', 'blood', 1.4),
  fill('M44.6 14.6L46.6 13L48.6 14.6L47.6 17.6H45.6Z', 'steelMid'),
  // Le pagine attorno al buco: chi ha tagliato non aveva riga
  fill('M8 38L11 29H53L56 38Z', 'boneLight'),
  fill('M8 38L11 29H13.4L11.6 38Z', 'white'),
  fill('M12.4 38L15 31L22 31.6L31 30.8L41 31.6L49 31L51.8 38Z', 'void'),
  fill('M14 38L16 32.6H48L50 38Z', 'woodDark'),
  // Pozione, chiave, gemma e piuma: tutto quello che serviva sapere
  outline('M41 22Q50 12 55 13Q54.6 21 45 30L43 35H40.6Z', 2.4),
  fill('M41 22Q50 12 55 13Q54.6 21 45 30L43 35H40.6Z', 'skyLight'),
  fill('M55 13Q54.6 21 45 30L43.4 34L42.6 30Z', 'sky'),
  line('M41.6 35L53.4 15.4M46.6 26.6L50 26M48.6 23L52 21.6M45.6 24L45.4 20.6', 'skyDark', 1),
  outline('M19.6 17H26.4V22.4L30.6 29.4Q31.4 35 27 37H19Q14.6 35 15.4 29.4L19.6 22.4Z', 3),
  fill('M19.6 17H26.4V22.4L30.6 29.4Q31.4 35 27 37H19Q14.6 35 15.4 29.4L19.6 22.4Z', 'steelLight'),
  fill('M17.4 27H28.8L30.6 29.6Q31 35 27 37H19Q14.6 35 15.4 29.6Z', 'leaf'),
  fill('M17.4 27H24Q19 31 20.4 37H19Q14.6 35 15.4 29.6Z', 'leafLight'),
  fill('M27 27H28.8L30.6 29.6Q31 35 27 37H24.6Q28.6 32 27 27Z', 'leafMid'),
  dots([[22.4, 30], [25, 32.4], [23, 24.4], [21.6, 34]], 'white', 1.5),
  line('M21 19V23L18 28', 'white', 1.1),
  fill('M19 13.6H27V18H19Z', 'void'),
  fill('M20 14.4H26V17.4H20Z', 'wood'),
  fill('M20 14.4H22V17.4H20Z', 'woodLight'),
  ...coins([[16, 36], [34, 34.4], [48, 35.4], [28, 36.6]]),
  outline('M33 36L36 31.6H42L45 36L39 42Z', 2.4),
  fill('M33 36L36 31.6H42L45 36L39 42Z', 'mana'),
  fill('M33 36L36 31.6H39.6L37 36L39 42Z', 'manaLight'),
  // Il bordo davanti copre i piedi del tesoro
  ...block,
  fill('M8 37.4H56V40.6H8Z', 'boneLight'),
  line('M9 38H54', 'white', 1),
  // La chiave pende dal segnalibro
  line('M38 38Q40 44 37.4 47', 'void', 4),
  line('M38 38Q40 44 37.4 47', 'mana', 2.2),
  outline(`${disc(37, 48.6, 2.6)}M36 51H38V59H36ZM38 55H41V58H38Z`, 2.6),
  fill('M36 50H38V59H36ZM38 54.6H40.4V56H38ZM38 57.2H41V58.8H38Z', 'gold'),
  line('M35 48.6A2 2 0 1 1 39 48.6A2 2 0 1 1 35 48.6', 'gold', 1.6),
  line('M35.2 47.6L36.4 46.6', 'white', 0.9),
  // Un topo di biblioteca: questo capitolo l'ha digerito
  outline('M44 59.6Q43 53 49 52Q54 51.6 58.4 57.4L56 59.6ZM49 52Q48 48.6 50.6 48.6Q53 49 52.4 52.4Z', 2.4),
  fill('M44 59.6Q43 53 49 52Q54 51.6 58.4 57.4L56 59.6Z', 'steel'),
  fill('M44 59.6Q43 53 49 52Q46.6 55 47.4 59.6Z', 'steelLight'),
  fill('M49 52.4Q48 48.6 50.6 48.6Q53 49 52.4 52.6Z', 'bloodLight'),
  dots([[54, 55.4]], 'void', 1.7),
  dots([[58.2, 57.4]], 'blood', 1.6),
  line('M44.4 59Q40 60 41 55.6', 'bloodLight', 1.2),
]);

export const TOME: ChestArt = { closed, open };
