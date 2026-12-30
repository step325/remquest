/** Gli arredi poveri piccoli: una candela in una bottiglia, un germoglio in uno stivale. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const BOTTLE = 'M27 30H37V37L44 43V58L42 60H22L20 58V43L27 37Z';
const FLAME = 'M32 2L36.6 8.6L37 13.6L34.4 17H29.6L27 13.6L28 9Z';

export const START_LAMP: Art = art([
  outline(BOTTLE + 'M28 20H36V31H28Z' + FLAME),
  // Fiamma
  fill(FLAME, 'flame'),
  fill('M32 2L36.6 8.6L37 13.6L34.4 17H32.6L34.4 11Z', 'flameDark'),
  fill('M31.6 6L34.4 11L34 14.6L32.6 17H30L28.8 13.6L29.6 10Z', 'gold'),
  fill('M31.6 10L33 13.4L32.4 16.4H30.6L30 13.6Z', 'white'),
  line('M32 16V21', 'void', 1.6),
  // Candela consumata da un lato
  fill('M28 21L31 19.6L36 21V32H28Z', 'bone'),
  fill('M28 21L31 19.6L31.4 32H28Z', 'boneLight'),
  fill('M34 20.6L36 21V32H34Z', 'boneDark'),
  fill('M29 21L31 20L35 21L32 22.2Z', 'goldLight'),
  // Vetro
  fill(BOTTLE, 'leafMid'),
  fill('M27 30H30V38L23.4 44V60H22L20 58V43L27 37Z', 'leaf'),
  fill('M37 37L44 43V58L42 60H37.4L40.4 56V45L35 39V30H37Z', 'leafDark'),
  fill('M22 50L42 49V57L41 58.4H23L22 57Z', 'leafDark'),
  fill('M22 50L42 49V50.6L22 51.6Z', 'leafLight', 0.5),
  line('M22.6 45V54', 'leafLight', 1.6),
  line('M22.8 56.6V57', 'white', 1.6),
  line('M39.6 42.6L42 44.8', 'leafLight', 1),
  // Etichetta, che prometteva altro
  fill('M25 43.4H38V53H25Z', 'void'),
  fill('M26 44.4H37V52H26Z', 'bone'),
  fill('M26 44.4H37L35 46H27.4V52H26Z', 'boneLight'),
  line('M28.4 50.2H34.6', 'woodMid', 1),
  fill('M31.6 45.6L33.2 47.6L31.6 49L30 47.6Z', 'blood'),
  fill('M34.6 52L37 49.6V52Z', 'boneDark'),
  // Collo della bottiglia
  fill('M26 30H38V33H26Z', 'void'),
  fill('M26.8 30.6H37.2V32.4H26.8Z', 'leaf'),
  // Cera colata fin sull'etichetta
  fill('M27 27H29.4L30 35.4L28.6 41L26.6 40.4L25.8 34ZM34 27H37L38.6 34L37.6 38.4L35.8 37.8L34.8 33Z', 'void'),
  fill('M27.8 26H29L29.2 35L28 39.8L27.2 39.4L26.8 34Z', 'boneLight'),
  fill('M35 26H36.2L37.6 34L37 37.2L36.4 37L35.6 33Z', 'bone'),
  fill('M30.6 28H33V31.6L31.8 34L30.6 31.6Z', 'boneLight'),
  // Fondo di cera, e il fiammifero usato
  outline('M14 58.4L17 57H21V60H13.4ZM43 57H48L51.6 60H43Z', 2),
  fill('M14.6 59L17 57.4H21V60H14Z', 'boneLight'),
  fill('M43 57.4H47.6L50.6 60H43Z', 'bone'),
  line('M45.4 56.6L54.6 59', 'void', 3),
  line('M45.6 56.6L53.6 58.7', 'woodLight', 1.3),
  fill(disc(54.4, 58.9, 1.2), 'steelMid'),
]);

const BOOT = 'M20 32H40V46L52 49L57 54V58H18V46Z';

export const START_PLANT: Art = art([
  // Fusto e foglie dietro
  line('M30 32L29 22L32 12M30 27L41 20M29.4 24L18 18', 'void', 6),
  outline('M32 13L26 9L27 2L34 5ZM32 13L35 5L42 4L40 11ZM40 21L43 13L52 12L49 20ZM19 19L9 18L8 10L17 12Z', 3),
  line('M30 32L29 22L32 12', 'leafMid', 2.8),
  line('M29.6 27L41 20M29.4 24L18 18', 'leafMid', 2),
  line('M29.2 31L28.4 22L31 13', 'leafLight', 1),
  fill('M32 13L26 9L27 2L34 5Z', 'leaf'),
  fill('M32 13L27 2L34 5Z', 'leafLight'),
  fill('M32 13L35 5L42 4L40 11Z', 'leaf'),
  fill('M32 13L42 4L40 11Z', 'leafMid'),
  fill('M40 21L43 13L52 12L49 20Z', 'leaf'),
  fill('M40 21L52 12L49 20Z', 'leafDark'),
  fill('M19 19L9 18L8 10L17 12Z', 'leafMid'),
  fill('M19 19L8 10L17 12Z', 'leaf'),
  line('M31 11L28.4 4.4M33.4 11.4L39.4 6M42 19L49.4 14M17 17L10.4 12', 'leafDark', 0.9),
  // Un morso: qualcuno ha assaggiato
  fill('M50.4 20.4L49.4 17.6L47 18.4L46.4 21Z', 'void'),
  // Il bocciolo
  fill(disc(23, 27, 2.6), 'void'),
  fill('M23 24.6L25 27L23 29.4L21 27Z', 'bloodLight'),
  line('M25 28L28.6 29.6', 'leafMid', 1.4),
  // Stivale
  outline(BOOT),
  fill(BOOT, 'woodMid'),
  fill('M20 32H26L25 46L24 57H18V46Z', 'wood'),
  fill('M36 34H40V46L36 47Z', 'woodDark'),
  fill('M40 46L52 49L57 54H44L38 50Z', 'wood'),
  fill('M41 46.6L51.6 49.4L54 51.6L46 50Z', 'woodLight'),
  line('M21.4 35V45L19.6 48V55', 'woodLight', 1.4),
  // Terra nel gambale e risvolto
  fill('M18 29.4H42V34H18Z', 'void'),
  fill('M19.4 30.6H40.6V33H19.4Z', 'woodLight'),
  fill('M22 29H38L36 31H24Z', 'woodDark'),
  fill('M26 28.6H28.4V30H26ZM33 28.4H35V30H33Z', 'boneDark'),
  line('M22 33H25M28 33H31M34 33H37', 'woodMid', 1),
  // Lacci, uno solo ancora annodato
  line('M29 37L37 39M29 41L37 43M30 45L38 47M37 37L29 39.6M37 41L30 43.6', 'void', 2.4),
  line('M29 37L37 39M29 41L37 43M30 45L38 47M37 37L29 39.6M37 41L30 43.6', 'bone', 1.2),
  line('M37 37L41.4 35.4L43 38M37 37L42 39.6', 'bone', 1.2),
  // Pezza e pieghe
  fill('M21 47.6L28 47L28.6 52.6L22 53.4Z', 'void'),
  fill('M22 48.4L27.2 48L27.6 51.8L22.8 52.4Z', 'skyMid'),
  fill('M22 48.4L27.2 48V49.2L22.2 49.6Z', 'sky'),
  line('M21 50L22.8 49.8M24.6 47L24.8 48.6M28.6 50L27 50.2M25 53.4L24.8 51.6', 'boneLight', 0.9),
  line('M33 51Q36 49 38 51M42 51.4L45 53', 'woodDark', 1.2),
  // Suola che si scolla, e il lombrico che ringrazia
  fill('M18 55H57V58L56 60H48L46 58.4L44 60H18Z', 'void'),
  fill('M19 56H44L46 57.6L48 56.4H56V58.6H48.6L46 60H44L43 58.8H19Z', 'steelMid'),
  line('M20 56.4H42M49 56.8H55', 'steel', 1),
  line('M52 47.6Q54.4 43 57 45.4T60.6 43.6', 'void', 3.6),
  line('M52 47.6Q54.4 43 57 45.4T60.6 43.6', 'bloodLight', 1.9),
]);
