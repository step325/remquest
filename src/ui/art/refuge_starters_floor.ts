/** Gli arredi poveri grandi: paglia, casse e una stuoia. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const PALLET = 'M4 38L10 30H56L62 40V54H58V60H52V56H12V60H6V56H4Z';

/** Un pagliericcio su due assi, con la coperta di molte vite fa */
export const START_BED: Art = art([
  outline(PALLET + 'M4 24H9V38H4Z'),
  // Testiera: due pali e un'asse sola
  fill('M4 24H8.6V58H4Z', 'woodMid'),
  fill('M4 24H5.6V58H4Z', 'woodLight'),
  fill('M8.6 28H12V34H8.6Z', 'woodDark'),
  // Telaio
  fill('M5 50H61V55H5Z', 'woodMid'),
  fill('M5 50H61V51.6H5Z', 'woodLight'),
  fill('M6.4 55H11.4V60H6.4ZM52.6 55H57.6V60H52.6Z', 'wood'),
  fill('M9.6 55H11.4V60H9.6ZM55.8 55H57.6V60H55.8Z', 'woodDark'),
  line('M14 53.4H24M30 53.2H38M44 53.4H51', 'woodDark', 1),
  fill(disc(8.8, 52.8, 1.1) + disc(56.6, 52.8, 1.1), 'steelLight'),
  // Paglia, spinosa sotto il telo
  fill('M6 39L11 31H56L61 40V50H6Z', 'goldMid'),
  fill('M6 39L11 31H56L58 34.4L14 35L8 42L7 50H6Z', 'gold'),
  line('M8 43L4 45.6M9 47L5 49.4M58 44L62.4 45.6M59 47L63 49.6M13 48L11 52.4M24 49L25 53M41 49L39.6 53M33 49V52', 'goldMid', 1.5),
  line('M9 41L14 43M10 46L16 45M17 48L22 46M54 42L59 43.6M52 47L58 47.4', 'goldDark', 1.1),
  line('M9.4 38L15 36.6M8.6 44L12 41.6', 'goldLight', 1.1),
  // Cuscino, che era un sacco di farina
  outline('M10 28L23 26L26 31L24 37L11 38L8.6 33Z', 3),
  fill('M10 28L23 26L26 31L24 37L11 38L8.6 33Z', 'bone'),
  fill('M10 28L23 26L24.4 28.4L12 30.4L10.4 35L8.6 33Z', 'boneLight'),
  fill('M24 37L11 38L10 35.8L22 34.6L25 31.6L26 31Z', 'boneDark'),
  line('M14.6 31.2L16.6 34M19 30.6L17 34.2M14.8 32.8L19.6 32.2', 'woodMid', 1),
  // Coperta a pezze
  outline('M25 30H55L60.6 39.6V48L55 50.6L48 48.6L41 51L34 48.6L26 50.4L23 41Z', 3),
  fill('M25 30H55L60.6 39.6V48L55 50.6L48 48.6L41 51L34 48.6L26 50.4L23 41Z', 'bloodMid'),
  fill('M25 30H36L34.4 39.6H23.4Z', 'blood'),
  fill('M36 30H46L48 39.6H34.4Z', 'skyMid'),
  fill('M46 30H55L60.6 39.6H48Z', 'goldMid'),
  fill('M23.2 39.6H34.4V48.7L26 50.4Z', 'leafMid'),
  fill('M48 39.6H60.6V48L55 50.6L48 48.6Z', 'manaMid'),
  fill('M34.4 39.6H48V48.6L41 51L34.4 48.7Z', 'bloodMid'),
  fill('M25 30H55L56 31.8H24.6Z', 'boneLight'),
  fill('M37 33L38.6 31.8L40.4 33L38.8 34.4ZM42.4 36L44 34.8L45.6 36L44 37.4Z', 'skyLight'),
  line('M27 34L33 37.4M27 37.4L32.6 34', 'bloodLight', 1),
  line('M50 33.6H55.4M50.6 36.4H57.4', 'goldLight', 1),
  line('M26 43L28 45L30 43L32 45M51 43.4H58M51 46H57', 'leafLight', 0.9),
  // Cuciture, tutte di mani diverse
  line('M35.6 31.6L35 34M34.6 36L34.4 38.4M46.4 32L47 34.4M47.4 36L48 38.4M25.4 39.6H28M30 39.6H33M36 39.6H39M41 39.6H44M50 39.6H53M55 39.6H58.4M34.4 41.6V44M34.4 46V48M48 41.6V44M48 46V48', 'boneLight', 0.9),
  fill('M55 50.6L60.6 48V43L57 46ZM41 51L48 48.6V46L41 48.4L34.4 46V48.7ZM26 50.4L34 48.6V46.4L25.4 48Z', 'void', 0.3),
  // Un filo tirato, e la spiga che sbuca
  line('M57.4 49.6Q60 52 58.6 54', 'mana', 1),
  line('M20 39L17.4 43', 'goldLight', 1.2),
]);

/** Due casse, un'asse, e quello che serve per studiare */
export const START_DESK: Art = art([
  outline('M3 28H61V34H57V60H41V34H23V60H7V34H3Z'),
  // Cassa di sinistra
  fill('M7 34H23V60H7Z', 'wood'),
  fill('M7 40H23V41.4H7ZM7 47H23V48.4H7ZM7 54H23V55.4H7Z', 'woodDark'),
  fill('M7 34H10V60H7Z', 'woodLight'),
  fill('M20 34H23V60H20Z', 'woodMid'),
  line('M10.6 58.6L19.4 36', 'woodDark', 3.4),
  line('M10.6 58.6L19.4 36', 'woodLight', 1.8),
  fill(disc(8.5, 37, 0.9) + disc(8.5, 57, 0.9) + disc(21.5, 37, 0.9) + disc(21.5, 57, 0.9), 'steelDark'),
  // Cassa di destra, aperta sul davanti: dentro ci dorme un topo
  fill('M41 34H57V60H41Z', 'woodMid'),
  fill('M44 37H54V57H44Z', 'void'),
  fill('M41 34H44V60H41ZM41 34H57V37H41Z', 'wood'),
  fill('M41 34H42.4V60H41Z', 'woodLight'),
  fill('M44 46H54V47.6H44Z', 'wood'),
  outline('M45 40H46.8V46H45Z', 1),
  fill('M45 39.4H47V46H45Z', 'skyMid'),
  fill('M47.4 40.4H49.2V46H47.4Z', 'goldMid'),
  fill('M50 46L51.6 40L53.2 40.6L52 46Z', 'bloodMid'),
  fill('M45 57L46.4 53.4L49.6 52L52.4 54L53.4 57Z', 'steelMid'),
  fill('M46.4 53.4L49.6 52L50.4 53L47 55Z', 'steel'),
  fill(disc(46.4, 53, 1.2), 'bloodLight'),
  line('M53 56.4Q55 55 53.6 52.6', 'bloodLight', 1),
  // Le gambe in mezzo restano vuote: ci sta lo sgabello
  outline('M26 48H38V51H36.6L38 60H35L34 51H30L29 60H26L27.4 51H26Z', 2),
  fill('M27.4 51H30L29 60H26ZM34 51H36.6L38 60H35Z', 'woodMid'),
  fill('M26 48H38V51H26Z', 'wood'),
  fill('M26 48H38V49.2H26Z', 'woodLight'),
  // Il piano
  fill('M3 28H61V34H3Z', 'wood'),
  fill('M3 28H61V30H3Z', 'woodLight'),
  fill('M3 32.6H61V34H3Z', 'woodDark'),
  line('M8 31.4H18M24 31.2H31M38 31.6H50M54 31.2H58', 'woodMid', 1),
  fill('M7 34H23V36H7ZM41 34H57V36H41Z', 'void', 0.45),
  // Pila di libri
  outline('M6 24H22V28H6ZM8 20H21V24H8ZM7 16.4H19V20H7Z', 3),
  fill('M6 24H22V28H6Z', 'bloodMid'),
  fill('M6 24H22V25.2H6Z', 'blood'),
  fill('M19 25.2H22V27H19Z', 'bone'),
  fill('M8 20H21V24H8Z', 'leafMid'),
  fill('M8 20H21V21.2H8Z', 'leaf'),
  fill('M8 21.4H10.4V23H8Z', 'bone'),
  fill('M7 16.4H19V20H7Z', 'manaMid'),
  fill('M7 16.4H19V17.6H7Z', 'mana'),
  line('M12 18.8H16', 'gold', 1.1),
  // Il quaderno aperto
  outline('M24 25L33 26.6L42 25V28H24Z', 3),
  fill('M24 24L33 26L42 24V28H24Z', 'bone'),
  fill('M24 24L33 26V28H24Z', 'boneLight'),
  line('M26 25.8L31 26.8M35 26.8L40 25.8', 'skyMid', 0.9),
  // Calamaio e penna
  line('M50.6 23L57 9', 'void', 4),
  outline('M47 22H54L55 28H46Z', 3),
  fill('M47 22H54L55 28H46Z', 'skyDark'),
  fill('M47 22H49L48.4 28H46Z', 'sky'),
  fill('M47.6 20.6H53.4V22.4H47.6Z', 'steelLight'),
  fill('M51 20L52.4 13L57.6 7L58.4 12L54 18Z', 'boneLight'),
  fill('M54.6 14L58.4 12L54 18L52 19Z', 'boneDark'),
  line('M50.8 21L57 8.6', 'woodMid', 0.9),
  fill('M57 28H60V29.4H57.6Z', 'skyDark'),
]);

const MAT = 'M12 40L52 40L61 57H3Z';

/** Una stuoia di giunco, piu' vecchia della casa */
export const START_RUG: Art = art([
  line('M11 40L8 38.6M10 43L6.4 42M8.4 46L5 45.4M7 49L3.4 49M5.4 52L2 52.6M4 55L1.6 56.4M53 40L56 38.6M54.4 43L57.8 42M56 46L59.4 45.4M57.6 49L61 49M59 52L62.4 52.6M60 55L62.6 56.4', 'void', 3),
  outline(MAT, 3),
  line('M11 40L8 38.6M10 43L6.4 42M8.4 46L5 45.4M7 49L3.4 49M5.4 52L2 52.6M4 55L1.6 56.4M53 40L56 38.6M54.4 43L57.8 42M56 46L59.4 45.4M57.6 49L61 49M59 52L62.4 52.6M60 55L62.6 56.4', 'bone', 1.4),
  fill(MAT, 'goldMid'),
  fill('M12 40H52L52.6 41.2H11.4ZM10.2 43.4H53.8L54.6 44.8H9.4ZM8.2 47.2H55.8L56.6 48.8H7.4ZM6.2 51H57.8L58.6 52.8H5.2ZM4 55H60L61 57H3Z', 'bone'),
  // L'intreccio, a file alterne
  line('M16 40V41M22 40V41M28 40V41M34 40V41M40 40V41M46 40V41', 'goldDark', 1),
  line('M13 42.4L12.8 43M19 42.4V43M26 42.4V43M32 42.4V43M38 42.4V43M45 42.4V43M51 42.4L51.2 43', 'goldLight', 1.2),
  line('M14 44L13.8 44.6M21 44V44.6M28.4 44V44.6M35.6 44V44.6M43 44V44.6M50 44L50.2 44.6', 'boneDark', 1.4),
  line('M11 45.8L10.8 46.6M18 45.8V46.6M25 45.8V46.6M32 45.8V46.6M39 45.8V46.6M46 45.8V46.6M53 45.8L53.2 46.6', 'goldLight', 1.2),
  line('M14 47.8L13.8 48.4M21.4 47.8V48.4M28.4 47.8V48.4M35.6 47.8V48.4M42.6 47.8V48.4M50 47.8L50.2 48.4', 'boneDark', 1.4),
  line('M9.4 49.6L9 50.4M17 49.6V50.4M24.4 49.6V50.4M32 49.6V50.4M39.6 49.6V50.4M47 49.6V50.4M54.6 49.6L55 50.4', 'goldLight', 1.2),
  line('M13 51.6L12.6 52.4M20.6 51.6V52.4M28 51.6V52.4M36 51.6V52.4M43.4 51.6V52.4M51 51.6L51.4 52.4', 'boneDark', 1.4),
  line('M8 53.6L7.6 54.4M16 53.6V54.4M24 53.6V54.4M32 53.6V54.4M40 53.6V54.4M48 53.6V54.4M56 53.6L56.4 54.4', 'goldLight', 1.2),
  // Il bordo rosso, stinto dove ci si mette i piedi
  line('M15.4 42L9.4 54.6H54.6L48.6 42Z', 'bloodMid', 1.8),
  line('M15.6 41.6H30M37 41.6H48', 'bloodLight', 1),
  line('M24 54.6H36', 'bone', 1.6),
  // Un rombo al centro, tessuto storto
  fill('M32 43.4L41 48L32.6 53L23 48.4Z', 'bloodDark'),
  fill('M32 44.6L38.4 48L32.4 51.6L25.6 48.2Z', 'goldLight'),
  fill('M32 46L35.6 48L32.2 50.2L28.6 48.2Z', 'blood'),
  fill('M32 44.6L38.4 48H32.2ZM25.6 48.2L32.2 48L32.4 51.6Z', 'gold'),
  fill('M31.6 47L33.6 48L32 49.2L30.4 48.2Z', 'bloodLight'),
  // Rattoppo con la sua cucitura
  fill('M44 49.6L51 49L53 53.4L46 54Z', 'void'),
  fill('M44.8 50.2L50.6 49.8L52 52.8L46.4 53.2Z', 'skyMid'),
  fill('M44.8 50.2L50.6 49.8L50.9 50.6L45.2 51Z', 'sky'),
  line('M44 51.4L46 51.2M45.4 53.6L46.6 52.2M49 54L48.8 52.4M52.8 52L51 51.6M50 49L49.8 50.6M47 49.2L47.2 50.8', 'boneLight', 0.9),
  // Buco di tarma, briciole, un filo che scappa
  fill('M17 50.4L19.6 49.8L20.8 51.4L18.4 52.4Z', 'void'),
  line('M16.6 50L15.6 49M21 51.8L22.4 52.2', 'boneDark', 0.9),
  fill('M38 55.4H39.4V56.4H38ZM26 45.4H27.2V46.4H26ZM41.6 44.8H42.8V45.8H41.6Z', 'boneLight'),
  fill('M3 57L4 55H60L61 57Z', 'goldDark', 0.6),
  fill('M48 40H52L61 57H56Z', 'woodDark', 0.25),
  line('M58 57Q61 59 57.6 59.6T54 59', 'bone', 1.1),
]);
