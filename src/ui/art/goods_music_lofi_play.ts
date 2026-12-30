/** Copertine lo-fi di ritrovo: il caffe' della gilda e la sala giochi chiusa. */

import type { Art } from './art';
import { box, cover, disc, fill, gon, line, outline, star } from './goods_music_kit';

const CUP = 'M6 27H44Q44 48 34 54H16Q6 48 6 27Z';
const PLATE = 'M2.6 52H61.4L56 58.4L48 60H16L8 58.4Z';
const HANDLE = 'M43 31Q55 28 54 37Q52 45 40 45';

/** Caffe' della gilda: lo stemma sulla tazza, il cuore nella schiuma */
export const ART_COFFEE: Art = cover({ x: 44, y: 18, label: ['woodMid', 'wood', 'woodLight'] }, [
  outline(PLATE),
  line(HANDLE, 'void', 9),
  outline(`${CUP}${gon(25, 27, 20, 20, 6.4)}`),
  // Piattino
  fill(PLATE, 'steel'),
  fill('M2.6 52H61.4L59.4 54.4H4.6Z', 'ink'),
  fill('M44 54.4H59.4L56 58.4L48 60H38Z', 'steelMid'),
  line('M6 56H50', 'gold', 1.1),
  fill('M12 52Q26 56.6 42 52Z', 'steelDark'),
  // Manico
  line(HANDLE, 'bloodMid', 5),
  line('M44 30Q53.4 28 53 35', 'bloodLight', 1.3),
  // Tazza smaltata
  fill(CUP, 'blood'),
  fill('M44 27Q44 48 34 54H26Q36 46 36 27Z', 'bloodMid'),
  fill('M44 27Q44 48 34 54H31Q40 46 40.6 27Z', 'bloodDark'),
  line('M8.4 33Q9.6 44 16 50', 'bloodLight', 1.8),
  line('M12.6 35.4Q13.2 40 15 43', 'white', 1.1),
  // Sbeccatura e colatura
  fill('M31 33.4Q33.4 36 32.6 41Q31.4 42.8 30.4 41Q30.4 36 28.6 33.4Z', 'woodDark'),
  // Stemma della gilda
  fill('M16.4 35.6L23 34L29.6 35.6Q30 45 23 49.6Q16 45 16.4 35.6Z', 'void'),
  fill('M17.6 36.6L23 35.2L28.4 36.6Q28.6 44.2 23 48Q17.4 44.2 17.6 36.6Z', 'goldMid'),
  fill('M17.6 36.6L23 35.2V48Q17.4 44.2 17.6 36.6Z', 'gold'),
  line('M20.2 38.4L26 44.4M25.8 38.4L20 44.4', 'void', 2.4),
  line('M20.2 38.4L25.4 43.8M25.8 38.4L20.6 43.8', 'ink', 1),
  line('M24.4 44.4L26 42.8M21.6 44.4L20 42.8', 'bloodDark', 1),
  // Bocca della tazza, caffe', schiuma a cuore
  fill(gon(25, 27, 19.6, 20, 6), 'bloodLight'),
  fill(gon(25, 27.2, 17.6, 20, 4.8), 'bloodDark'),
  fill(gon(25, 27.8, 16.4, 20, 4), 'woodDark'),
  fill(gon(25, 28.2, 14.8, 18, 3.4), 'wood'),
  fill('M25 31.4L15.6 28Q15.4 25.4 20 25.4Q23.6 25.4 25 27Q26.4 25.4 30 25.4Q34.6 25.4 34.4 28Z', 'boneLight'),
  line('M19 27.2Q21.4 26.6 23.6 28.2M31 27.2Q28.4 26.6 26.4 28.2', 'woodLight', 0.9),
  // Vapore, che prende la forma di una nota
  line('M13 22Q9 18 13 14Q16.6 10 13 5.6', 'void', 5),
  line('M13 22Q9 18 13 14Q16.6 10 13 5.6', 'steelLight', 2.2),
  line('M12.6 20.6Q10.6 18 13.4 14.8', 'white', 1),
  line('M24.4 19V7Q29 8 29.4 12.4', 'void', 5),
  fill(gon(22, 19.4, 4.6, 12, 3.8), 'void'),
  line('M24.4 19V7Q29 8 29.4 12.4', 'ink', 2),
  fill(gon(22, 19.4, 3.2, 12, 2.4), 'ink'),
  // Cucchiaino e biscotto morso
  line('M37 57.4L55 50.6', 'void', 4),
  line('M37 57.4L54 51', 'steelLight', 1.7),
  fill('M46 47.4L50 44L56 44.6L60 48L59 53L54 55.6L49 54.6L48.4 52L46.6 51.6Z', 'void'),
  fill('M47.6 47.8L50.4 45.4L55.6 45.8L58.6 48.6L57.8 52.2L53.8 54.2L50 53.4L50.6 51.4L48 50.6Z', 'woodLight'),
  fill('M58.6 48.6L57.8 52.2L53.8 54.2L50 53.4L50.2 52.4Q55.6 52.4 55.6 45.8Z', 'wood'),
  fill(box([51, 47, 1.6, 1.4], [54.4, 49.4, 1.6, 1.4], [51.8, 50.4, 1.4, 1.2]), 'woodDark'),
]);

const FRONT = 'M6 5H34V15L32 17V33L38 38V43L34 45V59.6H6V45L4 43V38L8 33V17L6 15Z';
const FLANK = 'M34 5L43 9V18L41 20V33L46 39V43L43 45.6V56L34 59.6V45L38 43V38L32 33V17L34 15Z';
const INVADER = 'M16.6 22H18V23.4H22V22H23.4V23.4H24.8V26.4H23.4V27.8H21.8V26.4H18.2V27.8H16.6V26.4H15.2V23.4H16.6Z';

/** Sala giochi chiusa: un cabinato acceso, uno sgabello, un gettone per terra */
export const ART_ARCADE: Art = cover({ x: 46, y: 20, label: ['bloodMid', 'blood', 'bloodLight'] }, [
  outline(`${FRONT}${FLANK}`),
  // Fianco dipinto
  fill(FLANK, 'manaDark'),
  fill('M34 45.6L43 43.4V56L34 59.6Z', 'night'),
  line('M35.6 7.4L41.6 10.2V17.4', 'manaMid', 1.1),
  fill('M34.6 20L39.4 19V31.4L35.4 29Z', 'manaMid'),
  fill('M39 21L36 25.6H37.8L36.4 30L39.4 25H37.8Z', 'gold'),
  // Fronte
  fill(FRONT, 'manaMid'),
  fill('M6 45H34V59.6H6Z', 'manaDark'),
  fill('M6 45H10V59.6H6ZM6 15L8 17V33L4 38H6.4L10 33.6V16.4Z', 'mana'),
  line('M6.8 46V58.6', 'manaLight', 1),
  // Insegna luminosa
  fill(box([6, 5, 28, 10]), 'void'),
  fill(box([7.2, 6.2, 25.6, 7.6]), 'gold'),
  fill('M7.2 6.2H32.8L28 9.6H7.2Z', 'goldLight'),
  fill('M11 12.6L10 8.4L12.6 10L14 7.4L15.4 10L18 8.4L17 12.6Z', 'bloodMid'),
  line('M21 8.8H29.6M21 11.4H27', 'bloodMid', 1.5),
  // Schermo
  fill('M9 17H31V32.4H9Z', 'void'),
  fill('M10.6 18.4H29.4V31.4H10.6Z', 'night'),
  fill('M10.6 18.4H29.4L10.6 28Z', 'skyDark'),
  fill(INVADER, 'leaf'),
  fill(box([17.6, 24.4, 1.2, 1.2], [21.2, 24.4, 1.2, 1.2]), 'night'),
  fill(box([12, 20, 2, 1.2], [26, 20, 2, 1.2], [26.6, 24, 1.6, 1.2]), 'blood'),
  line('M20 28.6V29', 'white', 1),
  fill('M18 31H22V30H20.8V29.2H19.2V30H18Z', 'sky'),
  line('M11.4 23.6V19.2H16', 'skyLight', 0.9),
  // Plancia: leva e pulsanti
  fill('M8 33H32L38 38H4Z', 'steelMid'),
  fill('M8 33H20L12 38H4Z', 'steel'),
  fill('M4 38H38V43L34 45H6L4 43Z', 'steelDark'),
  line('M4.8 38.6H37.4', 'steelLight', 1.1),
  line('M12 36.4V31.6', 'void', 3.4),
  line('M12 36.4V31.6', 'steelLight', 1.3),
  fill(gon(12, 30, 3.2, 10), 'void'),
  fill(gon(12, 30, 2.3, 10), 'blood'),
  line('M11.3 29.3H11.4', 'white', 1.1),
  line('M20.4 36H20.6M25 36H25.2M29.6 36H29.8', 'void', 3.8),
  line('M20.4 35.7H20.6', 'gold', 2.4),
  line('M25 35.7H25.2', 'leaf', 2.4),
  line('M29.6 35.7H29.8', 'sky', 2.4),
  line('M8 41.6H34', 'gold', 1.1),
  // Gettoniera
  fill(box([12, 47, 16, 10.6]), 'void'),
  fill(box([13.2, 48.2, 6.2, 8.2], [20.6, 48.2, 6.2, 8.2]), 'steelMid'),
  line('M13.8 48.8H18.6M21.2 48.8H26', 'steelLight', 0.9),
  fill(box([15, 50, 2.6, 2.6], [22.4, 50, 2.6, 2.6]), 'flame'),
  line('M16.3 50.4V52.2M23.7 50.4V52.2', 'goldLight', 0.9),
  fill(box([14.6, 54, 3.6, 1.4], [22, 54, 3.6, 1.4]), 'void'),
  // Sgabello e bibita dimenticata
  line('M52 47L48.6 59M56 47L59.6 59M50.4 54.6H57.8', 'void', 5),
  line('M52 47L48.6 58.6M56 47L59.6 58.6M50.4 54.6H57.8', 'steel', 1.8),
  fill('M46.4 42H61.6V47L59 49H49L46.4 47Z', 'void'),
  fill('M47.8 43.2H60.2V46.4L58.4 47.6H49.6L47.8 46.4Z', 'blood'),
  line('M48.6 43.8H57', 'bloodLight', 1.1),
  line('M55.4 34L57.4 29.6', 'void', 3.4),
  fill('M50.6 33H59L57.8 43H51.8Z', 'void'),
  fill('M52 34.2H57.6L56.8 42H52.8Z', 'ink'),
  fill('M52.3 37H57.3L57 40H52.6Z', 'skyMid'),
  line('M55.4 33.6L57.2 30', 'bloodLight', 1.3),
  // Il gettone caduto e la stella del record
  fill(disc(41.6, 58, 2.6), 'void'),
  fill(disc(41.6, 58, 1.7), 'gold'),
  fill(star(28.8, 27.6, 1.8, 0.8, 5), 'gold'),
]);
