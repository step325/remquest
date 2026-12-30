/** Suoni meccanici: la tastiera col sole al tramonto e la macchina da scrivere. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const CASE = 'M4 36H60L62 58H2Z';
const SUN = 'M14 26A18 18 0 0 1 50 26V33H14Z';

/** Synth: dietro la tastiera il sole tramonta da quarant'anni e non finisce mai */
export const ART_SYNTH: Art = art([
  outline(`M8 6H56V36H8Z${CASE}`),
  // Il poster: cielo a fasce, sole a righe, montagne di fil di ferro
  fill('M8 6H56V36H8Z', 'manaDark'),
  fill('M8 6H56V14H8Z', 'night'),
  fill('M8 24H56V36H8Z', 'manaMid'),
  line('M12 9V9.1M20 12V12.1M27 8V8.1M44 10V10.1M52 8V8.1M50 15V15.1M13 17V17.1', 'white', 1.2),
  fill(SUN, 'flame'),
  fill('M14.6 21A18 18 0 0 1 49.4 21Z', 'gold'),
  fill('M20 13A18 18 0 0 1 44 13Z', 'goldLight'),
  fill('M14 31H50V33H14Z', 'blood'),
  line('M15 21.6H49M14 25.4H50M14 29H50', 'manaDark', 1.5),
  fill('M8 36V28L14 22L19 28L24 25L30 36ZM56 36V26L51 21L45 28L41 26L35 36Z', 'night'),
  line('M8 28L14 22L19 28L24 25L30 36M14 22L12 36M14 22L20 36M56 26L51 21L45 28L41 26L35 36M51 21L53 36M51 21L46 36', 'sky', 1),
  // Le palme, sagome e basta
  line('M12 36Q13 30 11 24M53 36Q51 30 53.4 23', 'void', 1.8),
  line('M11 24Q7.6 21.6 6.6 25M11 24Q11 20 7.6 19.6M11 24Q14 20.6 17 22M11 24Q15 24 16 27M53.4 23Q57 21 58 24.4M53.4 23Q53.6 19 57 19M53.4 23Q50 20 47.4 21.4M53.4 23Q49.6 23.4 48.6 26', 'void', 2),
  line('M9 7.4H55M8.8 8V34', 'mana', 1.2),
  // La cassa
  outline(CASE, 3),
  fill(CASE, 'steelMid'),
  fill('M4 36H60L60.4 45H3.4Z', 'steelDark'),
  line('M5 37H59', 'steelLight', 1.3),
  fill('M55 36H60L62 58H57Z', 'night', 0.5),
  // Fianchi di legno, come si usava
  fill('M4 36H8L6.6 58H2Z', 'wood'),
  fill('M56 36H60L62 58H57.4Z', 'woodMid'),
  line('M5 38L3.6 56M6.6 41L5.8 52', 'woodLight', 0.9),
  // Manopole, levette e schermo
  fill('M10 38.6H22V43.4H10Z', 'void'),
  fill('M10.8 39.4H21.2V42.6H10.8Z', 'leafDark'),
  line('M12 41.6L13.6 40.4L15 41.8L16.6 40L18 41.6L20 40.6', 'leafLight', 0.9),
  fill(`${disc(26, 41, 2.4)}${disc(32, 41, 2.4)}${disc(38, 41, 2.4)}`, 'void'),
  fill(`${disc(26, 41, 1.6)}${disc(32, 41, 1.6)}${disc(38, 41, 1.6)}`, 'steel'),
  line('M26 41L25.2 39.8M32 41L33 40M38 41V39.6', 'white', 0.9),
  line('M43 39V43M46 39V43M49 39V43M52 39V43', 'void', 1.6),
  line('M42.4 40H43.6M45.4 42H46.6M48.4 39.6H49.6M51.4 41.4H52.6', 'blood', 1.7),
  // La fila di spie, dal verde al rosso
  line('M11 45H11.1M14 45H14.1', 'leaf', 1.3),
  line('M17 45H17.1M20 45H20.1', 'gold', 1.3),
  line('M23 45H23.1', 'blood', 1.3),
  // Tasti
  fill('M8 47H56L57 57H7Z', 'void'),
  fill('M8.8 47.6H55.2L56 56H8Z', 'ink'),
  fill('M8.2 54H55.8L56 56H8Z', 'steelLight'),
  // Un accordo premuto, che si accende
  fill('M20.6 47.6H25.6L25.4 56H20.2ZM30.7 47.6H35.7V56H30.6ZM40.7 47.6H45.6L46 56H40.8Z', 'mana'),
  fill('M20.6 47.6H25.6V49H20.5ZM30.7 47.6H35.7V49H30.7ZM40.7 47.6H45.6V49H40.7Z', 'manaLight'),
  line('M13.6 47.6L13.2 56M18.6 47.6L18.4 56M23.6 53V56M28.6 47.6V56M33.6 53V56M38.4 47.6V56M43.4 53V56M48.6 47.6L49 56M52.6 47.6L53 56', 'steelMid', 0.9),
  fill('M12 47H15.2V52.6H12ZM17 47H20.2V52.6H17ZM27 47H30.2V52.6H27ZM36.8 47H40V52.6H36.8ZM47 47H50.2V52.6H47ZM51.6 47H54.6V52.6H51.6Z', 'void'),
  line('M12.8 47.8V51M17.8 47.8V51M27.8 47.8V51M37.6 47.8V51M47.8 47.8V51', 'steelMid', 0.9),
  // Piedini
  fill('M6 57.6H12V60.4H6ZM52 57.6H58V60.4H52Z', 'void'),
]);

const MACHINE = 'M12 30H52L58 44L61 56V60H3V56L6 44Z';
const PAPER = 'M17 3H44L48 7V28H17Z';

/** Macchina da scrivere: la pagina dice sempre che era una notte buia */
export const ART_TYPEWRITER: Art = art([
  outline(PAPER, 3.6),
  outline('M5 19H59V29H5Z', 3.6),
  outline(MACHINE),
  // Il foglio, con l'angolo piegato e una parola cancellata
  fill(PAPER, 'boneLight'),
  fill('M42 3.6H44L48 7V28H42Z', 'bone'),
  fill('M44 3V7H48Z', 'boneDark'),
  line('M21 7.4H33M21 11H43M21 14.6H29M36 14.6H44', 'steelMid', 1.3),
  line('M31 14.6H34.4', 'blood', 2),
  line('M21 18H38', 'steelMid', 1.3),
  line('M18 4V20', 'white', 1),
  // Rullo e pomelli
  fill('M10 21H54V28H10Z', 'steelDark'),
  fill('M10 21H54V23H10Z', 'steelMid'),
  line('M11 21.8H52', 'steel', 1),
  fill('M4.6 19.6H10V28.4H4.6ZM54 19.6H59.4V28.4H54Z', 'void'),
  fill('M5.4 20.4H9.4V27.6H5.4ZM54.6 20.4H58.6V27.6H54.6Z', 'goldMid'),
  line('M6.4 21V27M55.6 21V27', 'goldLight', 1.1),
  line('M8 21V27M57.4 21V27', 'goldDark', 1),
  // Leva del ritorno e campanella
  line('M8 20L3.6 12.4L7 9.6', 'void', 4.4),
  line('M8 20L3.6 12.4L7 9.6', 'steelLight', 2),
  outline('M51 18.6Q51 12 55 12Q59 12 59 18.6Z', 2.6),
  fill('M51 18.6Q51 12 55 12Q59 12 59 18.6Z', 'gold'),
  fill('M56 12.2Q59 13 59 18.6H56.4Z', 'goldMid'),
  line('M52.6 17Q52.8 13.8 54.6 13.4', 'white', 1),
  line('M61.4 10.6L62.4 9.4M55 9V7.4M49.4 11L48.6 9.8', 'goldLight', 1.3),
  // Il corpo smaltato
  fill(MACHINE, 'skyDark'),
  fill('M12 30H52L55 37H9Z', 'skyMid'),
  fill('M12 30H34L16 56H3L6 44Z', 'skyMid'),
  fill('M52 30L58 44L61 56V60H52L54 46L48 30Z', 'night', 0.55),
  line('M12.6 31.4L7.4 44L4.6 55.6M13 31.2H49', 'skyLight', 1.4),
  // Il cesto dei martelletti, uno alzato a meta' lettera
  fill('M18 30H46L42 38H22Z', 'void'),
  line('M22 31L27 37M26 31L29.4 37M30 31L31 37M38 31L34.6 37M42 31L37 37', 'steel', 1.1),
  line('M33 37L34 24.6', 'void', 3.4),
  line('M33 37L34 24.6', 'steelLight', 1.4),
  fill('M32.2 22.6H36V26H32.2Z', 'void'),
  fill('M33 23.2H35.2V25.2H33Z', 'steelLight'),
  // Bobine del nastro
  fill(`${disc(15, 34, 3.4)}${disc(49, 34, 3.4)}`, 'void'),
  fill(`${disc(15, 34, 2.4)}${disc(49, 34, 2.4)}`, 'blood'),
  fill(`${disc(15, 34, 0.9)}${disc(49, 34, 0.9)}`, 'steelLight'),
  // Targhetta
  fill('M26 39.4H38V42.6H26Z', 'goldMid'),
  line('M27.4 41H36.6', 'goldDark', 1.1),
  // Tasti tondi su tre file, uno sbiadito e uno caduto
  fill('M9 43.6H55L58 57H6Z', 'void', 0.55),
  line('M13 46.4H13.1M19.4 46.4H19.5M25.8 46.4H25.9M32.2 46.4H32.3M38.6 46.4H38.7M45 46.4H45.1M51.4 46.4H51.5M12 51H12.1M18.8 51H18.9M25.6 51H25.7M32.4 51H32.5M39.2 51H39.3M46 51H46.1M52.8 51H52.9', 'void', 5.4),
  line('M13 46.4H13.1M19.4 46.4H19.5M25.8 46.4H25.9M38.6 46.4H38.7M45 46.4H45.1M51.4 46.4H51.5M12 51H12.1M18.8 51H18.9M25.6 51H25.7M32.4 51H32.5M39.2 51H39.3M46 51H46.1', 'steelLight', 4),
  line('M13 46.2H13.1M19.4 46.2H19.5M25.8 46.2H25.9M38.6 46.2H38.7M45 46.2H45.1M51.4 46.2H51.5M12 50.8H12.1M18.8 50.8H18.9M25.6 50.8H25.7M32.4 50.8H32.5M39.2 50.8H39.3M46 50.8H46.1', 'boneLight', 2.6),
  line('M32.2 46.4H32.3', 'goldLight', 4),
  line('M52.8 51H52.9', 'steelMid', 2),
  line('M12.8 46.4H13.2M19.2 46.6H19.6M25.6 46.4H26M38.4 46.4H38.8M44.8 46.4H45.2M51.2 46.4H51.6M18.6 51H19M25.4 51H25.8M32.2 51H32.6M39 51H39.4M45.8 51H46.2', 'steelMid', 1),
  line('M20 55.6H44', 'void', 4),
  line('M20 55.4H44', 'boneLight', 2.2),
  line('M36 55.8H44', 'boneDark', 1.2),
  fill('M4 57.6H60V60H4Z', 'void', 0.5),
]);
