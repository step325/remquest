/** Scrivanie: dell'alchimista, dello studioso, della sala mappe. */

import { type Art, art } from './art';
import { both, box, fill, gon, line, outline } from './decor_kit';
import { MAPROOM } from './decor_desk_maps';

const TOP = 'M7 36L57 36L61 41L61 45L3 45L3 41Z';
const FLASK = 'M15.6 8L20.4 8L20.4 14L25 18L26 24L23 29L18 30.6L13 29L10 24L11 18L15.6 14Z';
const PIPE = 'M20 10.4H29L34.4 14.6V19';
const JAR = 'M31.4 19L37.4 19L37.4 24L42 33L40.6 37L28.2 37L26.8 33L31.4 24Z';
const SKULL = 'M46 25L49 22L54 22L57.4 25L57.6 30L55 32.6L54.4 35.4H48L47.6 32.6L45.6 30Z';

const SPILL = 'M19.4 39.4H33L34 41V46.4Q32.6 48.4 31.2 46.4V44Q30 42.6 28.8 44V45Q27.6 46.4 26.4 45V50.6Q24.8 53 23.2 50.6V43.6L20 42Z';

/** Banco d'alchimia: la macchia sul legno c'era gia'. Anche quella dopo */
const ALCHEMY: Art = art([
  line('void', 6, PIPE),
  outline(TOP, FLASK, JAR, SKULL, 'M49 14H54V23H49Z', both('M6 44L14 44L13 60L5 60Z'), box([10, 50, 44, 6])),
  // Sotto: ripiano, calderone, sacco di funghi
  fill('void', box([10, 44, 44, 14])),
  fill('woodMid', box([10, 53, 44, 3])),
  fill('woodLight', box([10, 53, 44, 0.9])),
  fill('steelMid', 'M17 46.4H29L28.4 50L26.4 53H19.6L17.6 50Z'),
  fill('steel', 'M17 46.4H22L21 53H19.6L17.6 50Z'),
  fill('steelLight', box([16, 45.6, 14, 1.4])),
  fill('leaf', 'M18 45.6L19 44.8H27L28 45.6Z'),
  fill('boneDark', 'M35 53L34 49L37 46.4H46L48.6 49L48 53Z'),
  fill('bone', 'M35 53L34 49L37 46.4H41L38.6 53Z'),
  fill('blood', 'M36 46.8L38.4 44.8L41 46.8ZM42 46.8L44.6 45L47 47.2Z'),
  fill('white', box([37.6, 45.8, 1, 0.8], [44, 46, 1, 0.8])),
  // Gambe
  fill('woodMid', both('M6 44L13.6 44L12.6 60L5 60Z')),
  fill('woodLight', 'M6 44H8.4L7 60H5ZM50.4 44H52.4L53.2 60H51.4Z'),
  fill('woodDark', 'M11.6 44H13.6L12.6 60H11ZM56.4 44H58L59 60H57.4Z'),
  line('woodDark', 0.8, 'M9.6 47L9 52M9.4 55V58M54.8 46.6L55.2 51M55.6 54L55.8 57'),
  // Piano
  fill('wood', 'M7 36L57 36L61 41L3 41Z'),
  fill('woodLight', 'M7 36L57 36L58 37.2L6 37.2Z'),
  line('woodMid', 0.8, 'M9 39H16M20 38.4H26M42 39.6H50M30 40H36'),
  fill('woodMid', box([3, 41, 58, 4])),
  fill('woodLight', box([3, 41, 58, 1])),
  fill('woodDark', box([3, 44, 58, 1])),
  line('woodDark', 0.8, 'M8 42.8H15M40 42.8H48M52 43H57'),
  // Fornello: treppiede e fiamma
  line('void', 2.6, 'M11 30L9 38M25 30L27 38M10.4 31H25.6'),
  line('steel', 1.3, 'M11 30.6L9 38M25 30.6L27 38M10.6 30.8H25.4'),
  fill('flame', 'M18 30L20.6 33L21.4 36L20 38.4H16L14.6 36L15.6 33.6L16.8 34.2Z'),
  fill('goldLight', 'M18 33L19.6 36L18.8 38H17.2L16.6 36Z'),
  // Pallone che bolle
  line('void', 1.6, FLASK),
  fill('skyDark', FLASK),
  fill('leafMid', 'M10.6 21H25.4L26 24L23 29L18 30.6L13 29L10 24Z'),
  fill('leaf', 'M10.6 21H25.4L25.6 22.4L20 28L15 29.8L13 29L10 24Z'),
  fill('leafLight', 'M10.6 21H25.4L25.6 22.4H10.4ZM14 25H16V27H14ZM19 23.6H20.4V25H19Z'),
  fill('leafLight', gon(17, 18.6, 1.1) + gon(20.4, 16.6, 0.8) + gon(22, 26, 0.9)),
  line('white', 1.2, 'M12.4 20.4L13 18.6L15.4 16.6'),
  fill('woodLight', 'M15 5.4H21L20.4 9.6H15.6Z'),
  fill('wood', 'M18 5.4H21L20.4 9.6H18Z'),
  // Serpentina di vetro
  line('skyMid', 3, PIPE),
  line('skyLight', 1, 'M21 9.6H29L34 13.6V17'),
  // Bottiglia che raccoglie
  line('void', 1.6, JAR),
  fill('skyDark', JAR),
  fill('manaMid', 'M29.6 28H39.4L42 33L40.6 37H28.2L26.8 33Z'),
  fill('mana', 'M29.6 28H39.4L40 29.2L33 33L30 37H28.2L26.8 33Z'),
  fill('manaLight', 'M29.6 28H39.4L39.8 29H29.2ZM33 31.6H34.6V33.2H33ZM36.6 33.6H38V35H36.6Z'),
  fill('manaLight', 'M34.4 21L35.4 23.4L34.4 24.6L33.4 23.4Z'),
  line('white', 1, 'M29.4 33L31.4 28.4'),
  // Teschio portacandela
  fill('bone', SKULL),
  fill('boneLight', 'M46 25L49 22L54 22L50 25L48.4 30L47.6 32.6L45.6 30Z'),
  fill('boneDark', 'M57.4 25L57.6 30L55 32.6L54.4 35.4H51.6L54 31Z'),
  fill('void', 'M47.6 27L50.4 27.6L50 30.4L47.8 29.8ZM52.4 27.6L55.4 27L55.2 29.8L52.8 30.4ZM51 31.4H52L52.4 32.6H50.6ZM49.4 34H50V35.6H49.4ZM51.2 34H51.8V35.6H51.2ZM53 34H53.6V35.6H53Z'),
  fill('ink', box([49.4, 15, 4.2, 8])),
  fill('steel', box([52.2, 16, 1.4, 7])),
  fill('ink', 'M48.6 21.6H54.4V24L53 26.4L52.2 23.6L50 24.4L48.6 23.4Z'),
  fill('void', 'M51.5 5.6L55 10.6L53.6 15.4H49.4L48 10.6Z'),
  fill('flame', 'M51.5 7.6L53.6 11L52.8 14H50.2L49.4 11Z'),
  fill('goldLight', 'M51.5 10.4L52.4 12.4L51.5 14L50.6 12.4Z'),
  // Colata verde giu' dal bordo
  line('void', 2.4, SPILL),
  fill('leaf', SPILL),
  fill('leafMid', 'M34 41V46.4Q32.6 48.4 31.6 47.2L32.4 41.4L28 41L26.4 45V50.6Q25.4 52.2 24.4 51.8L25 42L30 40L33 39.4Z'),
  line('leafLight', 0.9, 'M21 40.4H26M24 43V48M31.8 42V44'),
]);

const BOOKS = 'M8 30.4H22V37H8ZM9 25.4H21V30.4H9ZM7.4 20.6H20V25.4H7.4Z';
const OPEN = 'M25 31.6L31 30L35.6 31.6L40 30L46.4 31.6L48 39.4L41 38.2L35.8 40L30 38.2L23.4 39.4Z';

/** Scrivania da studioso: il cassetto non chiude dal secondo anno */
const SCHOLAR: Art = art([
  outline(TOP, box([5, 44, 18, 16], [41, 44, 18, 16], [22, 44, 20, 10]), BOOKS, OPEN, gon(14, 16.6, 4), 'M51.4 37L52 32L54 29.4H56.4L58 32L58.4 37Z', 'M38.6 17H43.4V30H38.6Z'),
  // Vano per le gambe, con i tentativi falliti
  fill('void', box([22, 44, 20, 17])),
  fill('woodDark', box([22, 44, 20, 4])),
  fill('boneLight', 'M26 59.6L25 56.6L27.4 54.4L30.4 55L31.6 57.6L30 59.6ZM33.4 59.6L33 57.6L35 56.4L37.4 57.4L37 59.6Z'),
  fill('boneDark', 'M28.4 59.6L30.6 57L31.6 57.6L30 59.6ZM35.8 59.6L36.4 57.6L37.4 57.4L37 59.6Z'),
  line('boneDark', 0.7, 'M26.6 57L28 57.4L28.6 55.8M34.4 57.4L35.4 58.4'),
  // Cassettiere
  fill('woodMid', box([5, 44, 17, 16], [42, 44, 17, 16])),
  fill('woodLight', box([5, 44, 1.4, 16], [42, 44, 1.4, 16])),
  fill('woodDark', box([20.6, 44, 1.4, 16], [57.6, 44, 1.4, 16], [5, 59, 17, 1], [42, 59, 17, 1])),
  fill('wood', box([7.4, 46.4, 12.2, 5.2], [7.4, 53.4, 12.2, 5], [44.4, 53.4, 12.2, 5])),
  fill('woodLight', box([7.4, 46.4, 12.2, 0.9], [7.4, 53.4, 12.2, 0.9], [44.4, 53.4, 12.2, 0.9])),
  line('woodDark', 0.8, 'M9 50.4H12M15 48.4H18.6M9 56.8H11.4M46 56.6H48.6M53 55.4H56'),
  // Il cassetto che non chiude
  fill('void', box([43, 44.8, 15.4, 9.2])),
  fill('boneLight', 'M45 47L46.4 43.6L50 44.6L49.6 48ZM50.6 47L52 44.6L56 45.4L55.6 48Z'),
  line('boneDark', 0.6, 'M46.8 45L49 45.6M52.6 45.8L55 46.4'),
  fill('wood', box([43.6, 47, 14, 5.8])),
  fill('woodLight', box([43.6, 47, 14, 1.1])),
  fill('woodDark', box([43.6, 51.8, 14, 1])),
  fill('gold', gon(13.5, 49.2, 1.3) + gon(13.5, 56, 1.3) + gon(50.5, 56, 1.3) + gon(50.6, 50, 1.4)),
  fill('goldLight', gon(13.1, 48.8, 0.6) + gon(13.1, 55.6, 0.6) + gon(50.1, 55.6, 0.6) + gon(50.2, 49.6, 0.6)),
  // Piano, col sottomano
  fill('wood', 'M7 36L57 36L61 41L3 41Z'),
  fill('woodLight', 'M7 36L57 36L58 37.2L6 37.2Z'),
  fill('leafDark', 'M21 37.2L50 37.2L52 40.6L19 40.6Z'),
  fill('leafMid', 'M21 37.2L36 37.2L30 40.6L19 40.6Z'),
  fill('woodMid', box([3, 41, 58, 4])),
  fill('woodLight', box([3, 41, 58, 1])),
  fill('woodDark', box([3, 44, 58, 1])),
  line('woodDark', 0.8, 'M8 42.9H16M24 42.9H29M46 42.9H56'),
  line('woodDark', 0.7, 'M33.6 42V43.8M34.6 42V43.8M35.6 42V43.8M33 43.6L36.4 42.2'),
  // Pila di libri con la mela
  line('void', 1.6, BOOKS),
  fill('skyMid', box([8, 31, 14, 6])),
  fill('blood', box([9, 26, 12, 4.8])),
  fill('leafMid', box([7.4, 21.2, 12.6, 4.4])),
  fill('sky', box([8, 31, 14, 1.2])),
  fill('bloodLight', box([9, 26, 12, 1])),
  fill('leaf', box([7.4, 21.2, 12.6, 1])),
  fill('boneLight', box([18.6, 32.4, 3.4, 3.2], [17.8, 27.2, 3.2, 2.4], [16.8, 22.4, 3.2, 2.2])),
  line('gold', 1, 'M10.6 31.6V36.4M16 31.6V36.4M11.4 26.4V30.2M9.8 21.6V25M14.6 21.6V25'),
  line('void', 1, 'M7.4 25.8H20.4M8.4 30.8H22'),
  fill('blood', gon(14, 17, 3.8)),
  fill('bloodMid', 'M17.6 15.6L17.6 18.4L15.4 20.6L12.6 20.4L15.6 18.6Z'),
  fill('white', 'M11.4 15.6L12.8 14.4L13.4 15.2L12 16.6Z'),
  line('woodDark', 1.2, 'M14 13.8L14.8 11.4'),
  fill('leaf', 'M14.8 12.4L18.4 10.6L17.4 13.4Z'),
  fill('boneLight', 'M17.8 14.6L15.8 15.6L15.8 17.6L17.8 18.8Z'),
  // Candela consumata a meta'
  fill('ink', box([39, 19, 4, 12])),
  fill('steel', box([41.8, 20, 1.2, 11])),
  fill('ink', 'M38 19.4H44V22L43 24.6L42.2 21.8L40 23.6L38.6 21.6Z'),
  fill('void', 'M41 8L44.6 13.4L43 18.6H39L37.4 13.4Z'),
  fill('flame', 'M41 10.4L43.2 14L42.2 17.2H39.8L38.8 14Z'),
  fill('goldLight', 'M41 13L42 15.4L41 17.2L40 15.4Z'),
  // Libro aperto
  line('void', 1.6, OPEN),
  fill('blood', 'M24 32L23.4 39.4L30 38.6L35.8 40.2L41 38.6L48 39.4L47 32Z'),
  fill('boneLight', 'M25.6 31.4L31 30.2L35.6 31.8L35.7 39L30 37.4L24.4 38.4Z'),
  fill('bone', 'M45.8 31.4L40 30.2L35.6 31.8L35.7 39L41 37.4L47 38.4Z'),
  line('boneDark', 0.7, 'M27 33L31 32.2L34 33.2M26.6 34.8L31 34L34 35M26.4 36.6L30.6 35.8M37.4 33.2L40 32.2L42 32.6'),
  fill('sky', 'M38.4 35L41.4 34.2L44.8 34.8L45.2 36.8L41.4 36L38.6 36.8Z'),
  fill('blood', 'M34.6 30.6H36.4L36.8 42.4L35.6 41.2L34.4 42.4Z'),
  // Calamaio e penna
  fill('void', 'M50.4 38.4L50.8 32L52.8 29.6L52 26L45 12L46.6 7L51.4 11L55 20L55.6 28.4L57 29.6L58.8 32L59 38.4Z'),
  fill('white', 'M46.6 12.6L47.2 9.6L50.4 12L53.4 20L54.2 27.6L53.6 28L50 20.6Z'),
  fill('steelLight', 'M47.2 9.6L50.4 12L53.4 20L54.2 27.6L50.4 17Z'),
  line('steel', 0.7, 'M47.8 11.4L54.4 31M49.4 19L50.8 18.6M51 22.4L52.2 21.6M50.8 14.6L49.4 14.8'),
  fill('skyDark', 'M51.6 37L52 32.6L54 31H56L57.6 32.6L57.8 37Z'),
  fill('skyMid', 'M51.6 37L52 32.6L54 31L54 37Z'),
  fill('gold', box([53, 29.6, 3.6, 1.6])),
  fill('night', gon(49, 39.6, 1, 7, 0.6) + gon(47, 40.4, 0.6, 6, 0.4)),
]);

export const DESK_ART = {
  'decor:alchemydesk': ALCHEMY,
  'decor:scholardesk': SCHOLAR,
  'decor:maproom': MAPROOM,
};
