/** Il pacco regalo: incartato bene da chiuso, da aperto scappa l'orsacchiotto. */

import { art, type Shape } from './art';
import type { ChestArt } from './goods_chests';
import { disc, fill, line, outline } from './props_base';
import { coins, dots } from './props_chest';

const BOX = 'M8 32H56L54 60H10Z';
const STAR = (x: number, y: number) =>
  `M${x} ${y - 3}L${x + 1} ${y - 1}L${x + 3} ${y}L${x + 1} ${y + 1}L${x} ${y + 3}L${x - 1} ${y + 1}L${x - 3} ${y}L${x - 1} ${y - 1}Z`;

const box: readonly Shape[] = [
  fill(BOX, 'manaMid'),
  fill('M8 32H30L28 60H10Z', 'mana'),
  fill('M45 32H56L54 60H44Z', 'manaDark'),
  // Carta a stelle, con le righe che seguono la piega
  line('M12 39L25 32.6M11.6 49L26 41.6M12.4 58L26 51', 'manaMid', 1.3),
  line('M40 56L52.6 49M40 46L54 39M43 60L52 55.4', 'manaDark', 1.3),
  fill(`${STAR(16, 43)}${STAR(21.6, 53.4)}${STAR(48.4, 53)}`, 'goldLight'),
  fill(`${STAR(43, 41.6)}${STAR(50.6, 43)}`, 'gold'),
  dots([[21, 38], [13.6, 53], [22, 46.6], [45, 48], [51, 36.6], [42, 58]], 'manaLight', 1.5),
  line('M9.4 33L11.2 58.6', 'manaLight', 1.3),
  // Un angolo di carta che si e' strappato: sotto c'e' il cartone
  fill('M54 60L55 47L51 50L52 53L48.6 55L49 60Z', 'void'),
  fill('M54 60L54.7 49.6L52.4 51.2L53.2 54L50 56L50.2 60Z', 'wood'),
  line('M51.6 57V59.6M53 55.6V59.6', 'woodDark', 0.8),
  // Nastro
  fill('M26 32H38V60H26Z', 'void', 0.45),
  fill('M27 32H37V60H27Z', 'gold'),
  fill('M27 32H30V60H27Z', 'goldLight'),
  fill('M34.4 32H37V60H34.4Z', 'goldMid'),
  line('M32.2 34V41M32.2 45V50M32.2 54V59', 'goldMid', 1),
];

/** Il biglietto: il nome del destinatario e' l'unica cosa che manca */
const tag: readonly Shape[] = [
  line('M36 36Q42 36 43 41', 'void', 2.8),
  line('M36 36Q42 36 43 41', 'boneLight', 1.1),
  outline('M41 42L44 39.4L52.4 43.4L49 51.6L39.6 47.2Z', 2.6),
  fill('M41 42L44 39.4L52.4 43.4L49 51.6L39.6 47.2Z', 'boneLight'),
  fill('M52.4 43.4L49 51.6L39.6 47.2L40 45.4L48 49Z', 'bone'),
  fill(disc(43.4, 42, 0.9), 'void'),
  fill('M45.6 47.4Q43.6 44.6 45.4 44.2Q46.4 44.2 46.6 45.2Q47.6 44.6 48.2 45.4Q48.8 46.8 45.6 47.4Z', 'blood'),
];

const LID = 'M4 24H60V35H4Z';
const LOOPS = 'M31 21Q17 24 11 18Q8 11 14 7Q23 5 31 18ZM33 21Q47 24 53 18Q56 11 50 7Q41 5 33 18Z';
const TAILS = 'M29 19L18 29L22 31.6L20 35L33 23ZM35 19L46 29L42 31.6L45 35L31 23Z';

const bow: readonly Shape[] = [
  outline(TAILS, 3.4),
  fill(TAILS, 'goldMid'),
  fill('M29 19L18 29L20 30.2L31 21.6Z', 'gold'),
  outline(LOOPS, 3.4),
  fill(LOOPS, 'gold'),
  fill('M31 18Q23 5 14 7Q8 11 11 18Q11 11 17 10Q24 10 31 18ZM33 18Q41 5 50 7Q46 8 42 11Q37 14 33 18Z', 'goldLight'),
  fill('M31 21Q17 24 11 18Q17 20 22 17.6L31 18.6ZM33 21Q47 24 53 18Q54.6 14 53 10Q50 17 43 17.6L33 18.6Z', 'goldMid'),
  fill('M28 18Q20 11 16 13.4Q14 17 28 18ZM36 18Q44 11 48 13.4Q50 17 36 18Z', 'goldDark'),
  line('M24 9.6L27.6 14M20 8.6L22.6 11M40 9.6L36.4 14M44 8.6L41.4 11', 'goldMid', 1),
  outline('M28 15.6L32 14L36 15.6V22.6L32 24L28 22.6Z', 3),
  fill('M28 15.6L32 14L36 15.6V22.6L32 24L28 22.6Z', 'gold'),
  fill('M28 15.6L32 14L32.4 16L30 22.8L28 22.6Z', 'goldLight'),
  line('M33 16L32.6 22', 'goldDark', 1),
];

const closed = art([
  outline(BOX + LID),
  ...box,
  fill('M8 32H56L55.6 38H8.4Z', 'void', 0.4),
  fill(LID, 'manaMid'),
  fill('M4 24H34V35H4Z', 'mana'),
  fill('M50 24H60V35H50Z', 'manaDark'),
  fill('M4 24H60V26H4Z', 'manaLight'),
  fill(`${STAR(12, 30.6)}${STAR(54, 30.4)}`, 'goldLight'),
  dots([[19, 29], [23, 33], [7, 33], [47, 29], [43, 33]], 'manaLight', 1.4),
  line('M4.6 34.4H59.4', 'manaDark', 1.2),
  fill('M26 24H38V35H26Z', 'goldMid'),
  fill('M26 24H35V35H26Z', 'gold'),
  fill('M26 24H29V35H26Z', 'goldLight'),
  ...bow,
  ...tag,
  // Impronta: qualcuno ha gia' provato a sentire cosa c'e' dentro
  line('M13 57L14.6 55M15.4 58L16.6 55.6M17.8 58L18.4 55.8', 'manaDark', 1.3),
  dots([[62, 15], [3.4, 13]], 'white', 1.4),
]);

const FLY_LID = 'M40 9L61 21L56.6 30L36 18Z';
const HEAD = 'M20 23Q20 12 31 12Q42 12 42 23Q42 33 31 33Q20 33 20 23Z';
const EARS = disc(21.6, 13.6, 4.8) + disc(40.4, 13.6, 4.8);
const BODY = 'M20 34Q31 28 42 34V44H20Z';

const bear: readonly Shape[] = [
  outline(EARS + HEAD + BODY, 3.6),
  fill(EARS, 'wood'),
  fill(`${disc(21.6, 13.8, 2.6)}${disc(40.4, 13.8, 2.6)}`, 'bloodLight'),
  fill(BODY, 'wood'),
  fill(HEAD, 'wood'),
  fill('M20 23Q20 12 31 12Q25 15 23.6 21Q23 28 27 32.4Q20 31 20 23Z', 'woodLight'),
  fill('M37 13.4Q42 16 42 23Q42 33 31 33Q38 29 39 23Q39 18 37 13.4Z', 'woodMid'),
  // Ciuffi e la cucitura in mezzo alla fronte
  line('M31 12.6V17M29.8 14H32.2M29.8 16H32.2', 'woodDark', 1),
  line('M22 27L20.8 28M22.6 29.6L21.8 31M40 27.4L41.2 28.4M25 15L24 14.4', 'woodDark', 1),
  fill('M26 27Q26 23.6 31 23.6Q36 23.6 36 27Q36 31.4 31 31.4Q26 31.4 26 27Z', 'boneLight'),
  fill('M29 24.8H33L31 27.4Z', 'void'),
  line('M31 27V28.6M28.6 28.6Q31 31 33.4 28.6', 'void', 1.1),
  // Un occhio e' un bottone di un altro colore
  fill(disc(26, 21.4, 2), 'void'),
  fill(disc(25.4, 20.7, 0.8), 'white'),
  fill(disc(36, 21.4, 2.5), 'void'),
  fill(disc(36, 21.4, 1.9), 'sky'),
  line('M35.2 20.6L36.8 22.2M36.8 20.6L35.2 22.2', 'skyDark', 0.8),
  fill('M31 35L25.6 32.4V38ZM31 35L36.4 32.4V38Z', 'blood'),
  fill('M31 35L25.6 32.4V34.6Z', 'bloodLight'),
  fill(disc(31, 35.2, 1.5), 'bloodMid'),
];

const open = art([
  outline(BOX),
  // Il coperchio salta via, col fiocco ancora attaccato
  outline(`${FLY_LID}M47 13Q44 6 48 3Q53 4 52 13ZM53 15Q57 7 62 8.6Q63 14 56 17Z`, 3.6),
  fill('M47 13Q44 6 48 3Q53 4 52 13ZM53 15Q57 7 62 8.6Q63 14 56 17Z', 'gold'),
  fill('M48.6 11.6Q47 7 48.6 5.4Q51 7 50.6 12.4ZM55 14.6Q58 10.4 60.4 10.6Q60 13.6 56.4 15.4Z', 'goldDark'),
  fill(FLY_LID, 'mana'),
  fill('M61 21L56.6 30L36 18L37.4 15.4Z', 'manaMid'),
  line('M40.4 10L60 21.2', 'manaLight', 1.3),
  fill('M48.4 13.8L53.4 16.6L49 25.6L44 22.6Z', 'gold'),
  fill('M48.4 13.8L50 14.7L45.6 23.6L44 22.6Z', 'goldLight'),
  dots([[42.6, 14.6], [40.6, 18], [57, 22], [55, 26]], 'goldLight', 1.5),
  // Bastoncino di zucchero e girandola, dietro all'orso
  line('M13 36L8.6 17Q7.4 10.6 12.4 9.6Q17 9.4 17.6 14', 'void', 7),
  line('M13 36L8.6 17Q7.4 10.6 12.4 9.6Q17 9.4 17.6 14', 'white', 3.8),
  line('M10.6 32L14.2 30M9.4 26.6L13 24.8M8 21.2L11.8 19.4M7 15.2L10.4 15M9.6 9.6L12 12.2M15 8.8L14.6 12.2', 'blood', 1.9),
  outline('M9 34L12 29H50L54 34Z', 3),
  fill('M9 34L12 29H50L54 34Z', 'manaDark'),
  ...bear,
  ...coins([[13, 28], [50, 28]]),
  // Carta velina
  outline('M7 35L6 27L13 31L18 26L22.6 33V35ZM39.4 35V33L44 26L50 31L57.6 26.6L57 35Z', 2.6),
  fill('M7 35L6 27L13 31L18 26L22.6 33V35ZM39.4 35V33L44 26L50 31L57.6 26.6L57 35Z', 'skyLight'),
  fill('M13 31L18 26L22.6 33V35H12ZM39.4 33L44 26L50 31V35H39.4Z', 'sky'),
  line('M7.6 29L9 32M18 27.6L16.6 31.6M44 27.6L45.6 31.6M56 29L54.4 32', 'white', 1),
  // Le zampe sul bordo
  ...box,
  line('M8.6 33H55.4', 'manaLight', 1.4),
  outline('M18 40Q18 35.4 22 35.4Q26 35.4 26 40Q26 43.4 22 43.4Q18 43.4 18 40ZM36 40Q36 35.4 40 35.4Q44 35.4 44 40Q44 43.4 40 43.4Q36 43.4 36 40Z', 3),
  fill('M18 40Q18 35.4 22 35.4Q26 35.4 26 40Q26 43.4 22 43.4Q18 43.4 18 40ZM36 40Q36 35.4 40 35.4Q44 35.4 44 40Q44 43.4 40 43.4Q36 43.4 36 40Z', 'wood'),
  fill('M18 40Q18 35.4 22 35.4L20 42.8Q18 42 18 40ZM36 40Q36 35.4 40 35.4L38 42.8Q36 42 36 40Z', 'woodLight'),
  line('M21 41V42.6M23.4 41V42.6M39 41V42.6M41.4 41V42.6', 'woodDark', 1),
  // Coriandoli fermi a mezz'aria e un nastro slacciato
  line('M4 27L6 25.4M24 6L25.6 4M34 5.6L36 7M60 36L61.6 38', 'blood', 1.9),
  line('M3 34L4.6 36M29 8L30.6 6.6M17.6 4L19 5.4', 'leaf', 1.9),
  line('M4 6L5.6 7.6M61 42.4L62 44M38 3L39 1.6', 'sky', 1.9),
  line('M32 60Q38 55 44 59Q50 61.6 58 57.6', 'void', 4.4),
  line('M32 60Q38 55 44 59Q50 61.6 58 57.6', 'gold', 2.2),
]);

export const PRESENT: ChestArt = { closed, open };
