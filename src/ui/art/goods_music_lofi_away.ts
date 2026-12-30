/** Copertine lo-fi di fuori: l'ultimo treno e la prima neve. */

import type { Art } from './art';
import { box, cover, disc, fill, gon, line, outline, star } from './goods_music_kit';

const NOSE = 'M4 53V20Q5 8 20 8Q35 8 36 20V53Z';
const SIDE = 'M30 14L61 27V50L36 53Z';

/** Ultimo treno: due fermate accese e un solo passeggero sveglio */
export const ART_TRAIN: Art = cover({ x: 46.6, y: 17.4, label: ['goldDark', 'goldMid', 'gold'] }, [
  outline(`${NOSE}${SIDE}M6 53H60V59.6H3Z`),
  // Fiancata che si allontana, coi finestrini accesi
  fill(SIDE, 'bloodMid'),
  fill('M30 14L61 27V29.4L35 18.4Z', 'steelMid'),
  line('M34 16L60.4 27.1', 'steelLight', 1.1),
  fill('M36 40L61 41V50L36 53Z', 'bloodDark'),
  line('M36 38.6L61 39.8', 'gold', 1.5),
  fill('M38 23.4L45.4 26V36L38 35.6ZM47.4 26.8L53 28.8V36.6L47.4 36.2ZM55 29.6L59.4 31.2V37L55 36.8Z', 'void'),
  fill('M39 24.8L44.4 26.8V35L39 34.6ZM48.4 28.2L52 29.5V35.6L48.4 35.3ZM56 31L58.6 32V36L56 35.9Z', 'gold'),
  fill('M39 24.8L41.4 25.8L39 31ZM48.4 28.2L50 28.8L48.4 33Z', 'goldLight'),
  // Il passeggero col libro
  fill(`${disc(41.8, 29.6, 1.6)}M39.4 34.8Q39.6 31.6 41.8 31.4Q44 31.6 44.4 35Z`, 'woodDark'),
  line('M46.4 26V50.6M54 29V50', 'bloodDark', 1),
  // Muso
  outline(NOSE, 2.6),
  fill(NOSE, 'blood'),
  fill('M36 53V20Q35 8 20 8Q29 11 29 22V53Z', 'bloodMid'),
  fill('M4 41H36V53H4Z', 'bloodDark'),
  fill('M4 41H22V53H4Z', 'bloodMid'),
  line('M5.4 38V20Q6.4 9.6 19 9.4', 'bloodLight', 1.5),
  line('M4.6 40H35.4', 'gold', 1.8),
  // Insegna della destinazione: la luna
  fill('M11 11H29V17H11Z', 'void'),
  fill('M12 12H28V16H12Z', 'night'),
  fill('M16 12.2Q13.4 14 16 15.8Q18.8 15.8 18.6 13.6Q16.8 14.4 16 12.2Z', 'goldLight'),
  line('M21 14H26.6', 'gold', 1.4),
  // Parabrezza, con la spazzola e il riflesso
  fill('M7 32V22Q7.4 19 11 19H29Q32.6 19 33 22V32Z', 'void'),
  fill('M8.4 30.8V22.4Q8.8 20.4 11 20.4H19.2V30.8ZM20.8 30.8V20.4H29Q31.2 20.4 31.6 22.4V30.8Z', 'skyDark'),
  fill('M8.4 28V22.4Q8.8 20.4 11 20.4H16ZM20.8 30.8V26L26 20.4H29L20.8 30.8Z', 'skyMid'),
  fill('M9.4 24V22.6Q9.8 21.4 11 21.4H12Z', 'skyLight'),
  line('M12 31L17.4 24.6M24 31L29.6 25', 'steelLight', 0.9),
  // Il berretto del macchinista
  fill('M23.4 30.8Q23.4 27.6 26 27.4Q28.8 27.6 29 30.8ZM23 27.6L24 25.2H28L29.2 27.6Z', 'night'),
  line('M23.4 27.2H28.6', 'gold', 0.8),
  // Fari
  fill(gon(20, 37, 4.8, 12), 'void'),
  fill(gon(20, 37, 3.7, 12), 'goldLight'),
  fill(gon(19.6, 36.6, 2, 10), 'white'),
  fill(gon(9.6, 46, 3.2, 10) + gon(30.4, 46, 3.2, 10), 'void'),
  fill(gon(9.6, 46, 2.2, 10) + gon(30.4, 46, 2.2, 10), 'goldLight'),
  fill(box([15, 43.4, 10, 4.6]), 'void'),
  fill(box([15.8, 44.2, 8.4, 3]), 'boneLight'),
  line('M17.4 45.7H22.6', 'bloodDark', 1.2),
  line('M8 50.6H32', 'bloodDark', 1),
  // Respingente, ruote, binari
  fill('M3 52H37L34 57.6H6Z', 'steelDark'),
  fill('M3 52H37L36.4 53.6H3.6Z', 'steelLight'),
  line('M9 54L10.6 57M15 54L15.8 57M21 54V57M27 54L26 57M32 54L30.4 57', 'steel', 1.2),
  fill('M37 53L61 50V52.4L37 57.6Z', 'night'),
  fill(gon(42, 54, 2.6, 10) + gon(48.4, 53, 2.3, 10) + gon(57, 51.8, 1.8, 10), 'steelMid'),
  fill(gon(42, 54, 1, 8) + gon(48.4, 53, 0.9, 8) + gon(57, 51.8, 0.7, 8), 'steelLight'),
  fill('M4 58H38L61 53.4V56L44 60.6H3Z', 'woodDark'),
  line('M4 59.6H38L60.4 55', 'steel', 1.3),
  line('M10 58V60.4M18 58V60.4M26 58V60.4M34 58V60.4M42 57.4L43 60M50 55.8L51 58.2', 'wood', 1.3),
]);

const HEAD = gon(39, 24, 11, 16);
const BELLY = gon(38, 46, 14.6, 18, 13.4);
const HEAP = 'M3 60L6 55Q14 51 24 54L52 53Q59 54 61 60Z';
const FLAKES = 'M57 6V11M54.8 7.2L59.2 9.8M59.2 7.2L54.8 9.8M60 19V22M58.5 20.5H61.5';

/** Prima neve: il pupazzo ha gia' le cuffie, e una carta da ripassare */
export const ART_SNOW: Art = cover({ x: 19, y: 20, label: ['skyDark', 'skyMid', 'skyLight'] }, [
  outline(`${HEAD}${BELLY}${HEAP}`),
  // Braccia di ramo
  line('M50 42L58 33M55.4 36L60 36.6M56 35.2L56 29.6', 'void', 4.4),
  line('M50 42L58 33M55.4 36L60 36.6M56 35.2L56 29.6', 'wood', 1.7),
  line('M27 44L16 47', 'void', 4.4),
  line('M27 44L16 47', 'wood', 1.8),
  // Pancia
  fill(BELLY, 'ink'),
  fill('M52 42.4L52.6 48L49 55L42 59L32 59Q46 54 47.6 38Z', 'steel'),
  fill('M47.6 38Q46 54 32 59L28 57.4Q41 52 43 36Z', 'steelLight'),
  fill('M26 42Q28 37 34 34.4L36 38Q29 40 26 48Z', 'white'),
  line('M26 53Q28 55 31 55.6M33 49.6L36 50.4M41 54L44 52.6', 'steel', 1),
  fill(disc(37, 43, 1.6) + disc(37.4, 49, 1.6), 'void'),
  line('M36.6 42.6H36.7M37 48.6H37.1', 'steel', 0.9),
  // Testa
  outline(HEAD, 2),
  fill(HEAD, 'ink'),
  fill('M49.4 20L50 26L46 32.6L39 35L34 34Q46 31 46 16.6Z', 'steelLight'),
  fill('M29.4 24Q30 16 38 14.4L37 18Q32 19.4 31.6 27Z', 'white'),
  // Faccia di carbone e carota
  fill(disc(34, 22.6, 1.8) + disc(42.6, 22.6, 1.8), 'void'),
  line('M33.5 22H33.6M42.1 22H42.2', 'white', 1),
  line('M33 29H33.1M35.6 30.6H35.7M38.8 31H38.9M42 30H42.1', 'void', 1.7),
  fill('M37.6 23.6L40.4 25.2L39 28.4L26.4 28.8Z', 'void'),
  fill('M37.8 24.8L39.4 25.8L38.6 27.6L29.6 28Z', 'flame'),
  line('M37.4 25.4L32 27.4', 'flameLight', 0.9),
  // Cuffie, con la neve sull'archetto
  line('M27.6 24Q27.4 11 39 11Q50.6 11 50.4 24', 'void', 5.4),
  line('M27.6 24Q27.4 11 39 11Q50.6 11 50.4 24', 'steelMid', 2.6),
  line('M28 19Q30 11.2 38 10.8', 'steelLight', 1),
  fill('M32 10.4Q35 5.6 40 7Q45 6.4 46.4 11.4Q43 13.4 39 12.4Q34.6 13.6 32 10.4Z', 'white'),
  fill('M46.4 11.4Q43 13.4 39 12.4Q43.4 11.4 44 8.4Z', 'skyLight'),
  fill('M24 19.6L30 18.4V31L24 29.8ZM48 18.4L54 19.6V29.8L48 31Z', 'void'),
  fill('M25.2 20.6L28.6 20V29.6L25.2 28.8ZM49.4 20L52.8 20.6V28.8L49.4 29.6Z', 'blood'),
  line('M26 21.4V27.6M50.2 21V28', 'bloodLight', 1.1),
  // Sciarpa
  fill('M27 32Q38 39 50.6 31.4L52.4 36Q47 40.4 45.4 40L47.6 52H40.6L39.6 41.4Q31 41.4 26 37Z', 'void'),
  fill('M28 33.8Q38 39.6 50 33.2L51 35.6Q39 43 27.4 36.6Z', 'skyMid'),
  fill('M41 40.4L44.2 39.6L46 50.6H41.8Z', 'skyMid'),
  line('M28.6 34.6Q38 39.8 49.4 34.2', 'skyLight', 1),
  line('M42 44.4L45 43.8M42.4 47.6L45.4 47', 'gold', 1.3),
  line('M33 37.4L32.6 39.4M39 38.8V40.8M45 37L45.8 39', 'skyDark', 1.3),
  // La carta da ripassare
  fill('M5.4 40.6L17.4 37.6L20.6 49.4L8.4 52.6Z', 'void'),
  fill('M7 41.6L16.6 39.2L19.2 48.6L9.4 51.2Z', 'boneLight'),
  fill('M9.4 51.2L8.8 49L18.6 46.4L19.2 48.6Z', 'bone'),
  line('M9.4 43.4L14.6 42.2M10 45.8L13 45', 'steelMid', 1.1),
  line('M13.4 47L14.6 48L16.8 44.4', 'leafMid', 1.3),
  // Mucchio di neve, abete piccolo, orme
  fill(HEAP, 'steelLight'),
  fill('M6 55Q14 51 24 54L52 53Q56 53.6 58.4 55.6Q42 55 30 57Q16 55 4.6 58Z', 'white'),
  line('M12 58.4H12.1M17 57.8H17.1M22 58.8H22.1M27 58.2H27.1', 'steel', 1.6),
  fill('M55 41L61.4 58H48.6Z', 'void'),
  fill('M55 44.4L57.4 49H56.4L59.4 56.4H50.6L53.6 49H52.6Z', 'leafMid'),
  fill('M55 44.4L52.6 49H53.6L50.6 56.4L54.4 54Z', 'leaf'),
  line('M55 44.6L53.4 47.6M57 50L58.8 54.6', 'white', 1.2),
  // Fiocchi
  line(FLAKES, 'void', 3),
  line(FLAKES, 'white', 1),
  fill(star(5, 36.6, 1.9, 0.8), 'white'),
]);
