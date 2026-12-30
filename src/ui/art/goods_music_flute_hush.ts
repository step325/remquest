/** Copertine di quiete: la valle con la sua eco e il bozzolo. */

import type { Art } from './art';
import { box, cover, each, gon, star } from './goods_music_kit';
import { fill, line, outline } from './props_base';

const WEST = 'M3 46L8 27L12 22L16 7L21 17L25 24L31 40V46Z';
const EAST = 'M33 46V40L39 27L43 24L49 11L53 19L57 26L61 46Z';
const SOIL = 'M3 44H61V50L56 55L48 57L42 60H21L14 56L7 55L3 50Z';
const FOAM = 'M24 60.6Q22.6 57.6 25.4 57.4Q27.2 55.4 29.4 57.2Q32 55 34.6 57.2Q37.2 55.4 38.8 57.4Q41.6 57.6 40.4 60.6Z';
const GOAT = 'M6 16.6H12V22.6H10.4V20.4H8V24H6.4V20L5 19L3.4 19.2L3.2 17.2L4.6 15.6L6 12.6L7 13L6.4 15.4Z';
const FIR = 'M0 0H-3L-1.4 -3H-2.4L-0.8 -6H-1.6L0 -9.6L1.6 -6H0.8L2.4 -3H1.4L3 0Z';
const FIRS = [{ x: 8, y: 46 }, { x: 12.6, y: 48 }, { x: 5.6, y: 49, scale: 0.8 }, { x: 57, y: 47, scale: 0.9 }, { x: 53.6, y: 49 }];

/** La valle: il sole tramonta fra i due versanti, l'eco ci mette un po' di piu' */
export const ART_VALLEY: Art = cover({ x: 32, y: 21, label: ['flameDark', 'flame', 'gold'] }, [
  outline(WEST + EAST),
  outline(SOIL),
  // Versante a ponente, in luce
  fill(WEST, 'steelMid'),
  fill('M16 7L12 22L8 27L3 46H12L14 34L18 26L17 18Z', 'steel'),
  fill('M16 7L21 17L25 24L31 40V46H26L22 32L19 26L20 20Z', 'steelDark'),
  fill('M16 7L21 17L19.6 20L17.4 17.6L15 21.4L12.6 19.8Z', 'ink'),
  fill('M16 7L21 17L19.6 20L17.4 17.6Z', 'steelLight'),
  line('M15 11L12.4 21.6L8.6 26.6L6 36', 'steelLight', 1),
  line('M10 31L12 35M20 29L22.6 35M16.6 27L15.6 33', 'night', 0.9),
  // Versante a levante
  fill(EAST, 'steelMid'),
  fill('M49 11L43 24L39 27L33 40V46H40L43 34L47 27L48 20Z', 'steel'),
  fill('M49 11L53 19L57 26L61 46H54L52 34L50 26L51 20Z', 'steelDark'),
  fill('M49 11L53 19L51.4 22L49.6 20L47 23.4L45 20Z', 'ink'),
  fill('M49 11L53 19L51.4 22L49.6 20Z', 'steelLight'),
  line('M48 14.6L43.8 24.4L39.8 27.6L36 36', 'steelLight', 1),
  line('M46 30L44.6 35M55 28L56.6 34', 'night', 0.9),
  // L'eco che rimbalza
  line('M26.6 27Q28.6 30 27.8 33.4M23.8 28.6Q25 30.8 24.6 33M37.4 27Q35.4 30 36.2 33.4M40.2 28.6Q39 30.8 39.4 33', 'goldLight', 1.2),
  // Prati a terrazze
  fill('M3 46Q7 36 16 38Q26 38.6 31 45L28 52H3Z', 'leafMid'),
  fill('M61 46Q57 36 48 38Q38 38.6 33 45L36 52H61Z', 'leafDark'),
  fill('M3 46Q7 36 16 38Q22 38.4 26 41Q14 39.6 3.6 47Z', 'leaf'),
  fill('M61 46Q57 36 48 38Q42 38.4 38 41Q48 39.6 60.6 47Z', 'leafMid'),
  line('M6 45Q14 41 24 43.6M42 43.6Q50 41.6 58 45', 'leafLight', 0.8),
  // Lo zoccolo di terra
  fill(SOIL, 'woodMid'),
  fill('M3 44H12L14 56L7 55L3 50Z', 'wood'),
  fill('M50 46H61V50L56 55L48 57Z', 'woodDark'),
  fill('M3 44H61V48.4L55 50.4L48 48.8L40 50.8L24 50.8L16 48.8L9 50.4L3 48.4Z', 'leafMid'),
  line('M3.8 44.8H24M40 44.8H60', 'leaf', 1.2),
  fill('M8 52L11 51L12.6 53L9.6 54ZM48 53L51.4 52L52 54.4L49 55.4Z', 'steel'),
  line('M17 52V54.4M45 53.4V55.6', 'woodLight', 1),
  // Il fiume, che cade oltre il bordo
  fill('M31.6 38Q28 41 31 43.4Q24 46 24.6 51V59.6H40V51Q40 46 34 43.4Q34 41 32.4 38Z', 'void'),
  fill('M31.8 39Q30 41 32.4 43.4Q25.8 46.4 26 51V60H38.6V51Q38.4 46.4 33 43.4Q33.6 41 32.2 39Z', 'skyMid'),
  fill('M32.4 43.4Q25.8 46.4 26 51V60H29.6V51Q29.8 46.6 33 43.4Z', 'sky'),
  line('M28 52V58M32.4 51V56M36 52.4V59', 'skyLight', 1.3),
  line('M26.4 51Q32 49 38.2 51', 'white', 1.3),
  outline(FOAM, 2.4),
  fill(FOAM, 'ink'),
  line('M27 59.4Q28.4 58 30 59.2M34.4 59.2Q36 58 37.4 59.4', 'steelLight', 0.9),
  // Il ponticello
  line('M27.4 47.4Q32 43.6 37.6 47.4', 'void', 3.4),
  line('M27.4 47.4Q32 43.6 37.6 47.4', 'woodLight', 1.5),
  // La baita accesa
  outline('M41.6 41L46 36.6L50.4 41V47H41.6Z', 2.6),
  fill('M42.6 40.6H49.4V47H42.6Z', 'wood'),
  fill('M47.4 40.6H49.4V47H47.4Z', 'woodMid'),
  fill('M41 41.4L46 36.4L51 41.4H48.6L46 39L43.4 41.4Z', 'blood'),
  fill(box([44.2, 42.4, 3, 2.6]), 'goldLight'),
  line('M45.7 42.4V45', 'woodDark', 0.7),
  // Abeti
  outline(each(FIR, FIRS), 2.2),
  fill(each(FIR, FIRS), 'leafDark'),
  fill(each('M0 0H-3L-1.4 -3H-2.4L-0.8 -6H-1.6L0 -9.6Z', FIRS), 'leafMid'),
  // Una capra, dove non dovrebbe stare
  outline(GOAT, 2.6),
  fill(GOAT, 'boneLight'),
  line('M6.8 20.2H11', 'boneDark', 0.8),
  line('M4.8 17.4H4.9', 'void', 0.8),
]);

const BRANCH = 'M3 8Q12 5 22 8.4Q32 11.4 42 7.4Q52 4 60 8.6';
const SHELL = 'M30 12Q36 15 41.6 25Q47 37 41 49Q36 58 30 61Q24 58 19 49Q13 37 18.4 25Q24 15 30 12Z';
const FOLD = 'M14.8 37Q14.6 31 17.6 25.6';

/** Bozzolo: fuori e' lunedi', dentro non e' ancora niente */
export const ART_COCOON: Art = cover({ x: 45, y: 40, label: ['manaDark', 'mana', 'manaLight'] }, [
  // Il ramo
  line(BRANCH, 'void', 8),
  line('M49 6.6Q53 3 57 3.4', 'void', 5.4),
  line(BRANCH, 'woodMid', 4.4),
  line('M49 6.6Q53 3 57 3.4', 'wood', 2.2),
  line('M4 7Q12 4 22 7.4Q32 10.4 41 6.6Q50 3.6 58 7', 'woodLight', 1.1),
  line('M10 8.4L14 8M46 8.4L51 7.6M35 11L38 10', 'woodDark', 1),
  outline(each('M0 0Q1 -6 9 -5Q8.6 2 0 0Z', [{ x: 8, y: 9, turn: 100 }, { x: 13, y: 6, turn: 10 }, { x: 52, y: 8, turn: 80 }]), 2.6),
  fill(each('M0 0Q1 -6 9 -5Q8.6 2 0 0Z', [{ x: 8, y: 9, turn: 100 }, { x: 13, y: 6, turn: 10 }, { x: 52, y: 8, turn: 80 }]), 'leafMid'),
  fill(each('M0 0Q1 -6 9 -5Z', [{ x: 8, y: 9, turn: 100 }, { x: 13, y: 6, turn: 10 }, { x: 52, y: 8, turn: 80 }]), 'leaf'),
  // Il guscio di seta
  outline(SHELL),
  fill(SHELL, 'bone'),
  fill('M30 12Q24 15 18.4 25Q13 37 19 49Q21 53 24 56Q19 40 23 28Q26 18 30 12Z', 'boneLight'),
  fill('M30 12Q36 15 41.6 25Q47 37 41 49Q36 58 30 61Q38 50 38.6 36Q38 22 30 12Z', 'boneDark'),
  // Le fasce, una sull'altra
  line('M17.4 43.8Q28 51 41.6 43.4M19.4 48.4Q29 55 40 48M22 53Q30 58 37 53', 'woodLight', 1.2),
  line('M17.4 42.2Q28 49.4 41.6 41.8M19 46.6Q29 53.4 40 46.4M21.6 51.6Q30 56.4 37 51.6', 'white', 1),
  line('M24 19Q30 23 37 18.4M27 15.4Q30 17.4 33.4 15', 'woodLight', 1.1),
  line('M34 45.6L37 51M24 49L26.4 55', 'boneDark', 0.8),
  line(FOLD, 'white', 1.4),
  // I fili che lo legano al ramo
  line('M27 9L30 14L33.4 9.4M30 8.6V14', 'void', 3.4),
  line('M27 9L30 14L33.4 9.4M30 8.6V14M27 8.8Q30 11 33.6 8.8', 'boneLight', 1.3),
  // Dentro si dorme
  fill(gon(30, 33, 10.4, 16), 'void'),
  fill(gon(30, 33, 9, 16), 'manaDark'),
  fill('M22 34Q22 26.4 30 26.4Q38 26.4 38 34Q38 40 34 41.4H26Q22 40 22 34Z', 'leaf'),
  fill('M33 27Q38 28.6 38 34Q38 40 34 41.4H28Q36 38 33 27Z', 'leafMid'),
  line('M23.8 32.6Q24.6 28.6 28.4 28', 'leafLight', 1.3),
  line('M24.4 34Q26.2 36 28 34M32 34Q33.8 36 35.6 34', 'void', 1.5),
  line('M28.8 37.4Q30 38.6 31.2 37.4', 'void', 1.1),
  line('M24.8 37.2H25.6M34.4 37.2H35.2', 'bloodLight', 1.8),
  // Il lembo rimboccato sotto il mento
  fill('M20.6 38.4Q30 43.4 39.4 38.4Q38 43.6 30 43.8Q22 43.6 20.6 38.4Z', 'boneLight'),
  line('M21 38.8Q30 43.4 39 38.8', 'white', 1),
  // Le cuffie
  line('M16.8 32Q17 18 30 18Q43 18 43.2 32', 'void', 5.4),
  line('M16.8 32Q17 18 30 18Q43 18 43.2 32', 'skyMid', 2.6),
  line('M17.4 27Q19.6 18.4 30 17.6', 'skyLight', 1),
  outline(box([13.4, 28.4, 6.4, 10], [40.2, 28.4, 6.4, 10]), 3),
  fill(box([13.4, 28.4, 6.4, 10], [40.2, 28.4, 6.4, 10]), 'skyMid'),
  fill(box([13.4, 28.4, 2.4, 10], [40.2, 28.4, 2.4, 10]), 'sky'),
  fill(box([18, 29.4, 2.6, 8], [39.4, 29.4, 2.6, 8]), 'night'),
  line('M14.2 29.6V33M41 29.6V33', 'skyLight', 1),
  fill(star(8, 34, 2.2, 0.7) + star(11, 52, 1.8, 0.6) + star(56, 20, 2, 0.7), 'goldLight'),
]);
