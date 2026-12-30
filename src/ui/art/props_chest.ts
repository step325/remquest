import { type Art, art, type ColorName, type Shape } from './art';
import { disc, fill, line, outline } from './props_base';

/* Lo scrigno: la cassa e' la stessa nelle due figure, cosi' aprirlo e' un cambio secco. */

const BODY = 'M6 36H58L56 60H8Z';
const LID = 'M4 36V25Q4 9 19 9H45Q60 9 60 25V36Z';

type Point = readonly [x: number, y: number];

/** Punti tondi: un tratto quasi nullo a estremi tondi pesa un quinto di un cerchio */
export const dots = (points: readonly Point[], color: ColorName, width: number): Shape =>
  line(points.map(([x, y]) => `M${x} ${y}h0.1`).join(''), color, width);

const body: readonly Shape[] = [
  fill(BODY, 'woodMid'),
  fill('M6 36H58L57.6 43H6.6Z', 'wood'),
  fill('M7.5 53H56.5L56 60H8Z', 'woodDark', 0.5),
  line('M7.5 44H56.5M8 52H56', 'woodDark', 1.4),
  line('M20 47.5H26M39 55.8H45M22 56H28M40 48H44.5', 'woodDark', 1),
  // Le fasce di ferro dorato, con il filo di luce a sinistra e l'ombra a destra
  fill('M10 36H18L18.4 60H11ZM46 36H54L53 60H45.6Z', 'goldMid'),
  fill('M10 36H15L15.8 60H11ZM46 36H51L50 60H45.6Z', 'gold'),
  line('M11 38L11.8 58.6M47 38L46.6 58.6', 'goldLight', 1.1),
  dots([[14.4, 41], [14.8, 48], [15, 55.5], [49.8, 41], [49.4, 48], [49, 55.5]], 'goldDark', 1.8),
];

const lock: readonly Shape[] = [
  outline('M25 32H39V44L32 49L25 44Z', 3),
  fill('M25 32H39V44L32 49L25 44Z', 'gold'),
  fill('M39 32V44L32 49L27.5 45.8L36 43V32Z', 'goldMid'),
  line('M26 43.3V33H35', 'goldLight', 1.2),
  fill(`${disc(32, 38, 2.4)}M31 39H33L34 44H30Z`, 'void'),
];

// Aperto, la serratura resta sulla cassa e lascia libero il tesoro
const lockOpen: readonly Shape[] = [
  outline('M26 40H38V51L32 55L26 51Z', 3),
  fill('M26 40H38V51L32 55L26 51Z', 'gold'),
  fill('M38 40V51L32 55L28 52.3L35.6 50V40Z', 'goldMid'),
  line('M27 50V41H34.6', 'goldLight', 1.2),
  fill(`${disc(32, 45.4, 2)}M31.2 46H32.8L33.6 50.6H30.4Z`, 'void'),
];

export const CHEST_CLOSED_ART: Art = art([
  outline(BODY + LID),
  ...body,
  fill(LID, 'woodMid'),
  fill('M6 24Q6 11 19 11H45Q58 11 58 24Z', 'wood'),
  fill('M10 16Q13 11 19 11H45Q51 11 54 16Z', 'woodLight'),
  line('M9.5 17H54.5M6 24.5H58', 'woodDark', 1.4),
  line('M22 14H28M36 20.5H43M21 21H25M38 27.6H43', 'woodDark', 1),
  fill('M60 25V36H55V25Q55 14 48 9.4Q60 11 60 25Z', 'woodDark', 0.4),
  fill('M10 36V25Q10 13 16 9.3Q18 9 24 9Q18 14 18 25V36ZM54 36V25Q54 13 48 9.3Q46 9 40 9Q46 14 46 25V36Z', 'goldMid'),
  fill('M10 36V25Q10 13 16 9.3Q18 9 21 9Q15 14 15 25V36ZM51 36V25Q51 14 45 9H40Q46 14 46 25V36Z', 'gold'),
  line('M11 30V25Q11 14 17 10.2M47 30V25Q47 15 43 10.4', 'goldLight', 1.1),
  // Il bordo del coperchio, che sporge sulla cassa e le fa ombra
  fill('M6 37H58L57.8 40H6.2Z', 'void', 0.5),
  fill('M4 31H60V37H4Z', 'goldMid'),
  fill('M4 31H60V34H4Z', 'gold'),
  line('M5 31.8H58', 'goldLight', 1.1),
  dots([[8, 34.4], [21, 34.4], [43, 34.4], [56, 34.4]], 'goldDark', 1.8),
  ...lock,
]);

const OPEN_LID = 'M7 34L4 17Q4 4 18 4H46Q60 4 60 17L57 34Z';
const HEAP = 'M9 38Q10 31 17 29Q22 22 32 22Q43 22 48 28Q55 31 55 38Z';
const CROWN = 'M15.5 30L12 15L19 20L23 11L28 18.5L34.5 13L34 28.5Z';
const DIAMOND = 'M39 17H49L53.5 22L45 33L35.5 22Z';

/** Uno strato di monete in tre soli tracciati */
export const coins = (points: readonly Point[]): readonly Shape[] => [
  dots(points, 'goldDark', 8.6),
  dots(points, 'gold', 6.6),
  line(points.map(([x, y]) => `M${x - 2} ${y}q0 -2 2 -2`).join(''), 'goldLight', 1.1),
];

export const CHEST_OPEN_ART: Art = art([
  outline(BODY + OPEN_LID),
  fill(OPEN_LID, 'gold'),
  fill('M46 4Q60 4 60 17L57 34H52L55 17Q55 8 46 4Z', 'goldMid'),
  line('M5.4 17Q5.4 5.4 18 5.4H45', 'goldLight', 1.2),
  // L'interno di velluto, con le pieghe
  fill('M11 34L8.5 17Q8.5 8.5 18 8.5H46Q55.5 8.5 55.5 17L53 34Z', 'bloodDark'),
  fill('M14 34L12 18Q12 12 19 12H45Q52 12 52 18L50 34Z', 'bloodMid'),
  line('M32 12V24M22.5 12.6L25 24M41.5 12.6L39 24', 'bloodDark', 1.4),
  fill(HEAP, 'goldMid'),
  outline(CROWN, 3),
  fill(CROWN, 'gold'),
  fill('M34.5 13L34 28.5L27 29L28 18.5Z', 'goldMid'),
  line('M13.8 18.4L16.6 28', 'goldLight', 1.2),
  fill(`${disc(12.4, 14.6, 1.8)}${disc(23, 10.6, 1.8)}${disc(34.6, 12.6, 1.8)}`, 'goldLight'),
  fill('M24.5 21L27 24L24.5 27L22 24Z', 'blood'),
  outline(DIAMOND, 3),
  fill(DIAMOND, 'sky'),
  fill('M39 17H49L47 22H41L35.5 22Z', 'skyLight'),
  fill('M49 17L53.5 22L45 33L47 22Z', 'skyMid'),
  line('M41 18.4H44', 'white', 1.2),
  ...coins([[13, 32], [22, 30], [42, 31], [51, 32]]),
  ...coins([[17, 36], [27, 34], [37, 35], [47, 36]]),
  outline('M29 28H35L37 31L32 36L27 31Z', 2.4),
  fill('M29 28H35L37 31L32 36L27 31Z', 'blood'),
  fill('M29 28H35L33 31H27Z', 'bloodLight'),
  ...body,
  fill('M6 36H58V38.6H6Z', 'goldMid'),
  line('M7 36.6H57', 'goldLight', 1.2),
  ...lockOpen,
  // Il tesoro trabocca sul davanti
  ...coins([[21.5, 39], [44, 40]]),
]);
