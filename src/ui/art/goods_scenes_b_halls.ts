/** Diorami in vetrina, da un ripiano: la torre, il trono, la stazione. */

import { type Art, art } from './art';
import { box, contourOf, disc, fill, gear, line, spokes, stamp } from './goods_scenes_b_kit';

/** Torre dell'orologio: il tetto, il quadrante, e la pancia aperta con le ruote */
export const ART_CLOCKTOWER: Art = art([
  contourOf('M6 60V54L11 52V28L6 26L10 21L20 16L29 4L32 2L35 4L44 16L54 21L58 26L53 28V52L58 54V60Z'),
  line('goldMid', 1.4, 'M32 8V2.6'), fill('gold', disc(32, 3, 1.6)),
  fill('manaDark', 'M32 6L43.4 17.4L55 22.6L56.6 25.6H7.4L9 22.6L20.6 17.4Z'), fill('manaMid', 'M32 6L20.6 17.4L9 22.6L7.4 25.6H24L30 15Z'), line('mana', 0.9, 'M31 7.4L20.4 18L9.4 22.8'), line('night', 0.9, 'M28 13L22 25M34 12L37 25M40 17L46 25M22 18.6L15 25M30.6 18L30 25'),
  fill('goldMid', 'M7 25.4H57V28H7Z'), fill('gold', 'M7 25.4H57V26.4H7Z'),
  fill('woodDark', 'M12 28H52V54H12Z'), fill('woodMid', 'M12 28H15.4V54H12ZM48.6 28H52V54H48.6Z'), line('wood', 0.9, 'M12.6 28.4V53.6M49.2 28.4V53.6'), line('void', 0.7, 'M16 40H48M16 45H48M16 50H48M20 40V45M44 40V45M18 45V50M46 45V50M22 35V40M42 35V40M16 35H48'),
  // Ruote nella pancia
  fill('void', 'M17 41H47V54H17Z'), fill('steelMid', gear(40, 48, 5.4, 10, 1.8, 0.2)), fill('steelDark', disc(40, 48, 3.6)), line('steelLight', 0.9, spokes(40, 48, 0, 4, 4, 0.3)), fill('steelLight', disc(40, 48, 1.1)),
  fill('goldDark', gear(27, 48, 7, 14, 2)), fill('goldMid', disc(27, 48, 6.2)), fill('void', disc(27, 48, 4.4)), line('gold', 1.3, spokes(27, 48, 0, 5, 6)), fill('goldLight', disc(27, 48, 1.4)), line('goldLight', 0.8, 'M21.4 46.4A5.8 5.8 0 0 1 26 42.3'),
  // Quadrante
  fill('void', disc(32, 29, 13)), fill('goldDark', disc(32, 29, 11.8)), fill('goldMid', disc(32, 29, 11)), line('goldLight', 0.9, 'M21.6 26A10.8 10.8 0 0 1 30 18.4'), fill('skyDark', disc(32, 29, 9)), fill('skyMid', 'M23.2 27.4A9 9 0 0 1 39 23.4L25 35A9 9 0 0 1 23.2 27.4Z'),
  line('boneLight', 1.3, spokes(32, 29, 6.8, 8.4, 4)), line('bone', 0.8, spokes(32, 29, 7.4, 8.4, 12)), line('void', 2.4, 'M32 29.6V22.6M32 29L37 31.6'), line('boneLight', 1.2, 'M32 29.6V23M32 29L36.6 31.4'), fill('gold', disc(32, 29, 1.4)),
  // Pendolo, lanterna, gufo
  line('void', 2.4, 'M33.6 41L34.4 50'), line('gold', 1, 'M33.6 41L34.4 50'), fill('void', disc(34.6, 51, 2.8)), fill('gold', disc(34.6, 51, 1.8)), fill('goldLight', box(33.6, 49.8, 1, 1)),
  fill('void', 'M44.6 21L44 16.6L45.4 13.4L47.4 14.4H49L51 13.4L52.4 16.6L51.8 21.6Z'), fill('wood', 'M45.6 20.6L45.2 16.8L46 14.8L47.4 15.6H49.4L50.6 14.8L51.2 16.8L50.8 21Z'), fill('gold', box(46.2, 16.4, 1.5, 1.5) + box(48.9, 16.4, 1.5, 1.5)), fill('woodLight', 'M47 18.6H49.6L48.4 20.8Z'),
  // Base
  fill('steelMid', 'M7 54.6L12 53H52L57 54.6V59H7Z'), fill('steelLight', 'M7 54.6L12 53H52L57 54.6Z'), fill('steelDark', 'M40 55.6H57V59H40Z'), line('night', 0.8, 'M7 57H57M16 54.6V57M28 54.6V57M40 54.6V57M50 54.6V57M22 57V59M34 57V59M45 57V59'),
]);

/** Il trono vuoto, con la vetrata alle spalle e la corona per terra */
export const ART_THRONE: Art = art([
  contourOf('M5 60V54L10 51V24Q11 9 32 3Q53 9 54 24V51L59 54V60Z'),
  fill('steelMid', 'M11 52V24Q12 10.6 32 4.6Q52 10.6 53 24V52Z'), fill('steel', 'M11 52V24Q12 10.6 32 4.6L32 7Q14.6 12.6 14 24V52Z'), fill('steelDark', 'M53 52V24Q52 10.6 32 4.6L32 8Q48.6 12.6 49 24V52Z'), line('night', 0.8, 'M11 34H15M11 43H15M49 30H53M49 40H53M16 14l3 2.4M46 13l-2.4 3'),
  fill('skyDark', 'M15.6 52V25Q16 14 32 8.6Q48 14 48.4 25V52Z'), fill('skyMid', 'M15.6 34L30 26L48.4 31V41L32 36L15.6 44Z'),
  // Vetri rimasti
  fill('blood', 'M31 10L24 13L22 21L30 24Z'), fill('mana', 'M33 10L40 13L42 21L34 24Z'), fill('gold', 'M20.6 15.4L16.6 24L17 31L21 22Z'), fill('leafMid', 'M43.4 15.4L47.4 24L47 33L43 22Z'), fill('manaMid', 'M16 44L20 38L19 51H16Z'), fill('bloodMid', 'M48 46L44.6 40L45 51H48Z'), fill('bloodLight', 'M29 12L25 14L24 18Z'), fill('manaLight', 'M34 12L38 13.6L35 17Z'),
  line('void', 1.3, 'M32 8.6V26M15.6 32H22M42 34H48.4M22 21L30 24.6L34 24.6L42 21M24 13L22 21L17 31M40 13L42 21L47 33'),
  // Drappo strappato
  fill('void', 'M9 12H22V33L19 30.4L17 37L14 32L11.6 38L9 35Z'), fill('bloodMid', 'M10.4 13.4H20.6V30L18.4 28.4L16.8 33.6L14 29.4L11.6 34.4L10.4 33Z'), fill('blood', 'M10.4 13.4H14V29.4L11.6 34.4L10.4 33Z'), line('goldMid', 1.6, 'M8.4 13H22.6'), fill('gold', stamp('m0 0l-2.6 -2.4l1.4 -.2l-.4 -2.4l1.6 1.4l1.6 -1.4l-.4 2.4l1.4 .2z', [15.8, 24])),
  // Trono
  fill('void', 'M20 54V38H23.4V27L20.6 18.4L25 21.4L28 14.4L30.4 19L32.4 11.6L34.4 19L37 14.4L40 21.4L44.2 18.4L41.4 27V38H45V54Z'), fill('goldMid', 'M24.8 53V26.6L23 21.4L26 23.4L28.2 17.6L30.8 22L32.4 15.6L34 22L36.8 17.6L39 23.4L42 21.4L40 26.6V53Z'), fill('goldLight', 'M24.8 40V26.6L23 21.4L26 23.4L28.2 17.6L28.6 20L26.6 27V40Z'), fill('goldDark', 'M40 26.6L42 21.4L39 23.4L38 27V53H40Z'),
  fill('void', 'M27.6 42V29Q32.4 23.6 37 29V42Z'), fill('blood', 'M28.6 42V29.6Q32.4 25.4 36 29.6V42Z'), fill('bloodDark', 'M33.6 27.4Q35 28 36 29.6V42H33Z'), fill('gold', stamp('m0 0h1.2v1.2h-1.2z', [30, 31], [33.8, 31], [31.9, 34], [30, 37], [33.8, 37])),
  fill('void', 'M22.6 41H42V47H22.6Z'), fill('blood', 'M24 42H40.6V45H24Z'), fill('bloodLight', 'M24 42H34V43H24Z'), fill('goldMid', 'M21.2 39.4H25.4V53H21.2ZM39.4 39.4H43.6V53H39.4Z'), fill('goldLight', 'M21.2 39.4H25.4V40.8H21.2ZM39.4 39.4H43.6V40.8H39.4Z'), fill('goldDark', 'M24 47H40.6V53H24ZM42.4 41H43.6V53H42.4Z'), fill('sky', stamp('m0 0l1.6 -2l1.6 2l-1.6 2z', [30.8, 21.4], [30.8, 50])),
  // Gradini, tappeto, macerie, corona
  fill('steelMid', 'M13 52.4H51V56H56V59H8V56H13Z'), line('steelLight', 0.9, 'M13 52.8H51M8 56.4H56'), fill('bloodMid', 'M26 52.4H39L43 59H22Z'), line('goldMid', 0.9, 'M26.8 52.6L23.4 59M38.2 52.6L41.6 59'),
  fill('void', 'M43.6 59.6L42 51.6L45.4 53.6L47.4 49.4L50 53L53.4 50.6L54 54L56.6 53L55 59.6Z'), fill('gold', 'M44.6 58.4L43.6 53.8L46 55.2L47.6 52L50 55L52.6 53L53.4 56L55 55.2L54 58.4Z'), fill('goldLight', 'M44.6 58.4L43.6 53.8L46 55.2V58.4Z'), fill('blood', box(48.6, 56, 1.6, 1.6)),
  fill('void', 'M7 59.6L9 53.6L13 51.6L17 54L19 59.6Z'), fill('steel', 'M8.6 58.6L10 54.4L13 53L16 55L17.4 58.6Z'), fill('steelLight', 'M10 54.4L13 53L14 54.4L11 56Z'),
]);

/** Asteroide con cupola, razzo e pianeta: la stazione, vista da fuori */
export const ART_SPACE: Art = art([
  contourOf('M4 44L8 38L10 22Q10 8 24 6Q34 7 37 15L42 17L48 4L54 14V34L60 40L58 48L48 57L36 61L22 59L10 53Z'),
  fill('night', 'M8 40V22Q9 9 24 7Q36 9 38 20L45 14L54 16V40Z'), fill('ink', stamp('m0 0l-.6 -.6l-2 -.2l2 -.2l.6 -2l.6 2l2 .2l-2 .2z', [41, 24], [12, 34, 0.8])), fill('skyLight', box(38, 28, 1.2, 1.2) + box(42, 30, 1, 1) + box(9.6, 28, 1, 1)),
  // Pianeta con l'anello
  fill('mana', disc(22, 19, 10.4)), fill('manaLight', 'M12 16.4Q14.6 9.4 22 8.6Q27 8.8 30 12Q22 11 12 16.4Z'), fill('manaMid', 'M11.8 21Q21 24 32.2 17.4L32.2 21.6Q22 27.6 12.6 23.4Z'), fill('bloodLight', 'M12 17.6Q22 18.6 31 13.6L32 16Q22 21.6 11.6 20Z'), fill('manaDark', 'M28 10.6Q34 16 31.6 23Q28 29.6 20 29.2Q30 24 28 10.6Z', 0.75),
  line('void', 4.6, 'M7.6 27Q18 29.4 28 22.4Q36 16.6 37 11.4'), line('goldMid', 2.6, 'M7.6 27Q18 29.4 28 22.4Q36 16.6 37 11.4'), line('goldLight', 0.8, 'M8 26.2Q18 28.4 27.4 21.8Q35 16.4 36.4 11.6'),
  // Razzo
  fill('void', 'M48 4L53.4 12L54.4 30L59 37V43L52.4 40H44L37.6 43V37L42 30L42.8 12Z'), fill('steelLight', 'M48 6L52 13L53 39H43.4L44.2 13Z'), fill('ink', 'M48 6L46.4 13L46.6 39H43.4L44.2 13Z'), fill('steel', 'M50.4 11L52 13L53 39H50.6Z'), fill('blood', 'M48 6L52 13L52.2 16H44L44.2 13ZM42.6 31V38L39 40.4V37.4ZM53.8 31V38L57.6 40.4V37.4Z'), fill('bloodLight', 'M48 6L46.4 13V16H44L44.2 13Z'),
  fill('void', disc(48.2, 21, 3.4)), fill('goldMid', disc(48.2, 21, 2.7)), fill('skyDark', disc(48.2, 21, 1.8)), fill('skyLight', box(47, 19.8, 1.4, 1.2)), line('steelMid', 0.7, 'M44 27H52.6M43.8 33H52.8'), fill('void', 'M47.6 32H49V39.6H47.6Z'),
  // Asteroide
  fill('steelDark', 'M5 44L9 39.4L20 38L34 39L46 38L55 39L59 41L57 47.4L47.4 56L36 59.6L22 58L11 52Z'), fill('steelMid', 'M5 44L9 39.4L20 38L34 39L46 38L55 39L59 41L48 45L34 47.6L20 46L10 48Z'), fill('steel', 'M5 44L9 39.4L20 38L28 38.6L16 41L9 45.6Z'), fill('night', 'M57 47.4L47.4 56L36 59.6L22 58L32 55.4L44 51Z'),
  fill('void', 'M44 42.6L48 41.2L53 42L51 44L46 44.4ZM16 50.6L20 49L25 50.4L23 53L18 53ZM36 50L39 49L42 50L40 52L37 52Z', 0.85), line('steel', 0.8, 'M44.4 42.6L48 41.4L52.4 42M16.4 50.4L20 49.2L24.4 50.4M36.4 49.8L39 49.2L41.6 50M28 54.6L32 53.6M10 47L13 50'),
  // Cupola
  fill('void', 'M11.6 45V41Q12.4 28 25 27.4Q37.6 28 38.4 41V45Z'), fill('skyDark', 'M14 41Q14.6 30 25 29.4Q35.4 30 36 41Z'), fill('leafDark', 'M15 41L18 35L20.6 37L23 32.4L26.6 35L29 33L31 36.6L33.6 36L35 41Z'), fill('leaf', 'M16.4 41L18.6 37L20.6 39L23 34.4L25 38L24 41ZM27.6 41L29.4 35.6L31.6 39L33 41Z'), fill('blood', box(20.6, 38.4, 1.4, 1.4) + box(30, 38, 1.4, 1.4)), fill('gold', box(26, 38.8, 1.4, 1.4)),
  line('steelLight', 0.9, 'M14 41Q14.6 30 25 29.4Q35.4 30 36 41M25 29.4V41M25 29.4Q19 32 18.8 41M25 29.4Q31 32 31.2 41'), line('skyLight', 1.2, 'M16 36.6Q17.4 33 20.4 31.4'), fill('steelLight', 'M13 40.6H37V42H13Z'), fill('steel', 'M13 42H37V44H13Z'), fill('gold', stamp('m0 0h2v1.2h-2z', [15, 42.4], [19, 42.4], [29, 42.4], [33, 42.4])), fill('skyMid', box(23, 41.6, 4, 2.4)),
  // Cristalli
  fill('void', stamp('m0 0l-2.4 -5l1.4 -5l2 -2l2 3l0 9z', [41, 47, 1.1], [9, 46, 0.8])), fill('mana', stamp('m0 0l-2 -5l1.4 -4.4l1.6 -1.6l1.6 2.6l0 8.4z', [41.2, 46.4, 0.94], [9.2, 45.6, 0.66])), fill('manaLight', stamp('m-.4 -1l-1.4 -4l1.4 -4.4l1 -1z', [41.2, 46.4, 0.94], [9.2, 45.6, 0.66])),
]);
