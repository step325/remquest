/** Gli oggetti dei temi al chiuso: biblioteca, taverna, osservatorio. */

import { type Art, art } from './art';

/** Biblioteca: la lampada verde dei lettori che restano fino alla chiusura */
export const ART_LIBRARY: Art = art([
  { d: 'M19 3H29V1H35V3H45L54 10L61 23V26.5H46V34H42V26.5H37.5V33.5L46 36.5L50 41V43H57V51H61V61H3V51H8V43H14V41L18 36.5L26.5 33.5V26.5H3V23L10 10Z', fill: 'void' },
  // Stelo e base
  { d: 'M29 24H35V38H29Z', fill: 'goldMid' },
  { d: 'M29 24H31.2V38H29Z', fill: 'goldLight' },
  { d: 'M33.6 24H35V38H33.6Z', fill: 'goldDark' },
  { d: 'M27.5 29H36.5V32H27.5Z', fill: 'gold' },
  { d: 'M28 35H36L45 38.4L48 41.6V43.6H16V41.6L19 38.4Z', fill: 'goldMid' },
  { d: 'M28 35H33L22 39.4L17.6 43.6H16V41.6L19 38.4Z', fill: 'goldLight' },
  { d: 'M36 35L45 38.4L48 41.6V43.6H36L41 41.4Z', fill: 'goldDark' },
  // Paralume di vetro verde
  { d: 'M20 5H44L52.6 11.4L59 23H5L11.4 11.4Z', fill: 'leafMid' },
  { d: 'M20 5H36L22 11L15 23H5L11.4 11.4Z', fill: 'leaf' },
  { d: 'M20 5H28L16 11L9 21H6L11.4 11.4Z', fill: 'leafLight' },
  { d: 'M44 5L52.6 11.4L59 23H46L43 12Z', fill: 'leafDark' },
  { d: 'M31 5L30 23', stroke: 'leafDark', width: 1.3 },
  { d: 'M4.6 22H59.4V24.6H4.6Z', fill: 'goldMid' },
  { d: 'M4.6 22H44V23.2H4.6Z', fill: 'goldLight' },
  { d: 'M12 23.2H40V24.6H12Z', fill: 'white' },
  { d: 'M30.4 2.6H33.6V6H30.4Z', fill: 'gold' },
  // Catenella
  { d: 'M44 25V29.6', stroke: 'gold', width: 1.3 },
  { d: 'M44 32.4V33', stroke: 'goldLight', width: 3 },
  // Libro di sopra, con le pagine verso chi guarda
  { d: 'M10 44.6H55.4V51.4H10Z', fill: 'skyDark' },
  { d: 'M10 44.6H55.4V46H10Z', fill: 'skyMid' },
  { d: 'M25 46.2H55.4V49.8H25Z', fill: 'bone' },
  { d: 'M25 46.2H55.4V47.2H25Z', fill: 'boneLight' },
  { d: 'M28 48.6H54', stroke: 'boneDark', width: 0.9 },
  { d: 'M14 44.6H16.4V51.4H14ZM20 44.6H22V51.4H20Z', fill: 'gold' },
  // Libro di sotto, dorso in vista
  { d: 'M5 52.8H59.4V59.6H5Z', fill: 'bloodMid' },
  { d: 'M5 52.8H59.4V54.4H5Z', fill: 'bloodLight' },
  { d: 'M5 54.4H48V57.6H5Z', fill: 'blood' },
  { d: 'M10 52.8H12.6V59.6H10ZM52 52.8H54.6V59.6H52Z', fill: 'gold' },
  { d: 'M24 56.2H40', stroke: 'goldLight', width: 1.8 },
  // Segnalibro
  { d: 'M36 49.6H40V57L38 55.4L36 57Z', fill: 'void' },
  { d: 'M37 49.6H39.6V55L38.2 54L37 55Z', fill: 'flame' },
]);

/** Taverna: il boccale trabocca, la candela fa quello che puo' */
export const ART_TAVERN: Art = art([
  { d: 'M12 8L18 3L27 1L36 3L44 8L46 14L44 20V31L48 29L46 24L52 14L59 24L57 31L59.4 33V51.4H62V61H9V46H5L1 41V26L5 21H10L9 14Z', fill: 'void' },
  // Manico
  { d: 'M14 25H7.6L4.6 28V39.4L7.6 42.6H14', stroke: 'woodMid', width: 4.6 },
  { d: 'M13 23.8H7L3.6 27.4V38', stroke: 'woodLight', width: 1.5 },
  // Doghe
  { d: 'M12 17H43L45 59.5H10Z', fill: 'wood' },
  { d: 'M12 17H18.6L17.6 59.5H10Z', fill: 'woodLight' },
  { d: 'M37 17H43L45 59.5H37.4Z', fill: 'woodDark' },
  { d: 'M31 17H37L37.4 59.5H31Z', fill: 'woodMid' },
  { d: 'M18.8 20L17.8 59M24.8 20V59M31 20V59M37 20L37.4 59', stroke: 'woodDark', width: 1.3 },
  { d: 'M21.4 35V41M28 33V37M34 38V43', stroke: 'woodDark', width: 1 },
  // Cerchi di ferro
  { d: 'M11.4 26H43.6V31H11.2ZM10.4 49H44.6L44.8 54H10.2Z', fill: 'steelMid' },
  { d: 'M11.4 26H32V27.7H11.3ZM10.4 49H32V50.7H10.3Z', fill: 'steelLight' },
  { d: 'M36 26H43.6V31H36ZM36 49H44.6L44.8 54H36Z', fill: 'steelDark' },
  { d: 'M15 29H15.4M28 29H28.4M40 29H40.4M15 52H15.4M28 52H28.4M40 52H40.4', stroke: 'void', width: 1.8 },
  // Birra e schiuma
  { d: 'M12 16H44V21H12Z', fill: 'goldMid' },
  { d: 'M11.4 14L14 9.4L19.4 8L22 4.4L28 3L34.6 5L37 8.4L42 10L44 14.4L42 19H38V24L35.6 26.4L33 24V20H26V29L23.4 32L20.6 29V20H13.6Z', fill: 'bone' },
  { d: 'M11.4 14L14 9.4L19.4 8L22 4.4L28 3L34 4.8L36 8L30 10L26 14L18 14.6L15 19L13.6 20Z', fill: 'white' },
  { d: 'M20.6 20H22.6V30.6L20.6 29ZM33 20H34.6V25.6L33 24Z', fill: 'white' },
  { d: 'M29 14.6L33 12.6M36.4 15.6L39.6 14M20 11L22.6 9.6', stroke: 'boneDark', width: 1.4 },
  // Candela, davanti
  { d: 'M45 34L48 32H57L59.4 34V51.4H61V61H44Z', fill: 'void' },
  { d: 'M47.4 34H57.4V54H47.4Z', fill: 'bone' },
  { d: 'M47.4 34H51V46L49.4 48L47.4 46Z', fill: 'boneLight' },
  { d: 'M54.6 34H57.4V54H54.6Z', fill: 'boneDark' },
  { d: 'M54 34V40', stroke: 'boneLight', width: 1.8 },
  { d: 'M45.4 53H59.6L58 59.5H47Z', fill: 'goldMid' },
  { d: 'M45.4 53H55L54 55H46.6L47.6 59.5H47Z', fill: 'goldLight' },
  { d: 'M52.4 17L57 24.6L55.4 31L52.4 33L49.4 31L48 24.6Z', fill: 'flame' },
  { d: 'M52.2 23L54.4 27.4L53.4 31.4L52.4 32.4L51 31L50.4 27.4Z', fill: 'goldLight' },
]);

/** Osservatorio: il cannocchiale punta su, lo studente anche, forse */
export const ART_OBSERVATORY: Art = art([
  // Treppiede
  { d: 'M33 30L14 59M35 30L35 59M36 30L56 59', stroke: 'void', width: 8 },
  { d: 'M35 32V58', stroke: 'woodDark', width: 4 },
  { d: 'M33 32L14.4 58.4', stroke: 'wood', width: 4.4 },
  { d: 'M31.8 31.6L13.2 57.6', stroke: 'woodLight', width: 1.4 },
  { d: 'M36.6 32L55.6 58.4', stroke: 'woodMid', width: 4.4 },
  { d: 'M36.4 33L53 56', stroke: 'wood', width: 1.4 },
  { d: 'M16 55.6L14.4 58.4M35 55V58.4M54 55.6L55.6 58.4', stroke: 'gold', width: 4.4 },
  { d: 'M24 46H46.6', stroke: 'void', width: 5 },
  { d: 'M24.6 46H46', stroke: 'goldMid', width: 2.2 },
  // Snodo
  { d: 'M28 29H42V36L39 41H31L28 36Z', fill: 'void' },
  { d: 'M30 30H40V35.4L38 39H32L30 35.4Z', fill: 'goldMid' },
  { d: 'M30 30H34V39H32L30 35.4Z', fill: 'goldLight' },
  // Tubo: quattro pezzi che si allargano
  { d: 'M6.9 34.6L16 29.2L21.1 37.8L12 43.2ZM11.3 30.2L29.9 19.2L36.6 30.6L18 41.5ZM25.1 20.2L45.4 8.1L53.7 22.3L33.4 34.3ZM39.5 9.1L51.2 2.2L61.7 20.1L50 27Z', fill: 'void' },
  { d: 'M9.4 35.2L15.4 31.7L18.7 37.2L12.6 40.8Z', fill: 'steelMid' },
  { d: 'M9.7 35.8L15.7 32.2L16.9 34.3L10.9 37.9Z', fill: 'steel' },
  { d: 'M9.4 35.2L15.4 31.7L16 32.7L10 36.3Z', fill: 'steelLight' },
  { d: 'M11.8 39.4L17.8 35.8L18.7 37.2L12.6 40.8Z', fill: 'steelDark' },
  { d: 'M13.7 30.8L29.2 21.7L34.1 29.9L18.6 39.1Z', fill: 'goldMid' },
  { d: 'M14.2 31.6L29.7 22.5L31.5 25.6L16 34.7Z', fill: 'gold' },
  { d: 'M13.7 30.8L29.2 21.7L30.1 23.2L14.7 32.4Z', fill: 'goldLight' },
  { d: 'M17.4 37L32.9 27.9L34.1 29.9L18.6 39.1Z', fill: 'goldDark' },
  { d: 'M27.5 20.8L44.8 10.6L51.3 21.6L34.1 31.8Z', fill: 'skyDark' },
  { d: 'M28.2 21.9L45.4 11.7L47.9 15.8L30.6 26Z', fill: 'skyMid' },
  { d: 'M27.5 20.8L44.8 10.6L46 12.7L28.8 22.9Z', fill: 'skyLight' },
  { d: 'M32.4 29.1L49.6 18.9L51.3 21.6L34.1 31.8Z', fill: 'night' },
  { d: 'M41.9 9.7L50.5 4.7L59.3 19.5L50.7 24.5Z', fill: 'goldMid' },
  { d: 'M42.8 11.2L51.4 6.1L54.7 11.7L46.1 16.8Z', fill: 'gold' },
  { d: 'M41.9 9.7L50.5 4.7L52.2 7.5L43.6 12.6Z', fill: 'goldLight' },
  { d: 'M48.5 20.8L57.1 15.8L59.3 19.5L50.7 24.5Z', fill: 'goldDark' },
  { d: 'M26.7 21.3L28.8 20.1L35.3 31.1L33.2 32.3ZM40.5 13.2L42.2 12.1L48.7 23.2L47 24.2Z', fill: 'gold' },
  { d: 'M49.9 6.4L51.1 5.7L58.7 18.4L57.5 19.1Z', fill: 'skyLight' },
  // Stella e lune
  { d: 'M14 1L17.6 9.4L26 13L17.6 16.6L14 25L10.4 16.6L2 13L10.4 9.4Z', fill: 'void' },
  { d: 'M14 5.6L16.2 10.8L21.4 13L16.2 15.2L14 20.4L11.8 15.2L6.6 13L11.8 10.8Z', fill: 'gold' },
  { d: 'M14 5.6V13H6.6L11.8 10.8Z', fill: 'white' },
  { d: 'M14 5.6L16.2 10.8L14 13ZM6.6 13H14L11.8 15.2Z', fill: 'goldLight' },
  { d: 'M31 5L33.4 7.4L31 9.8L28.6 7.4ZM55 33L58 36L55 39L52 36ZM5 27L7.4 29.4L5 31.8L2.6 29.4Z', fill: 'void' },
  { d: 'M31 6.2L32.2 7.4L31 8.6L29.8 7.4ZM55 34.4L56.6 36L55 37.6L53.4 36ZM5 28.2L6.2 29.4L5 30.6L3.8 29.4Z', fill: 'skyLight' },
]);
