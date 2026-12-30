/** Gli arredi poveri appesi al muro: c'erano gia' quando sei arrivato. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const SHEET = 'M9 10L31 8L55 11L56 30L53 53L46 58L25 56L8 57L10 33Z';

/** Una mappa disegnata a mano, tenuta su da un pugnale e da un chiodo solo */
export const START_WALL: Art = art([
  outline(SHEET),
  fill(SHEET, 'bone'),
  fill('M9 10L31 8L55 11L55.2 14L31 11.4L11.4 13L11.8 33L10 56.8L8 57L10 33Z', 'boneLight'),
  fill('M56 30L53 53L46 58L25 56L25.2 53.4L45 55L50.4 50.6L53 30Z', 'boneDark'),
  // Pieghe del foglio, che e' stato in tasca a lungo
  line('M32 9V56M10 33L55 30', 'boneDark', 1),
  fill('M32 11.6L53 13L53.2 30L32 31.6Z', 'boneLight', 0.45),
  fill('M12 35L32 33V53.4L12 54.4Z', 'boneDark', 0.35),
  // Macchia di tisana
  line(disc(45, 46, 5.4), 'wood', 1.2),
  fill(disc(45, 46, 4.4), 'wood', 0.25),
  // Costa e onde
  fill('M12 14L22 13L25 18L21 23L24 28L17 31L12 30Z', 'sky', 0.6),
  line('M14 18Q15.5 16.6 17 18T20 18M13.6 24Q15 22.6 16.6 24T19.4 24', 'skyDark', 1.2),
  line('M22 13L25 18L21 23L24 28L17 31', 'skyDark', 1.2),
  // Monti
  fill('M34 27L39 17L42 22L45 16L51 27Z', 'steelMid'),
  fill('M39 17L42 22L41 27H34ZM45 16L47 27H43L42.6 21Z', 'steel'),
  fill('M39 17L40.6 19.8L39 21L37.2 20.4ZM45 16L47.2 20L45 20.6L43.4 19.6Z', 'white'),
  line('M34 27L39 17L42 22L45 16L51 27', 'woodDark', 1.2),
  // Bosco
  fill('M14 47L18 37L22 47ZM20 50L24.4 39L29 50Z', 'leafMid'),
  fill('M18 37L22 47H18ZM24.4 39L29 50H24.4Z', 'leafDark'),
  line('M18 47V50M24.4 50V53', 'woodDark', 1.4),
  // Il sentiero, e la croce che nessuno ha ancora raggiunto
  line('M27 29L28.4 30.6M31 33L32.4 35M34 38L35.4 40M37.6 42.4L39.4 43.4', 'bloodMid', 1.6),
  line('M42.4 43.4L47.6 48.6M47.6 43.4L42.4 48.6', 'blood', 2.4),
  // Il castello in alto e la bestia nel mare: li ha fatti un bambino
  line('M29 24V20H31V22H32.6V20H34.6V24Z', 'manaDark', 1.2),
  line('M13.6 28Q15 25.4 16.4 28T19 27.6', 'leafDark', 1.4),
  // Angolo strappato e orecchia
  fill('M46 58L47 52L53 53Z', 'boneLight'),
  line('M46 58L47 52L53 53', 'woodMid', 1),
  // Il chiodo
  fill(disc(12.6, 13.4, 2.4), 'void'),
  fill(disc(12.4, 13, 1.5), 'steelLight'),
  // Il pugnale piantato
  fill('M49.6 14.4L54.6 20L52 19.4Z', 'boneDark'),
  line('M50 14L58 4', 'void', 5.4),
  line('M46.4 9.6L54.6 16.6', 'void', 5),
  line('M51 12.8L57.6 4.6', 'woodMid', 3),
  line('M51 11.6L56.6 4.6', 'woodLight', 1.1),
  line('M52.6 9.4L54.6 11M54.6 7L56.4 8.6', 'woodDark', 1),
  line('M47 10L54 16', 'goldMid', 2.4),
  line('M46.8 9.6L50 12.2', 'goldLight', 1.1),
  fill(disc(58.4, 3.6, 2), 'gold'),
]);

const FRAME = 'M14 6H50V54H14Z';

/** Quattro vetri piccoli, uno incrinato e uno rattoppato con un'asse */
export const START_WINDOW: Art = art([
  outline('M3 10L14 6H50L61 10V52L50 54H56V60H8V54H14L3 52Z', 3.6),
  // Il fuori: cielo, collina, un lumino lontano
  fill(FRAME, 'skyMid'),
  fill('M17 9H47V26H17Z', 'sky'),
  fill('M17 9H47V15L36 17L26 14L17 18Z', 'skyLight'),
  fill('M20 22H24L26 19.4H31L33 22H36V24.4H20Z', 'white'),
  fill('M36 14H39L41 12.4H45V15.6H36Z', 'white', 0.8),
  fill('M17 40L25 32L33 37L41 30L47 35V51H17Z', 'leafMid'),
  fill('M17 44L27 38L37 44L47 39V51H17Z', 'leafDark'),
  fill('M25 32L33 37L30 39L23 37L17 42V40Z', 'leaf'),
  fill('M37.6 33V28L40 25.4L42.4 28V33Z', 'steelDark'),
  fill('M39 28.4H41V31H39Z', 'gold'),
  line('M30 51Q28 46 32 43T31 39', 'bone', 1.4),
  // Riflessi sul vetro
  fill('M18 26L30 11H34L18 31ZM35 49L47 34V38L38 49Z', 'white', 0.28),
  // Il vetro incrinato
  line('M46 12L41 17L43 20L38 24M41 17L37 16M43 20L46 22', 'white', 1),
  // L'asse inchiodata sul vetro che manca
  fill('M15 40L32 33L34 38L16 45.4Z', 'void'),
  fill('M16 41L31.6 34.4L32.8 37.4L16.6 44Z', 'wood'),
  line('M16.6 41.2L31.4 35', 'woodLight', 1),
  line('M20 41.4L25 39.2M27 38L30.6 36.6', 'woodDark', 1),
  fill(disc(18.8, 41.6, 1) + disc(30, 36.8, 1), 'steelLight'),
  // Telaio e crociera
  line('M15.6 7.6H48.4V52.4H15.6Z', 'void', 5),
  line('M32 8V52M16 28.6H48', 'void', 4.6),
  line('M15.6 7.6H48.4V52.4H15.6Z', 'woodMid', 3),
  line('M32 9V51.6M17 28.6H47.6', 'woodMid', 2.6),
  line('M15 52V7H48.6M31.2 10V27M31.2 31V50.6M18 27.9H30M34 27.9H46.6', 'woodLight', 1),
  // Imposte aperte
  fill('M3 10L13 6.6V53.4L3 52Z', 'woodMid'),
  fill('M51 6.6L61 10V52L51 53.4Z', 'wood'),
  line('M6.4 9V52.2M9.8 8V52.6M54.2 8V52.6M57.6 9V52.2', 'woodDark', 1),
  fill('M3 15L13 12.4V16.4L3 18.6ZM3 43L13 43.6V47.6L3 46.6ZM51 12.4L61 15V18.6L51 16.4ZM51 43.6L61 43V46.6L51 47.6Z', 'steelDark'),
  line('M4 15.4L12.4 13.2M52 13.2L60 15.4M4 43.6L12.4 44.2M52 44.2L60 43.6', 'steel', 0.9),
  fill('M7 24.4L9.4 22.4L9.6 25L11 27L8.4 29.4L5.4 27Z M56 24.4L58.4 27L56 29.6L53.6 27Z', 'woodDark'),
  line('M3.6 51V10.6L12 7.6', 'woodLight', 1),
  // Davanzale, con una chiocciola di passaggio
  fill('M8 54H56V60H8Z', 'woodMid'),
  fill('M8 54H56V56H8Z', 'woodLight'),
  line('M13 58.4H24M34 58H41M46 58.6H53', 'woodDark', 1),
  fill('M36 54.6L38 52H46L48 48.4L49.4 52L47.4 54.8Z', 'void'),
  line('M38 53.4H46.4L48 50.6', 'bone', 1.8),
  fill(disc(41.6, 49.6, 4), 'void'),
  fill(disc(41.6, 49.6, 3), 'flame'),
  line('M41.6 49.6A1.2 1.2 0 1 0 40.4 51', 'flameDark', 1),
]);

const PLANK = 'M4 40H60V46H4Z';

/** Un'asse appesa con due corde */
export const START_SHELF: Art = art([
  outline(PLANK),
  line('M8 41L32 7L56 41', 'void', 4),
  line('M8 41L32 7L56 41', 'bone', 2),
  line('M11.6 34.6L13.2 35.8M16.2 28L17.8 29.2M20.8 21.4L22.4 22.6M25.4 14.8L27 16M52.4 34.6L50.8 35.8M47.8 28L46.2 29.2M43.2 21.4L41.6 22.6M38.6 14.8L37 16', 'boneDark', 1.2),
  fill(disc(32, 6, 3.6), 'void'),
  fill(disc(32, 6, 2.4), 'steel'),
  fill(disc(31.4, 5.4, 1), 'steelLight'),
  // Tre libri, uno che si appoggia agli altri
  outline('M10 20H16V40H10ZM16 23H21V40H16ZM22.4 40L27 22L31.4 23.2L27.4 40Z', 3),
  fill('M10 20H16V40H10Z', 'blood'),
  fill('M10 20H11.8V40H10Z', 'bloodLight'),
  fill('M14.6 20H16V40H14.6Z', 'bloodDark'),
  fill('M10 23H16V24.6H10ZM10 35H16V36.6H10Z', 'gold'),
  fill('M16.8 23H21V40H16.8Z', 'skyMid'),
  fill('M16.8 23H18.2V40H16.8Z', 'sky'),
  line('M18.9 27V33', 'skyLight', 1.2),
  fill('M22.6 40L27 22L31.4 23.2L27.4 40Z', 'leafMid'),
  fill('M22.6 40L27 22L28.4 22.4L24 40Z', 'leaf'),
  line('M26.6 27L29.8 27.8M24.6 35.4L28 36.2', 'leafDark', 1.2),
  // Un barattolo di bottoni, che un giorno serviranno
  outline('M34 28H44V30L45 32V40H33V32L34 30Z', 3),
  fill('M34 30H44L45 32V40H33V32Z', 'skyLight', 0.75),
  fill('M34 34H44.6V39.4H33.6V34Z', 'skyMid'),
  fill(disc(36, 37.6, 1.5), 'gold'),
  fill(disc(39.4, 36.4, 1.5), 'bloodLight'),
  fill(disc(42.4, 38, 1.4), 'leafLight'),
  fill(disc(39, 38.8, 1.1), 'manaLight'),
  fill('M34 27H44V30H34Z', 'wood'),
  fill('M34 27H44V28.2H34Z', 'woodLight'),
  line('M35 32V38', 'white', 1.1),
  // La tazza sbeccata
  line('M55 32.6H57.4V37H55', 'void', 4.4),
  outline('M48 30H55V40H49.4L48 38.4Z', 3),
  line('M55 32.6H57.2V37H55', 'bone', 1.8),
  fill('M48 30H50.4L51.4 31.8L52.6 30H55V40H49.4L48 38.4Z', 'boneLight'),
  fill('M53 31V40H55V30Z', 'boneDark'),
  line('M48.4 34H54.6', 'blood', 1.4),
  // L'asse
  fill(PLANK, 'wood'),
  fill('M4 40H60V41.8H4Z', 'woodLight'),
  fill('M4 44.6H60V46H4Z', 'woodDark'),
  line('M12 43.4H22M27 43.2H33M40 43.6H52', 'woodMid', 1),
  fill(disc(8, 47.4, 2.8) + disc(56, 47.4, 2.8), 'void'),
  line('M8 39V47M56 39V47M8 48L6.6 51M8 48L9.4 51M56 48L54.6 51M56 48L57.4 51', 'void', 3.4),
  line('M8 39.6V47M56 39.6V47', 'boneLight', 1.8),
  line('M8 48L6.6 51M8 48L9.4 51M56 48L54.6 51M56 48L57.4 51', 'bone', 1.2),
  fill(disc(8, 47.4, 1.7) + disc(56, 47.4, 1.7), 'bone'),
  // Il ragno che ci abita sotto
  line('M37 46V54', 'steelLight', 0.8),
  line('M33.6 53L35 55.4L33.4 58.4M40.4 53L39 55.4L40.6 58.4M33 56H41', 'void', 1.2),
  fill(disc(37, 56, 2.6), 'manaDark'),
  fill(disc(36.4, 55.4, 1), 'mana'),
]);
