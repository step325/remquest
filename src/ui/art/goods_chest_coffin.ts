/** La bara: chiusa in piedi fra i ceri, aperta col padrone di casa che offre. */

import { art, type Shape } from './art';
import type { ChestArt } from './goods_chests';
import { disc, fill, line, outline } from './props_base';
import { coins, dots } from './props_chest';

const BOX = 'M23 5H41L50 19L43 55H21L14 19Z';
const SLAB = 'M6 53H58L60 60H4Z';

/** Il gradino di pietra: la bara e' stretta, l'ingombro dello scrigno no */
const slab: readonly Shape[] = [
  fill(SLAB, 'steelMid'),
  fill('M6 53H58L58.5 55.4H5.4Z', 'steelLight'),
  fill('M44 55.4H58.5L60 60H46Z', 'steelDark'),
  line('M17 56L16 59.4M31 56V59.4M45 56L46 59.4M9 57.4H12M22 58.4H26M36 57.6H39', 'steelDark', 1.1),
  fill('M4.6 58Q8 54.6 12 56Q14 58.6 11 60H4Z', 'leafMid'),
  dots([[7, 57.4], [9.6, 58.4]], 'leaf', 1.3),
];

/** Un cero mezzo sciolto; `x` e' il centro, `top` dove comincia la cera */
const candle = (x: number, top: number): readonly Shape[] => [
  outline(`M${x - 2.6} ${top}H${x + 2.6}V53H${x - 2.6}ZM${x} ${top - 9.4}L${x + 2.6} ${top - 4}L${x} ${top - 1.4}L${x - 2.6} ${top - 4}Z`, 3),
  fill(`M${x - 2.6} ${top}H${x + 2.6}V53H${x - 2.6}Z`, 'bone'),
  fill(`M${x - 2.6} ${top}H${x - 0.6}V53H${x - 2.6}Z`, 'boneLight'),
  fill(`M${x + 1.2} ${top}H${x + 2.6}V53H${x + 1.2}Z`, 'boneDark'),
  line(`M${x - 2} ${top + 0.6}V${top + 5}M${x + 1.6} ${top + 0.6}V${top + 8}`, 'white', 1.7),
  fill(`M${x - 4.4} 51H${x + 4.4}L${x + 3} 54H${x - 3}Z`, 'goldMid'),
  line(`M${x - 3.6} 51.6H${x + 2}`, 'goldLight', 1),
  fill(`M${x} ${top - 9.4}L${x + 2.6} ${top - 4}L${x} ${top - 1}L${x - 2.6} ${top - 4}Z`, 'flame'),
  fill(`M${x} ${top - 6}L${x + 1.3} ${top - 3.4}L${x} ${top - 1.4}L${x - 1.3} ${top - 3.4}Z`, 'goldLight'),
];

const SKULL = 'M27 14Q27 8.6 32 8.6Q37 8.6 37 14L36 17.4H34.8V19.6H29.2V17.4H28Z';

const closed = art([
  outline(BOX + SLAB),
  ...slab,
  fill(BOX, 'woodMid'),
  fill('M23 5H41L43 8.2H21Z', 'woodLight'),
  fill('M23 5L14 19L21 55H24.4L17.8 19.4L25.4 8Z', 'wood'),
  fill('M41 5L50 19L43 55H39.6L46.2 19.4L38.6 8Z', 'woodDark'),
  line('M22.6 6.6L15.4 19L20 43', 'woodLight', 1.2),
  // Il pannello incassato, con le assi e i nodi
  fill('M25.4 8H38.6L46.2 19.4L39.6 52H24.4L17.8 19.4Z', 'void'),
  fill('M26 9.4H38L44.8 19.6L38.6 50.8H25.4L19.2 19.6Z', 'wood'),
  fill('M34 9.4H38L44.8 19.6L38.6 50.8H33Z', 'woodMid'),
  fill('M38 9.4L44.8 19.6L38.6 50.8H36.6L41.6 20Z', 'woodDark', 0.7),
  line('M26.4 23.4L28 50M36.4 24L35.4 50M23.6 26L24.6 31M39.6 27L38.6 33M30.4 38V44M32.6 46V50M24.8 38L25.6 43', 'woodDark', 1),
  line('M20.6 19.8L26.6 10.8H36', 'woodLight', 1),
  // Croce d'argento e teschio in rilievo
  outline('M30 18H34V25H41V29H34V45H30V29H23V25H30Z', 2.4),
  fill('M30 18H34V25H41V29H34V45H30V29H23V25H30Z', 'steel'),
  fill('M30 18H31.6V26.4H40.8V25H41V25H34V18H30V25H23V29H24.4V26.4H31.6V44.8H30Z', 'steelLight'),
  fill('M34 29H41V27.6H35V29V45H33V29Z', 'steelMid'),
  fill('M32 24.6L34.4 27L32 29.4L29.6 27Z', 'blood'),
  fill('M32 24.6V29.4L29.6 27Z', 'bloodLight'),
  outline(SKULL, 2.4),
  fill(SKULL, 'bone'),
  fill('M27 14Q27 8.6 32 8.6Q30 10 29.4 13L29.2 17.4H28Z', 'boneLight'),
  fill(`${disc(30, 13.8, 1.4)}${disc(34, 13.8, 1.4)}M32 15L33 17H31Z`, 'void'),
  // Chiodi: uno e' uscito a meta', da dentro
  dots([[22.6, 13.8], [17.2, 20.4], [19.4, 32], [21.4, 43], [41.4, 13.8], [44.6, 32], [42.6, 43]], 'goldDark', 2.6),
  dots([[22.3, 13.4], [16.9, 20], [19.1, 31.6], [21.1, 42.6], [41.1, 13.4], [44.3, 31.6], [42.3, 42.6]], 'goldLight', 1.2),
  line('M46.8 20.4L51.6 18', 'void', 3.2),
  line('M46.8 20.4L51 18.3', 'steelLight', 1.3),
  // Graffi, e quattro dita che cercano l'uscita
  line('M27 33L25.6 37M28.4 33.4L27.2 37.4', 'boneDark', 0.9),
  outline('M39.6 36.4H46M39.4 39H46.4M39 41.6H45.4', 3.6),
  line('M41 36.4H45.4M40.8 39H45.8M40.4 41.6H44.8', 'boneLight', 1.7),
  line('M43 35.6V37M43 38.2V39.8M42.6 40.8V42.4', 'boneDark', 0.8),
  // Ragnatela nell'angolo e ragno
  line('M23 52L14 40M23 52L9 46M11.6 43.6Q14.6 44.6 14.8 48.4M15.4 42Q18 44.6 18 50', 'steelLight', 0.8),
  ...candle(10, 37),
  ...candle(54, 30),
]);

const LID = 'M44 9L56 7L62 20L59 54H45L42 22Z';

const open = art([
  outline(BOX + SLAB + LID),
  ...slab,
  // Il coperchio appoggiato di fianco
  fill(LID, 'woodMid'),
  fill('M56 7L62 20L59 54H55.4L58.4 21L53.6 8Z', 'woodDark'),
  line('M50 10L51 52M54 24L53.4 50M52.6 30V36', 'woodDark', 1),
  line('M57 8.6L60.4 20', 'woodLight', 1.1),
  line('M55.4 22V38M52.4 27H58.4', 'void', 4),
  line('M55.4 22V38M52.4 27H58.4', 'steelLight', 1.8),
  // La cassa e il velluto capitonne'
  fill(BOX, 'wood'),
  fill('M23 5L14 19L21 55H24L17 19.4L25 7.4H41L39 5Z', 'woodLight'),
  fill('M41 5L50 19L43 55H40L47 19.4L39 7.4Z', 'woodDark'),
  fill('M25 8H39L46.6 19.4L40 55H24L17.4 19.4Z', 'bloodDark'),
  fill('M26 10H36L30 22L27 52H25L19.4 19.8Z', 'blood'),
  fill('M36 10H38L44.6 19.8L39 52H27L30 22Z', 'bloodMid'),
  line('M26 10L42 30M22 15L41.4 40M38 10L22 30M42 16L23.4 40', 'bloodDark', 1.1),
  dots([[32, 16.6], [26, 21], [38, 21], [21.6, 26], [42.4, 26]], 'gold', 1.6),
  line('M26.6 9.4L19.4 19.4L20.8 28', 'bloodLight', 1.2),
  // Il padrone di casa: costole, spalle, cilindro
  outline('M25 32Q32 28 39 32L38 44H26Z', 2.6),
  line('M26 32.4Q32 29.4 38 32.4M27 36Q32 33.4 37 36M27.6 39.4Q32 37 36.4 39.4M32 30V42', 'bone', 1.9),
  line('M26.6 32Q29 30.6 31.4 30.4M27.4 35.6L30 34.6', 'white', 0.9),
  outline('M25.6 20Q25.6 13.6 32 13.6Q38.4 13.6 38.4 20L37 24.4H35.6V28.4H28.4V24.4H27Z', 3),
  fill('M25.6 20Q25.6 13.6 32 13.6Q38.4 13.6 38.4 20L37 24.4H35.6V28.4H28.4V24.4H27Z', 'bone'),
  fill('M25.6 20Q25.6 13.6 32 13.6Q29 15.6 28.6 20L29.6 28.4H28.4V24.4H27Z', 'boneLight'),
  fill('M35.6 14.6Q38.4 16 38.4 20L37 24.4H35.6V28.4H34Q36.6 20 35.6 14.6Z', 'boneDark'),
  fill(`${disc(29.4, 20.4, 1.9)}${disc(34.8, 20.4, 1.9)}M32 22L33.2 24H30.8Z`, 'void'),
  dots([[29, 19.9], [34.4, 19.9]], 'leafLight', 1.3),
  line('M30 26V28M32 26V28M34 26V28M29 25.6H35', 'void', 0.9),
  outline('M23.6 13.4L40 11.6M27 12.4L26.4 3.6L36.4 2.6L37.4 11.6Z', 3.6),
  fill('M27 12.4L26.4 3.6L36.4 2.6L37.4 11.6Z', 'night'),
  fill('M27 12.4L26.4 3.6L29.4 3.3L30 12Z', 'steelMid'),
  line('M27.2 10.6L37 9.6', 'blood', 1.8),
  line('M23.8 13.2L39.8 11.5', 'steelDark', 2),
  line('M24.4 12.6L30 12', 'steel', 0.9),
  // Il tesoro di una vita, e la mano che ne porge una moneta
  fill('M18.6 44Q32 34 45.4 44L43 55H21Z', 'goldMid'),
  ...coins([[24, 43], [31, 41], [38, 43], [21, 48], [28, 47], [36, 47.4], [43, 48]]),
  outline('M31 48L34 45H39L42 48L36.4 54Z', 2.2),
  fill('M31 48L34 45H39L42 48L36.4 54Z', 'mana'),
  fill('M31 48L34 45H36.6L35 48L36.4 54Z', 'manaLight'),
  line('M26.4 33L16.6 38L12.6 30', 'void', 4.6),
  line('M26.4 33L16.6 38L12.6 30', 'boneLight', 2),
  outline('M9.6 29.6L10 25.6M12 29L12.6 24.6M14.4 29.6L15.4 26M10 30H14.6', 3),
  line('M9.6 29.6L10 25.6M12 29L12.6 24.6M14.4 29.6L15.4 26M10 30H14.6', 'boneLight', 1.5),
  outline(disc(12, 21.4, 3.6), 2.4),
  fill(disc(12, 21.4, 3.6), 'gold'),
  line('M10 20.4Q10.8 19 12.4 19', 'white', 1.1),
  // Quello che trabocca sul gradino
  fill('M21 52H43L42.4 55H21.6Z', 'wood'),
  line('M21.4 52.4H42', 'woodLight', 1.1),
  ...coins([[17, 56], [47, 56], [53, 57.4], [10.6, 57.4]]),
]);

export const COFFIN: ChestArt = { closed, open };
