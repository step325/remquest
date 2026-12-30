/** La scrivania della sala mappe: da sola riempie un file. */

import { type Art, art } from './art';
import { both, box, fill, gon, line, outline, star } from './decor_kit';

const CHART = 'M12 29L54 29L58 39L58 41L56 47L49 45.4L42 48L34 45.6L26 48L19 45.4L9 47L7 41L7 39Z';

/** Sala mappe: si pianifica da secoli, si parte lunedi' */
export const MAPROOM: Art = art([
  outline('M8 28L56 28L62 40L62 44L2 44L2 40Z', gon(15, 15, 10, 12), both('M5 43L14 43L12 52L14 60L4 60L6 52Z'), box([12, 44, 40, 12]), 'M40 20.8L57.4 7L61.4 11.8L42.4 25Z', 'M50 19L46 29H55Z', 'M11 25H19V31H11Z'),
  // Sotto il tavolo: barile di rotoli, forziere
  fill('void', box([12, 44, 40, 16.4])),
  fill('boneLight', 'M17 53L16.4 46H19L19.6 53ZM24 53L25 46.4H27.4L26.6 53Z'),
  fill('bone', 'M20.4 53L20.6 47H23.4L23 53Z'),
  line('blood', 1.1, 'M16.8 50H19.2M20.8 50.6H23'),
  fill('wood', 'M15.6 52H28L28.6 56L27.6 59.6H16L15 56Z'),
  fill('woodLight', 'M15.6 52H19L18 59.6H16L15 56Z'),
  line('woodDark', 0.8, 'M21.6 52.4V59.4M25 52.4V59.4'),
  line('steel', 1.1, 'M15.2 54.2H28.4M15.2 57.8H28.2'),
  fill('woodMid', box([34, 52, 14, 7.6])),
  fill('wood', 'M34 54L35.4 50.4H46.6L48 54Z'),
  fill('goldMid', box([34, 53.6, 14, 1.2], [35.6, 50.4, 1.6, 9.2], [44.8, 50.4, 1.6, 9.2])),
  fill('gold', box([39.6, 52.8, 2.8, 3.4])),
  fill('void', box([40.6, 54, 0.8, 1.4])),
  // Zampe di leone
  fill('woodMid', both('M5 43L14 43L12 52L14 60L4 60L6 52Z')),
  fill('woodLight', 'M5 43H8L8 52L6 60H4L6 52ZM50 43H52.6L54 52L52 60H50L52 52Z'),
  fill('gold', both('M4 60L4.6 56.4L8 54.8L12.6 56L14 60Z')),
  line('goldDark', 0.9, both('M7.4 60L7.6 57.6M10.6 60L10.6 57.6')),
  fill('gold', both(gon(9.4, 48, 1.8))),
  // Piano
  fill('wood', 'M8 28L56 28L62 40L2 40Z'),
  fill('woodLight', 'M8 28L56 28L56.8 29.4L7.2 29.4Z'),
  fill('woodMid', box([2, 40, 60, 4])),
  fill('goldMid', box([2, 41.4, 60, 1.2])),
  fill('woodDark', box([2, 43, 60, 1])),
  // Carta stesa, che ricade davanti
  line('void', 1.6, CHART),
  fill('bone', CHART),
  fill('boneLight', 'M12 29L54 29L58 39L30 39L7 39Z'),
  fill('boneDark', 'M7 41H58L56 47L49 45.4L42 48L34 45.6L26 48L19 45.4L9 47Z', 0.55),
  fill('skyLight', 'M14 30.4L52.6 30.4L55.6 38L9.6 38Z'),
  fill('sky', 'M34 30.4L52.6 30.4L55.6 38L42 38Z', 0.6),
  fill('leaf', 'M23 32L30 31L34 32.6L33 35L36 37H26L22 35Z'),
  fill('leafMid', 'M42 31.4L49 31.2L52 34L47 35.4L43 34ZM30 34L33 35L36 37H28Z'),
  fill('woodLight', 'M14 34L18 33L19.6 35.6L15 37Z'),
  line('blood', 1.1, 'M17 35L19.4 36.6M22 37L24.6 36M27.6 34.6L30 33.4M35 33L37.4 33.6M40 33.4L42 32.6'),
  line('boneDark', 0.7, 'M20 30.4L17 38M46 30.4L49 38M10 42.6H20M26 43.4H36M42 43L50 42.6'),
  // Pedine e compasso
  fill('void', 'M34.6 37.6L35 28.4L36.4 24.4L41.6 26.8L38 29.4L39.6 37.6Z'),
  fill('blood', 'M36.8 25.8L40 27L36.8 28.6Z'),
  line('steelLight', 1, 'M36.4 26V36'),
  fill('gold', 'M35.4 36.6L36 34.4H37.4L38.4 36.6Z'),
  line('void', 3, 'M28 24L24.4 36M28 24L32 35.4'),
  line('steelLight', 1.3, 'M28 24L24.4 36M28 24L32 35.4M26.6 29.6H29.8'),
  fill('gold', gon(28, 23.4, 1.7)),
  // Mappamondo
  fill('void', box([10, 26, 10, 7])),
  fill('goldMid', 'M11.4 31.6L12.4 29H13.8V25H16.2V29H17.6L18.6 31.6Z'),
  fill('goldLight', 'M11.4 31.6L12.4 29H13.8V25H14.8V31.6Z'),
  line('void', 3.6, gon(15, 15, 9.4, 14)),
  line('goldMid', 2, 'M20.6 7.4L23.6 11L24.4 15L23 19.6L19.6 23L15 24.4L10.4 23.4'),
  fill('skyMid', gon(14.4, 14.6, 8, 12)),
  fill('sky', 'M6.6 16L6.6 12.6L10.4 7.6L16 6.8L18.6 8L12 12L9 20Z'),
  fill('leaf', 'M9 11L13 8.6L16 10L14.6 13L16.6 15L13.6 19L11.4 16L8.6 14.4Z'),
  fill('leafMid', 'M18 13L22 12.4L22 17L19.6 18.4L17.6 16ZM14 20.4L17 20L16 22.2Z'),
  line('skyLight', 0.6, 'M6.8 15H22M9 9.6H20M9 20H20'),
  line('white', 1, 'M8.6 11.4L10.8 9'),
  // Cannocchiale sul cavalletto
  line('void', 4, 'M50 19L46 31M50 19L55 31'),
  line('woodLight', 1.6, 'M50 19L46 31M50 19L55 31'),
  fill('void', 'M39.4 20.8L57.4 6.6L62 11.8L42.4 25.2Z'),
  fill('goldMid', 'M40.6 21L45 17.6L47.4 20.8L42.6 24Z'),
  fill('blood', 'M45.6 17.2L52 12.2L54.8 15.8L48 20.4Z'),
  fill('goldMid', 'M52.6 11.6L57.2 7.8L60.4 11.8L55.4 15.4Z'),
  fill('goldLight', 'M40.6 21L45 17.6L45.6 18.4L41.2 21.8ZM52.6 11.6L57.2 7.8L58 8.8L53.4 12.6Z'),
  fill('bloodLight', 'M45.6 17.2L52 12.2L52.8 13.2L46.4 18.2Z'),
  fill('skyLight', 'M57.2 7.8L60.4 11.8L61.2 10L59 7.4Z'),
  fill('goldDark', gon(50, 19, 1.4)),
  fill('goldLight', star(46.6, 36, 2, 0.7)),
]);
