/** Gli oggetti dei temi di stagione e di fango: autunno, ciliegi, palude. */

import { type Art, art } from './art';

/** Autunno: due foglie e una ghianda, il bottino di una passeggiata */
export const ART_AUTUMN: Art = art([
  // Foglia dietro, d'oro
  { d: 'M54.3 33.5L54.8 38.7L57.9 38.9L55.9 43.9L60.3 42.8L60.2 45.9L63.2 47L59.8 50.1L60.5 52.5L52.9 54.4L52.6 56.7L47 53.9L44 52.6L38.2 50.2L39.6 48.5L36 41.6L38.2 40.5L38.2 35.9L41.1 37.4L43.3 35.2L45.5 39.3L47.9 34.5L50.1 36.6Z', fill: 'void' },
  { d: 'M53.4 35.5L53.4 40.4L56.1 40.3L53.8 44.5L58.2 43.4L58 45.9L61 46.8L57.8 49.3L58.6 51.4L52 52.4L51.9 54.6L47.5 51.7L45.3 50.8L40.2 49.4L41.8 47.9L38.1 42.3L40.2 41.5L39.9 37.4L42.6 39.1L44.3 37.2L46.5 41.2L48.1 36.7L49.8 38.7Z', fill: 'gold' },
  { d: 'M53.4 35.5L53.4 40.4L56.1 40.3L53.8 44.5L58.2 43.4L58 45.9L61 46.8L57.8 49.3L58.6 51.4L52 52.4L51.9 54.6L47.5 51.7L46.2 51.6Z', fill: 'goldMid' },
  { d: 'M46.2 51.6L52.1 38.5M47 49.8L56.9 47.2M47 49.8L42.3 40.7M49.3 44.7L53.9 42.3M49.3 44.7L48 39.7M46.7 50.5L51.1 52.5M46.7 50.5L42.3 48.6', stroke: 'goldDark', width: 1.2 },
  // Foglia davanti, rossa
  { d: 'M31.8 40.5L35 49.7L40.3 56.5', stroke: 'void', width: 7 },
  { d: 'M22.1 1.6L29.3 9.8L34.3 6.1L36.8 16.9L43 9L46.4 14.2L53.1 11.7L51 21.1L55.4 24L45.1 36L47.8 40L35.3 41.9L29.3 43.4L17.4 47.6L17.8 42.8L3.2 37L5.6 32.4L-0.6 25.1L6.5 24.1L7.1 18L16.3 22L13.4 11.3L19.5 12.3Z', fill: 'void' },
  { d: 'M31.8 40.5L35 49.7L40.3 56.5', stroke: 'woodLight', width: 2.8 },
  { d: 'M22.6 3.8L29.2 12.1L33.7 8.3L35.4 18.7L41.6 10.8L44.6 15.5L51.2 13L48.9 21.7L53.1 24.3L43.1 35L45.9 38.8L34.3 39.9L29.2 41.1L18.5 45.6L19.2 40.9L5.3 36.2L7.9 31.9L1.7 25.3L8.7 24.5L9.2 18.9L18.3 23L14.9 13L20.7 14.2Z', fill: 'flame' },
  { d: 'M22.6 3.8L29.2 12.1L33.7 8.3L35.4 18.7L41.6 10.8L44.6 15.5L51.2 13L48.9 21.7L53.1 24.3L43.1 35L45.9 38.8L34.3 39.9L32 41.4Z', fill: 'flameDark' },
  // Sfumature a chiazze: il rosso arriva dalle punte
  { d: 'M22.6 3.8L29.2 12.1L24.5 11.5L20.7 14.2ZM33.7 8.3L35.4 18.7L31.4 13.4ZM14.9 13L18.3 23L19.4 16.4ZM51.2 13L48.9 21.7L53.1 24.3L45.4 22.6L44.6 15.5ZM1.7 25.3L7.9 31.9L5.3 36.2L11.3 31.1L8.7 24.5ZM45.9 38.8L43.1 35L39.2 37.7ZM18.5 45.6L19.2 40.9L23.9 41.6Z', fill: 'blood' },
  { d: 'M19.4 23.6L23 16.4L25.6 26.6ZM9.2 22.6L17.9 24.9L15.8 27.3ZM12.6 32.6L22 33.9L20 37.1Z', fill: 'flameLight' },
  { d: 'M32 41.4L24.3 10.6M30.9 37.1L44.6 19.2M30.9 37.1L10.4 27.7M27.9 25.1L32.6 14.9M27.9 25.1L19 18.3M31.3 38.8L41.6 36.2M31.3 38.8L21.1 41.3', stroke: 'bloodDark', width: 1.6 },
  { d: 'M30 38.2L24.5 16', stroke: 'goldLight', width: 1.2 },
  // Ghianda
  { d: 'M10 40L13 37L16 40L22 42L25 47L23.5 50L22 56L16 61.5H12L6 56L4.5 50L3 47L5 42Z', fill: 'void' },
  { d: 'M6.8 49H21.4L20 55L15 59.8H13L8 55Z', fill: 'wood' },
  { d: 'M6.8 49H12L11 55L13 59.8L8 55Z', fill: 'woodLight' },
  { d: 'M18 49H21.4L20 55L15 59.8Z', fill: 'woodMid' },
  { d: 'M12 43V39.6L13.6 39L15 43Z', fill: 'woodMid' },
  { d: 'M7 43.5L11 42H17L21 43.5L23 47L21.5 49.5H6.5L5 47Z', fill: 'woodMid' },
  { d: 'M7 43.5L11 42H15L9 46L6.5 49.5L5 47Z', fill: 'wood' },
  { d: 'M10 46.5L12 44.5M14 47.5L16.5 44.5M18.5 47.5L20 45.5', stroke: 'woodDark', width: 1.2 },
]);

/** Ciliegi: un portale rosso, e il ramo che ci si e' appoggiato */
export const ART_SAKURA: Art = art([
  { d: 'M1 7L11 9.5H40L63 7L60 20H54.5V24H58V34H54.5L56.5 51H60V61H4V51H7.5L9.5 34H6V24H9.5V20H4Z', fill: 'void' },
  // Il cielo fra i pilastri resta vuoto: si buca con la pietra del sentiero
  { d: 'M20 59.5V34H44V59.5Z', fill: 'skyDark' },
  { d: 'M20 34H44V44L36 40L28 45L20 41Z', fill: 'skyMid' },
  { d: 'M20 50L27 45L32 40L38 46L44 49V59.5H20Z', fill: 'steelMid' },
  { d: 'M32 40L35 43.5L33 45L31 43.5L28.8 45.6L28 43.6Z', fill: 'white' },
  { d: 'M29 50H35L39 59.5H25Z', fill: 'steelLight' },
  { d: 'M28 52.8H36M26.6 56.2H37.6', stroke: 'steel', width: 1.2 },
  // Pilastri
  { d: 'M12 20H19L18 52H10Z', fill: 'blood' },
  { d: 'M12 20H14.2L12.4 52H10Z', fill: 'bloodLight' },
  { d: 'M17.2 20H19L18 52H15.6Z', fill: 'bloodMid' },
  { d: 'M45 20H52L54 52H46Z', fill: 'blood' },
  { d: 'M45 20H46.8L48 52H46Z', fill: 'bloodLight' },
  { d: 'M50 20H52L54 52H51Z', fill: 'bloodMid' },
  // Basi di pietra
  { d: 'M6 52.5H21V59.5H6ZM43 52.5H58V59.5H43Z', fill: 'steelMid' },
  { d: 'M6 52.5H21V54.5H8V59.5H6ZM43 52.5H58V54.5H45V59.5H43Z', fill: 'steelLight' },
  // Traversa bassa
  { d: 'M8 26H56V32H8Z', fill: 'blood' },
  { d: 'M8 26H56V27.8H8Z', fill: 'bloodLight' },
  { d: 'M8 30.4H56V32H8Z', fill: 'bloodMid' },
  { d: 'M27.5 18H36.5V33H27.5Z', fill: 'void' },
  { d: 'M29 19H35V31.4H29Z', fill: 'goldMid' },
  { d: 'M29 19H35V20.6H30.6V31.4H29Z', fill: 'goldLight' },
  { d: 'M31.2 23H33.8M32.5 23V28.6M31.2 26H33.8', stroke: 'goldDark', width: 1.2 },
  // Architrave con le punte in su
  { d: 'M4.5 13.5L12 15H52L59.5 13.5L58.4 18.5H5.6Z', fill: 'blood' },
  { d: 'M5.4 17L58.8 17L58.4 18.5H5.6Z', fill: 'bloodMid' },
  { d: 'M3.4 9.6L11 11.5H53L60.6 9.6L59.8 13.6L52 15H12L4.2 13.6Z', fill: 'steelDark' },
  { d: 'M3.4 9.6L11 11.5H53L60.6 9.6L60.3 11L53 13H11L3.7 11Z', fill: 'steel' },
  // Ramo fiorito
  { d: 'M63 26L54 17L43 11L34 9M54 17L55 6', stroke: 'void', width: 5.5 },
  { d: 'M62 25L54 17L43 11L34 9M54 17L55 6', stroke: 'woodMid', width: 2.6 },
  { d: 'M54.3 0.3L57.8 3.6L61.4 6.7L59.4 11L57.6 15.4L52.9 14.8L48.1 14.4L47.2 9.8L46.1 5.1L50.2 2.8ZM46.1 2.6L47.9 6.5L49.8 10.3L46.6 13.2L43.5 16.2L39.8 14.1L36 12.1L36.9 7.9L37.6 3.7L41.9 3.2ZM59 12.8L61.4 16.1L63.9 19.3L61.5 22.6L59.2 25.9L55.4 24.7L51.5 23.5L51.5 19.5L51.4 15.4L55.2 14.2ZM34.3 2.1L36.8 5L39.5 7.8L37.5 11.1L35.7 14.4L32 13.6L28.2 12.9L27.8 9.1L27.3 5.3L30.8 3.8Z', fill: 'void' },
  { d: 'M54.1 2.2L56.4 5.2L59.6 7.1L57.5 10.1L56.6 13.8L53.1 12.7L49.4 13L49.3 9.3L47.8 5.9L51.3 4.7ZM45.2 4.3L46 7.4L47.9 10L45.2 11.7L43.3 14.4L40.8 12.3L37.7 11.3L38.9 8.3L38.9 5.1L42.1 5.3ZM58.5 14.6L59.8 17.3L62 19.3L59.9 21.4L58.6 24.1L56 22.7L53 22.4L53.5 19.4L52.9 16.5L55.9 16.1ZM33.9 4L35.4 6.3L37.6 8L35.8 10.1L34.9 12.7L32.4 11.7L29.6 11.6L29.8 8.9L29 6.2L31.7 5.6Z', fill: 'bloodLight' },
  { d: 'M53.2 4.2L54.3 6.1L56.3 7L54.8 8.5L54.7 10.7L52.7 9.8L50.6 10.3L50.9 8.1L49.7 6.3L51.8 5.9ZM43.4 5.6L43.6 7.5L45 8.9L43.2 9.6L42.4 11.3L41.1 9.9L39.3 9.6L40.2 8L39.9 6.1L41.8 6.5ZM57.2 16L57.7 17.7L59.2 18.7L57.8 19.7L57.3 21.4L55.9 20.3L54.2 20.4L54.7 18.7L54.1 17.1L55.9 17.1ZM32.9 5.3L33.5 6.8L35 7.5L33.7 8.6L33.5 10.1L32.1 9.3L30.5 9.5L30.9 8L30.2 6.5L31.8 6.4Z', fill: 'boneLight' },
  { d: 'M53.1 8H53.7M42.2 8.6H42.8M56.6 19H57.2M32.6 8.1H33.2', stroke: 'blood', width: 2 },
  // Petali che cadono
  { d: 'M23 37L26 36L26.6 38.4L24 39.6ZM39.6 35.6L42 37L40.6 39L38.6 37.6ZM22.6 47L25 46.6L24.6 49Z', fill: 'bloodLight' },
]);

/** Palude: la barca non va da nessuna parte, il passeggero non ha fretta */
export const ART_SWAMP: Art = art([
  // Tife, dietro a tutto
  { d: 'M52 50V14M59 50V24M47 50L45 30', stroke: 'void', width: 6 },
  { d: 'M52 13V24M59 23V33', stroke: 'void', width: 9.6 },
  { d: 'M52 50V8M59 50V18M47 50L45 30', stroke: 'leafMid', width: 2.4 },
  { d: 'M52 13V24M59 23V33', stroke: 'woodMid', width: 5.6 },
  { d: 'M51 13V23M58 23V32', stroke: 'woodLight', width: 1.6 },
  // Palo storto, con la lanterna appesa
  { d: 'M41 48L39 9L33 4L23 5', stroke: 'void', width: 7.4 },
  { d: 'M41 48L39 9L33 4L23 5', stroke: 'woodMid', width: 4 },
  { d: 'M40 47L38 9.6L32.6 3.6L23 4.4', stroke: 'woodLight', width: 1.3 },
  { d: 'M23 5V9', stroke: 'void', width: 5.4 },
  { d: 'M17 8H29L34 13V25L30 30H16L12 25V13Z', fill: 'void' },
  { d: 'M23 5.6V9.6', stroke: 'steel', width: 2 },
  { d: 'M18 9.6H28L31.6 13.4H14.4Z', fill: 'goldMid' },
  { d: 'M18 9.6H25L19 13.4H14.4Z', fill: 'goldLight' },
  { d: 'M15 14.6H31V24.6H15Z', fill: 'flame' },
  { d: 'M17 14.6H29L27 24.6H19Z', fill: 'gold' },
  { d: 'M23 15.6L26 20.4L24.6 24H21.4L20 20.4Z', fill: 'white' },
  { d: 'M18.8 14.6V24.6M27.4 14.6V24.6', stroke: 'void', width: 1.4 },
  { d: 'M14 25H32L29.4 28.4H16.6Z', fill: 'goldDark' },
  { d: 'M14 25H26L25 26.6H15.2Z', fill: 'goldMid' },
  // Il passeggero
  { d: 'M10 47V39L12.4 33L17 30.6L21 33H25L29 30.6L33.6 33L36 39V47Z', fill: 'void' },
  { d: 'M12 47V39.4L14 34.4L17 32.6L20.4 35H25.6L29 32.6L32 34.4L34 39.4V47Z', fill: 'leaf' },
  { d: 'M12 47V39.4L14 34.4L17 32.6L15.4 38.6L14.6 47Z', fill: 'leafLight' },
  { d: 'M32 34.4L34 39.4V47H28L31 41Z', fill: 'leafMid' },
  { d: 'M14.6 34.4H20V38.8H14.6ZM26 34.4H31.4V38.8H26Z', fill: 'goldLight' },
  { d: 'M16 36.2H20V38H16ZM27.4 36.2H31.4V38H27.4Z', fill: 'void' },
  { d: 'M21 40.4H25', stroke: 'leafDark', width: 1.8 },
  // Scafo: fasciame, bordo in luce, falla rattoppata
  { d: 'M1 35.6L9 34.6L15 42H45L53 34.6L63 33.6L61 47L54 57.6H9L3.4 48Z', fill: 'void' },
  { d: 'M3.6 38L8 37.4L14 44.4H46L54 37.2L60.2 36.4L58.6 46.4L52.6 55.6H10.6L5.6 47.4Z', fill: 'woodMid' },
  { d: 'M3.6 38L8 37.4L14 44.4H30L28 49H6.6L5.6 47.4Z', fill: 'wood' },
  { d: 'M3.6 38L8 37.4L14 44.4H46L54 37.2L60.2 36.4L60 38.4L54.6 39.6L47 46.6H13L7.4 39.8L4 40.2Z', fill: 'woodLight' },
  { d: 'M59.4 41L58.6 46.4L52.6 55.6H34L48 52Z', fill: 'woodDark' },
  { d: 'M7.4 50.4H56M22 47V50M42 47V50', stroke: 'woodDark', width: 1.4 },
  { d: 'M47 41L54 37.2L57 36.8L55.6 42L53.6 40.6L52 45L50 42L48.4 44Z', fill: 'leafMid' },
  { d: 'M49 40.6L54 37.2L57 36.8L52 40Z', fill: 'leaf' },
  // Acqua ferma e una ninfea
  { d: 'M1 51.6L9 49.6L20 51.6L32 50L45 51.8L55 49.6L63 51.6V61.4H1Z', fill: 'void' },
  { d: 'M3 53L9 51.4L20 53.4L32 52L45 53.6L55 51.4L61 53V59.6H3Z', fill: 'leafDark' },
  { d: 'M3 53L9 51.4L20 53.4L32 52L28 54.8L12 55.4Z', fill: 'leafMid' },
  { d: 'M8 57.8H15M50 57H57', stroke: 'leafMid', width: 1.3 },
  { d: 'M21 57.4L26 54.6H39L44 57.4L39 59.6H26Z', fill: 'leaf' },
  { d: 'M27.6 57.4L26.4 51.6L30.4 53L33.6 48L36.8 53L40.8 51.6L39.6 57.4L36 59.4H31.2Z', fill: 'void' },
  { d: 'M29 56.8L28.2 53.6L31.4 55L33.6 50.8L35.8 55L39 53.6L38.2 56.8L35.6 58.2H31.6Z', fill: 'mana' },
  { d: 'M29 56.8L28.2 53.6L31.4 55L33.6 50.8V58.2H31.6Z', fill: 'manaLight' },
]);
