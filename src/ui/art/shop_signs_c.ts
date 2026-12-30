/** L'insegna della Musica: un grammofono, e le note che gli scappano. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const HORN = 'M31 34L24 30Q12 28 5 18L4 10Q16 3 32 6L40 10Q39 24 36 31Z';
const MOUTH = 'M4 10Q16 3 32 6L40 10Q34 17 22 18Q9 19 4 10Z';
const BOX = 'M12 46H52V58L49 61H15L12 58Z';
const LID = 'M9 42H55V47H9Z';
const NOTE = 'M50 8L59 5V18.4A3.4 2.8 0 1 1 56.6 16V10.4L52.4 11.8V21.4A3.4 2.8 0 1 1 50 19Z';

const GRAMOPHONE: Art = art([
  outline(`${HORN}${BOX}${LID}${NOTE}M31 34L38 38M44 42V34`),
  // Il collo di cigno, dal corno alla puntina
  line('M33 31Q38 40 46 36L47 41', 'void', 5),
  line('M33 31Q38 40 46 36L47 41', 'goldMid', 2.6),
  line('M34 32.6Q39 39 45 35.6', 'goldLight', 0.9),
  // Il corno a spicchi, piu' scuro dove gira
  fill(HORN, 'blood'),
  fill('M36 31Q39 24 40 10L33 15L31 34Z', 'bloodDark'),
  fill('M24 30Q12 28 5 18L4 10Q8 16 14 17.6L27 31.4Z', 'bloodLight'),
  line('M14 17.6L28 32M22 18L30 33M31 15.8L32.6 33', 'bloodDark', 1.1),
  fill(MOUTH, 'goldMid'),
  fill('M7 10.4Q17 5 31.4 7.6L36.6 10.2Q31 15 22 15.8Q11 16.4 7 10.4Z', 'night'),
  fill('M12 11Q20 7.6 30 9.4L32.6 10.8Q28 13.6 22 14Q15 14.2 12 11Z', 'void'),
  line('M4.8 10Q16 3.8 31.6 6.8', 'goldLight', 1.2),
  line('M10 11.4L16 11M34 10.6L29 11.4M22 15.4V13.4', 'bloodDark', 1),
  // Il disco sul piatto, di taglio
  fill('M13 41Q31 35.6 50 41L48 43H15Z', 'void'),
  fill('M15 41Q31 37 48 41Q31 43.6 15 41Z', 'steelDark'),
  line('M18 40.8Q30 38.4 44 40.6', 'steel', 0.8),
  fill('M27 40.4Q31 39.2 36 40.4Q31 41.6 27 40.4Z', 'gold'),
  // La cassa: cornice, venature, griglia e manovella
  fill(LID, 'woodLight'),
  fill('M9 45H55V47H9Z', 'woodMid'),
  fill(BOX, 'wood'),
  fill('M44 47H52V58L49 61H44Z', 'woodMid'),
  fill('M12 47H52V48.6H12Z', 'woodDark'),
  line('M15 52Q18 50.6 21 52M15 56.6Q18 55 20 56.4M46 53Q48 52 50 53', 'woodDark', 0.9),
  fill('M24 50.4H40V58.6H24Z', 'void'),
  fill('M25 51.4H39V57.6H25Z', 'goldDark'),
  line('M27.4 51.4V57.6M30.6 51.4V57.6M33.8 51.4V57.6M37 51.4V57.6', 'gold', 1),
  line('M52 53H57V49', 'void', 4),
  line('M52 53H57V49', 'steelLight', 1.8),
  fill(disc(57, 48.4, 2), 'bloodLight'),
  fill('M15 61H20V63H15ZM44 61H49V63H44Z', 'woodDark'),
  // La nota: oro pieno, col taglio di luce
  fill(NOTE, 'gold'),
  fill('M50 8L59 5V7.6L50 10.6Z', 'goldLight'),
  line('M45 26L46.6 24.4M43 21L45 20.6', 'goldLight', 1.2),
]);

export const SIGNS_C = { musica: GRAMOPHONE } as const;
