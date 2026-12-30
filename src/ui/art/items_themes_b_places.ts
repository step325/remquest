/** Temi epici che sono un luogo: il vulcano, la cattedrale, la citta'. */

import { type Art, art } from './art';

/** Vulcano: ossidiana a spigoli e la montagna che ha appena perso la pazienza */
export const ART_VOLCANO: Art = art([
  { d: 'M27 1H36L40 5L48 4L56 9L57 16L51 21L45 21L50 31L62 53V61H2V53L14 32L19 21L10 19L7 12L11 6L19 5Z', fill: 'void' },
  // Fumo
  { d: 'M12 8L19 7L23 10V19H12L9.5 16V11.5Z', fill: 'steelMid' },
  { d: 'M12 8L19 7L21 8.6L14 11L11.5 16.8L9.5 16V11.5Z', fill: 'steel' },
  { d: 'M41 7L48 6L54 10V15L50 19H41Z', fill: 'steelMid' },
  { d: 'M41 7L48 6L50.5 7.8L43 10L41 14Z', fill: 'steel' },
  { d: 'M50 19L54 15V12L49 16L41 17V19Z', fill: 'steelDark' },
  // Getto
  { d: 'M28 3H35L38 8L42 12L40 24H23L21 13L26 9Z', fill: 'blood' },
  { d: 'M29 4H34L36.5 10L39 14L37 24H26L24 14L27.5 10Z', fill: 'flame' },
  { d: 'M30.5 7L33 7L34 13L36 17L34.5 24H28.5L27.5 17L30 13Z', fill: 'goldLight' },
  // Monte: fianco in ombra, fianco in luce, spigoli
  { d: 'M21 22H43L48 32L60 54V59.5H4V54L16 33Z', fill: 'steelDark' },
  { d: 'M21 22H31L27 36L21 47L18 59.5H4V54L16 33Z', fill: 'steelMid' },
  { d: 'M21 22H25L20 33L13 45L8 59.5H4V54L16 33Z', fill: 'steel' },
  { d: 'M21 22H22.8L17.6 34L5.6 55V59.5H4V54L16 33Z', fill: 'steelLight' },
  { d: 'M48 32L60 54V59.5H49L45 46L41 36Z', fill: 'night' },
  { d: 'M20 33L24 38L21 47L15 50L13 45ZM44 33L42 41L47 48L52 45', stroke: 'void', width: 1.2 },
  // Cratere
  { d: 'M20 21.5L24 24.5L28 22.5L33 25L38 22.5L44 21.5L42 27L37 29H26L22 27Z', fill: 'void' },
  { d: 'M23 24L28 25L33 26L41 24L40 26.5L36 28H27Z', fill: 'flame' },
  // Colate
  { d: 'M28 25H37L38 33L43 40L41 47L46 54L45 59.5H36L37 53L32 46L33 39L29 34Z', fill: 'void' },
  { d: 'M29.5 25H36L36.5 34L41 40.5L39 47.5L44 54.5L43.5 59.5H38L39 53L34 46L35 39L31 33.5Z', fill: 'blood' },
  { d: 'M30.5 25H35L35 34.5L39 40.5L37.2 47L42 54.5L41.8 59.5H39.6L40.2 53L35.4 46L36.4 39L32.2 33.5Z', fill: 'flame' },
  { d: 'M31.5 25H33.2L33.6 33.5L37 39.5L36 45.5L40.4 52', stroke: 'goldLight', width: 1.4 },
  { d: 'M24 28L22 36L25 42L20 50L21.6 57.2', stroke: 'void', width: 4.6 },
  { d: 'M24 28L22 36L25 42L20 50L21.6 57.4', stroke: 'flame', width: 2.4 },
  { d: 'M24 28L22.4 35L25 41.5', stroke: 'goldLight', width: 1.1 },
  // Lapilli
  { d: 'M17 1.5L21 0.8L22 4L18 5ZM44 0.8L48 2L46.5 5.5L43 4Z', fill: 'void' },
  { d: 'M18.2 2.2L20.4 1.8L21 3.4L18.8 3.9ZM44.8 1.9L46.8 2.6L46 4.4L44.2 3.6Z', fill: 'flame' },
]);

/** Cattedrale: il rosone, e le due lancette che gli reggono la luce */
export const ART_CATHEDRAL: Art = art([
  { d: 'M32 1L42 5L52 14L58 27L59 40V55L62 57V61H2V57L5 55V40L6 27L12 14L22 5Z', fill: 'void' },
  // Pietra: arco, strombo, base
  { d: 'M32 3L41 6.6L50.4 15L56 27.4L57 40V56H7V40L8 27.4L13.6 15L23 6.6Z', fill: 'steel' },
  { d: 'M32 3L41 6.6L50.4 15L56 27.4L57 40V56H50V40L49 28L44 18L37 11L32 8.5Z', fill: 'steelMid' },
  { d: 'M32 3L23 6.6L13.6 15L8 27.4L7 40V56H9V40L10 28L15.4 16.4L24 8.6L32 5.4Z', fill: 'steelLight' },
  { d: 'M11 20L16 23M7.6 32H12M7 44H12M18 10.4L21.6 15M46 10.4L42.4 15M53 20L48 23M56.4 32H52M57 44H52', stroke: 'steelDark', width: 1.3 },
  { d: 'M3.5 56H60.5V59.5H3.5Z', fill: 'steelMid' },
  { d: 'M3.5 56H60.5V57.3H3.5Z', fill: 'steelLight' },
  { d: 'M32 7L39 10L46.6 17L51 28L52 40V56H12V40L13 28L17.4 17L25 10Z', fill: 'void' },
  // Vetri di sfondo, fra rosone e arco
  { d: 'M32 8.6L37 10.8H27ZM15 29L17 34L21.5 39.5L14 42V38ZM49 29L47 34L42.5 39.5L50 42V38Z', fill: 'skyDark' },
  // Rosone: otto petali, ognuno con la meta' in luce
  { d: 'M32.3 19L32.7 11.4L37.4 11.9L41.1 14.9L36 20.5Z', fill: 'blood' },
  { d: 'M36.5 21L42.1 15.9L45.1 19.6L45.6 24.3L38 24.7Z', fill: 'goldMid' },
  { d: 'M38 25.3L45.6 25.7L45.1 30.4L42.1 34.1L36.5 29Z', fill: 'skyMid' },
  { d: 'M36 29.5L41.1 35.1L37.4 38.1L32.7 38.6L32.3 31Z', fill: 'leafMid' },
  { d: 'M31.7 31L31.3 38.6L26.6 38.1L22.9 35.1L28 29.5Z', fill: 'blood' },
  { d: 'M27.5 29L21.9 34.1L18.9 30.4L18.4 25.7L26 25.3Z', fill: 'gold' },
  { d: 'M26 24.7L18.4 24.3L18.9 19.6L21.9 15.9L27.5 21Z', fill: 'sky' },
  { d: 'M28 20.5L22.9 14.9L26.6 11.9L31.3 11.4L31.7 19Z', fill: 'leaf' },
  { d: 'M32.3 19L32.7 11.4L37.4 11.9ZM31.7 31L28 29.5L22.9 35.1Z', fill: 'bloodLight' },
  { d: 'M36.5 21L42.1 15.9L45.1 19.6ZM26 25.3L18.4 25.7L18.9 30.4Z', fill: 'goldLight' },
  { d: 'M26 24.7L18.4 24.3L18.9 19.6Z', fill: 'skyLight' },
  { d: 'M38 25.3L45.6 25.7L45.1 30.4Z', fill: 'sky' },
  { d: 'M28 20.5L22.9 14.9L26.6 11.9Z', fill: 'leafLight' },
  { d: 'M36 29.5L41.1 35.1L37.4 38.1Z', fill: 'leaf' },
  { d: 'M36.2 26.8L33.8 29.2H30.2L27.8 26.8V23.2L30.2 20.8H33.8L36.2 23.2Z', fill: 'void' },
  { d: 'M35 26.3L33.3 28H30.7L29 26.3V23.7L30.7 22H33.3L35 23.7Z', fill: 'mana' },
  { d: 'M29 26.3V23.7L30.7 22H33.3Z', fill: 'manaLight' },
  // Lancette
  { d: 'M14 55V46L18.5 41.5L23 46V55Z', fill: 'manaMid' },
  { d: 'M14 55V46L18.5 41.5V55Z', fill: 'mana' },
  { d: 'M27.5 55V46L32 41.5L36.5 46V55Z', fill: 'goldMid' },
  { d: 'M27.5 55V46L32 41.5V55Z', fill: 'goldLight' },
  { d: 'M41 55V46L45.5 41.5L50 46V55Z', fill: 'bloodMid' },
  { d: 'M41 55V46L45.5 41.5V55Z', fill: 'blood' },
  { d: 'M14 50H23M27.5 50H36.5M41 50H50', stroke: 'void', width: 1.3 },
]);

/** Neon: tre palazzi, una freccia che lampeggia, nessuno che dorme */
export const ART_NEON: Art = art([
  { d: 'M27 1H31V7H42V17H61V61H3V24H8V19H15V24H18V7H27Z', fill: 'void' },
  // Palazzo di sinistra
  { d: 'M5 26H22V59.5H5Z', fill: 'steelMid' },
  { d: 'M5 26H8V59.5H5Z', fill: 'steel' },
  { d: 'M5 26H20V27.4H5Z', fill: 'steelLight' },
  { d: 'M9.5 21H13.5V26H9.5Z', fill: 'steel' },
  // Palazzo di destra
  { d: 'M38 19H59V59.5H38Z', fill: 'steelMid' },
  { d: 'M54 19H59V59.5H54Z', fill: 'steelDark' },
  { d: 'M40 19H59V20.4H40Z', fill: 'steelLight' },
  // Torre
  { d: 'M18 9H42V59.5H18Z', fill: 'void' },
  { d: 'M20 9H40V59.5H20Z', fill: 'manaDark' },
  { d: 'M20 9H23V59.5H20Z', fill: 'manaMid' },
  { d: 'M20 9H40V10.6H20Z', fill: 'manaLight' },
  { d: 'M36 12H40V59.5H36Z', fill: 'night' },
  { d: 'M29 3V9', stroke: 'steelLight', width: 1.8 },
  { d: 'M28 2H30V4.4H28Z', fill: 'blood' },
  // Finestre
  { d: 'M10 31H13V34H10ZM15 31H17.5V34H15ZM10 44H13V47H10ZM10 37.5H13V40.5H10ZM15 50.5H17.5V53.5H15Z', fill: 'goldLight' },
  { d: 'M15 37.5H17.5V40.5H15ZM15 44H17.5V47H15ZM10 50.5H13V53.5H10Z', fill: 'steelDark' },
  { d: 'M44 47H47V50H44ZM49.5 47H52.5V50H49.5ZM44 53H47V56H44Z', fill: 'sky' },
  { d: 'M49.5 53H52.5V56H49.5Z', fill: 'steelDark' },
  // Insegna verticale: freccia rosa
  { d: 'M23.5 13H36.5V46L30 53L23.5 46Z', fill: 'void' },
  { d: 'M25 14.5H35V45.4L30 50.8L25 45.4Z', stroke: 'blood', width: 2.6 },
  { d: 'M25 14.5H35V45.4L30 50.8L25 45.4Z', stroke: 'bloodLight', width: 1 },
  { d: 'M28 19H32M28 19V24H32V29H28M30 33V41M27.8 38.8L30 41.4L32.2 38.8', stroke: 'skyMid', width: 2.8 },
  { d: 'M28 19H32M28 19V24H32V29H28M30 33V41M27.8 38.8L30 41.4L32.2 38.8', stroke: 'skyLight', width: 1.2 },
  // Insegna tonda: la tazza di chi ripassa tardi
  { d: 'M44 23H56L59.5 26.5V39.5L56 43H44L40.5 39.5V26.5Z', fill: 'void' },
  { d: 'M44.8 25H55.2L57.6 27.4V38.6L55.2 41H44.8L42.4 38.6V27.4Z', stroke: 'mana', width: 2 },
  { d: 'M46 31.5H52.5V36L51 37.8H47.5L46 36ZM52.5 32.5H54.6V35.5H52.5', stroke: 'gold', width: 1.6 },
  { d: 'M48 28.8V27.6M50.6 28.8V27.6', stroke: 'goldLight', width: 1.4 },
  // Strada bagnata
  { d: 'M3.5 57.5H60.5V60H3.5Z', fill: 'night' },
  { d: 'M25 58.7H34', stroke: 'blood', width: 1.6 },
  { d: 'M45 58.7H53', stroke: 'mana', width: 1.6 },
  { d: 'M9 58.7H14', stroke: 'gold', width: 1.4 },
]);
