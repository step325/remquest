/** Le insegne di Aspetto e Rifugio. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const FRAME = 'M32 5Q50 7 51 27Q50 46 32 49Q14 46 13 27Q14 7 32 5Z';
const FOOT = 'M27 47H37L38 53L48 55L52 60H12L16 55L26 53Z';
const CREST = 'M22 9L25 3L29 5L32 0.8L35 5L39 3L42 9L32 11Z';

/** Aspetto: lo specchio che ti mostra lo stesso posto con altri colori */
const MIRROR: Art = art([
  outline(FRAME + FOOT + CREST + disc(11.6, 27, 3.6) + disc(52.4, 27, 3.6)),
  // Il piede tornito
  fill(FOOT, 'goldMid'),
  fill('M27 47H31L30 54L20 57L14 59.4L16 55L26 53Z', 'gold'),
  fill('M37 47L38 53L48 55L52 60H38L34 54Z', 'goldDark'),
  line('M14.6 57.4H49.4M26.6 53.4H37.4', 'goldDark', 1.2),
  line('M17 55.8L26 54', 'goldLight', 1.2),
  // La cornice, in quattro toni
  fill(FRAME, 'goldMid'),
  fill('M32 5Q14 7 13 27Q13.6 37 18.6 42.6L22 39Q17.6 33 18 27Q19 11 32 10L40 6.8Q36 5.2 32 5Z', 'gold'),
  fill('M46.8 13.6Q51 19 51 27Q50 46 32 49L28 48.4L32 44Q45.4 42.6 46 27Q46 20 43.6 16.4Z', 'goldDark'),
  line('M14.8 25Q16 9.4 31 6.6', 'goldLight', 1.5),
  // Il fregio inciso tutto attorno
  line('M16 32L18.4 34L17.6 37M20.4 41L23.4 41.4L24.4 44.4M28.6 47L31 44.8L34.4 46.6M39.6 44.6L41.6 42L44.6 41.4M47 36L46.6 33L48.8 31', 'gold', 1),
  line('M16.4 20.4L18.8 19L18.8 16M22.4 12L25 12L26.4 8.8M46.4 16.4L46.4 19.4L48.8 21', 'goldDark', 1),
  // Il vetro: a sinistra e' giorno
  fill('M32 9.6Q46 11 46.6 27Q46 43 32 44.4Q18 43 17.4 27Q18 11 32 9.6Z', 'void'),
  fill('M32 11Q19.6 12.4 18.8 27Q19.6 41.4 32 43Z', 'sky'),
  fill('M32 11Q24 11.8 20.8 18.6L32 22Z', 'skyMid'),
  fill('M32 30L27 27.6L22.6 31L19 30Q20.6 41 32 43Z', 'leaf'),
  fill('M32 35L26 34L21 36.4Q24.4 42 32 43Z', 'leafMid'),
  line('M20 31L22.6 32.4L27 29L31 31', 'leafLight', 1),
  fill(disc(26, 20.4, 3.6), 'goldLight'),
  fill(disc(26.4, 20.8, 2.4), 'gold'),
  line('M26 14.6V15.6M20.6 20.4H21.4M22.4 16.6L23 17.2M29.6 24L30.2 24.6M22.4 24.2L23 23.6', 'goldLight', 1),
  // e a destra e' notte
  fill('M32 11Q44.4 12.4 45.2 27Q44.4 41.4 32 43Z', 'manaDark'),
  fill('M32 11Q40 11.8 43.2 18.6L32 24Z', 'night'),
  fill('M32 30L37 27.6L41.4 31L45 30Q43.4 41 32 43Z', 'skyDark'),
  fill('M32 35L38 34L43 36.4Q39.6 42 32 43Z', 'night'),
  line('M33 31L37 29L41.4 32.4L44 31.6', 'skyMid', 1),
  fill('M38.6 15.6L40.4 17.2L41 20L39.6 22.6L36.8 23.6L34.6 22.8L37.4 21.4L38.8 18.8Z', 'boneLight'),
  fill('M34.4 14.4H35.6V15.6H34.4ZM42 24H43.2V25.2H42ZM34.6 26H35.6V27H34.6Z', 'white'),
  // La stessa casetta, spenta di qua e accesa di la'
  fill('M27.4 34L32 29.6L36.6 34V39H27.4Z', 'void'),
  fill('M28.6 34.4H32V38H28.6Z', 'bone'),
  fill('M32 34.4H35.4V38H32Z', 'steelMid'),
  fill('M27.8 34L32 30.4V34Z', 'blood'),
  fill('M32 30.4L36.2 34H32Z', 'bloodDark'),
  fill('M33 35H34.6V36.8H33Z', 'gold'),
  fill('M29.6 35H31V36.8H29.6Z', 'steel'),
  // Il riflesso del vetro, e una scheggiatura
  fill('M21 24L30 12.2L33 11.4L20.6 29Z', 'white', 0.35),
  line('M40.6 39.4L42 36.6L44 36M42 36.6L41.6 34.6', 'white', 0.8),
  // La cimasa con tre pietre
  fill(CREST, 'goldMid'),
  fill('M22 9L25 3L29 5L32 0.8V11Z', 'gold'),
  line('M23.6 8L25.4 4.6L29 6.6L31.4 3', 'goldLight', 1),
  fill('M32 3.6L34.6 6.6L32 9.6L29.4 6.6Z', 'blood'),
  fill('M32 3.6V6.6H29.4Z', 'bloodLight'),
  // Le due pietre che fanno da perno
  fill(disc(11.6, 27, 3.4) + disc(52.4, 27, 3.4), 'manaMid'),
  fill('M8.2 27A3.4 3.4 0 0 1 13.4 24.2L9.6 29.6ZM49 27A3.4 3.4 0 0 1 54.2 24.2L50.4 29.6Z', 'manaLight'),
  // Il pennello appoggiato al piede: qui si ridipinge tutto
  line('M42 58.6L56.6 46.4', 'void', 4.6),
  line('M42 58.6L53 49.4', 'wood', 2.2),
  line('M42.6 57.4L52 49.6', 'woodLight', 0.8),
  fill('M51.4 48.6L54 51.4L56 50L53.4 46.8Z', 'steelLight'),
  fill('M53 46.6L56.4 50L61.6 41Z', 'void'),
  fill('M54 46.6L56.4 49L60.6 42.4Z', 'blood'),
  fill('M54 46.6L55 47.6L60.6 42.4Z', 'bloodLight'),
]);

const ROOF = 'M32 8L60 33L55 38L51 35H13L9 38L4 33Z';
const WALLS = 'M12 33H52V60H12Z';
const CHIMNEY = 'M42 4H51V24H42Z';
const DOOR = 'M34 59V46Q34 39.6 39.6 39.6Q45 39.6 45 46V59Z';

/** Rifugio: la casa con la luce accesa, e qualcuno che aspetta alla finestra */
const COTTAGE: Art = art([
  outline(ROOF + WALLS + CHIMNEY + 'M7 60H58V57H7Z'),
  // Comignolo di mattoni, col cappello di pietra
  fill(CHIMNEY, 'bloodMid'),
  fill('M42 7H45V24H42Z', 'blood'),
  fill('M48.6 7H51V24H48.6Z', 'bloodDark'),
  line('M42 11H51M42 15H51M46 7.6V11M44.4 11V15M48.6 11V15M46.4 15V18', 'bloodDark', 0.9),
  fill('M40.6 3H52.4V7H40.6Z', 'steel'),
  fill('M40.6 3H52.4V4.6H40.6Z', 'steelLight'),
  // Muri: intonaco e travi a vista
  fill(WALLS, 'bone'),
  fill('M12 33H24L14 60H12Z', 'boneLight'),
  fill('M45 35H52V60H45Z', 'boneDark'),
  fill('M13 34H51V38.6L46 37H18L13 39.4Z', 'boneDark'),
  line('M14.4 48L17 47M28.4 55.6L31 56.4M28 42L30.4 41.4M47.4 50L49.6 51', 'boneDark', 1),
  fill('M12 35H15V60H12ZM49 35H52V60H49ZM29.4 38H32.4V60H29.4Z', 'woodMid'),
  fill('M12 35H13.4V60H12ZM29.4 38H30.6V60H29.4Z', 'wood'),
  fill('M50.8 35H52V60H50.8Z', 'woodDark'),
  // Tetto di scandole, fila per fila
  fill(ROOF, 'skyDark'),
  fill('M32 8L4 33L9 38L13 35H22L36 11.6Z', 'skyMid'),
  line('M26.4 15.4H40.2M20.8 20.4H45.8M15.2 25.4H51.4M9.6 30.4H57', 'night', 1.2),
  line('M30 10.6V15M35 12V15M25.6 17V20M31 16V20M37 16V20M22 21.4V25M28 21.4V25M34 21.4V25M40 21.4V25M46 22V25M17 26.4V30M23 26.4V30M29.6 26.4V30M36 26.4V30M42.4 26.4V30M49 26.4V30M12 31.4V34.4M19 31.4V34.6M26 31.4V34.6M33 31.4V34.6M40 31.4V34.6M47 31.4V34.6M54 31.8V35', 'night', 0.9),
  line('M29.8 11.4L6 32.8L9 36', 'sky', 1.5),
  line('M22.4 21.6H27M17.6 26.6H22M23.6 26.6H28.6M29 16.4H30.4M12.8 31.6H18', 'sky', 0.9),
  // Muschio, e una scandola che si e' mossa
  fill('M44 20.6L50 26L48 28.4L45.4 26.8L43 28L41.4 25L43 23ZM8 34L12.6 30.6L15 33.4L12 34.8L9 37Z', 'leafMid'),
  fill('M44 20.6L46.6 23L43.6 25.4L42 25ZM8 34L11 31.8L12 33Z', 'leaf'),
  fill('M34.6 27.4L38.4 26.8L39 30.4L35.4 31Z', 'sky'),
  // La finestra accesa, col gatto
  fill('M16 40H28.6V53H16Z', 'woodDark'),
  fill('M17.2 41.2H27.4V51.6H17.2Z', 'gold'),
  fill('M17.2 41.2H24L17.2 49Z', 'goldLight'),
  fill('M19.6 51.6V47.6L19 44.4L20.8 45.6H22.6L24.4 44.4L24 47.6L25.4 49.4V51.6Z', 'void'),
  fill('M20.2 46.8H21V47.6H20.2ZM22.4 46.8H23.2V47.6H22.4Z', 'leafLight'),
  line('M22.3 41.2V44M17.2 45.6H18.6M25 45.6H27.4', 'woodMid', 1.2),
  fill('M15 51.8H29.6V54H15Z', 'wood'),
  fill('M16 54H28.6V57H16Z', 'woodMid'),
  fill(disc(18.4, 53.2, 1.7) + disc(22.4, 52.8, 1.7) + disc(26.4, 53.2, 1.7), 'blood'),
  fill('M17.6 52.4H18.6V53.4H17.6ZM21.6 52H22.6V53H21.6ZM25.6 52.4H26.6V53.4H25.6Z', 'bloodLight'),
  // La porta tonda, socchiusa sulla luce
  fill('M32.6 60V46Q32.6 38 39.6 38Q46.6 38 46.6 46V60Z', 'steelMid'),
  line('M33.6 46Q33.6 39 39.6 39', 'steelLight', 1.2),
  fill(DOOR, 'leafDark'),
  fill('M34 59V46Q34 40.6 38 39.8V59Z', 'leafMid'),
  line('M37.6 41V59M41.4 40.6V59', 'void', 0.8),
  fill('M43.6 41.4Q45 43 45 46V59H43.6Z', 'gold'),
  fill('M34 44H38.6V45.6H34ZM34 53.4H38.6V55H34Z', 'steelDark'),
  fill(disc(41.8, 50.6, 1.2), 'goldLight'),
  // Lanterna, gradino e ciuffi d'erba
  line('M47.6 41H49.6V43', 'void', 1.2),
  fill('M48 43H51.4V47.6H48Z', 'void'),
  fill('M48.8 43.8H50.6V46.8H48.8Z', 'goldLight'),
  fill('M31 57.6H49V60H31Z', 'steel'),
  fill('M31 57.6H46V58.6H31Z', 'steelLight'),
  fill('M7 60L8 55L10 58L11 53.6L13 58L15 56L16 60ZM50 60L51.4 56L53 58L55 54L56.4 58L58 57V60Z', 'leafMid'),
  line('M8.4 57V59.4M11.2 56V59.4M55 56.6V59.4', 'leaf', 1),
]);

export const SIGNS_B = { aspetto: MIRROR, rifugio: COTTAGE } as const;
