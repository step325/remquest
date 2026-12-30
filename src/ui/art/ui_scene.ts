/** La scena del boss: il portone prima dello scontro e le torce ai lati. */

import { type Art, art } from './art';
import { fill, line, outline } from './props_base';

const WALL = 'M4 60V26L10 14L20 6L32 3L44 6L54 14L60 26V60Z';
const HOLE = 'M15 60V29L20 20L32 14L44 20L49 29V60Z';

/** Il boss non misurato: due occhi oltre la soglia, e la grata gia' alzata */
export const GATE_ART: Art = art([
  outline(WALL),
  fill(WALL, 'steelMid'),
  fill('M4 60V26L10 14L20 6L32 3V14L20 20L15 29V60Z', 'steel'),
  fill('M44 20L54 14L60 26V60H49V29Z', 'steelDark'),
  line('M5.4 58V26.4L11 15L20.6 7.4L32 4.6', 'steelLight', 1.8),
  // Conci dell'arco e pietre degli stipiti
  line('M10 14L20 20M20 6L25 17M44 6L39 17M54 14L44 20M4 27L15 30M60 27L49 30M4 38H15M4 49H15M49 38H60M49 49H60M9 38V49M55 38V49', 'void', 1.6),
  fill('M27 1.6H37L39 11L36 17H28L25 11Z', 'void'),
  fill('M28.4 3H35.6L37.2 10.6L35 15.4H29L26.8 10.6Z', 'goldMid'),
  fill('M28.4 3H34L29 15.4L26.8 10.6Z', 'gold'),
  fill('M30 7H34V11H30Z', 'bloodMid'),
  fill(HOLE, 'void'),
  fill('M19 60V46L24 38L40 38L45 46V60Z', 'night'),
  // Punte della grata
  line('M20 21V27M26 18V25M32 16V24M38 18V25M44 21V27', 'steelLight', 2.6),
  line('M17 23H47', 'steel', 2),
  // Occhi
  fill('M19.5 36L29.5 41L27.5 45.4H22.4Z', 'bloodMid'),
  fill('M44.5 36L34.5 41L36.5 45.4H41.6Z', 'bloodMid'),
  fill('M21.4 38L28.4 41.4L27 44.2H23Z', 'flame'),
  fill('M42.6 38L35.6 41.4L37 44.2H41Z', 'flame'),
  line('M25.4 41V43.4M38.6 41V43.4', 'boneLight', 1.6),
  line('M25 51L28 49.4L31 51.4L34 49.4L37 51.4L40 49.6', 'steelMid', 1.8),
  // Gradino
  fill('M8 56H56V60H8Z', 'void'),
  fill('M9.4 57H54.6V60H9.4Z', 'steel'),
  fill('M9.4 57H40V58.4H9.4Z', 'steelLight'),
]);

const FIRE = 'M33 2L41 13L46 24L42 33H22L18 24L22 14L26 18Z';

export const TORCH_ART: Art = art([
  outline(FIRE + 'M20 32H44L40 41H37L35 60H29L27 41H24Z'),
  fill(FIRE, 'flame'),
  fill('M33 2L41 13L46 24L42 33H34L38 22Z', 'flameDark'),
  fill('M31 14L36 22L37 28L34 33H27L24 27L27 21L29 24Z', 'gold'),
  fill('M31 22L33.4 27L32 32H29L28 28Z', 'boneLight'),
  fill('M20 32H44L40 41H24Z', 'steelMid'),
  fill('M20 32H44L43 34.6H21Z', 'steelLight'),
  fill('M36 34.6H43L40 41H34Z', 'steelDark'),
  fill('M27 41H37L35 60H29Z', 'woodMid'),
  fill('M27 41H31V60H29Z', 'wood'),
  line('M28 47H36M28.6 53H35.4', 'woodDark', 1.8),
]);
