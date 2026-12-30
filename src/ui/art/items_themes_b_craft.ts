/** Temi rari di mestiere: vetro soffiato, ottone, fosfori. */

import { type Art, art } from './art';

/** Alchimia: il pallone bolle e il collo distilla goccia a goccia nella fiala */
export const ART_ALCHEMY: Art = art([
  { d: 'M17 2H33V7L45 7L55 15V33L61 37V61H43V48L46 61H4L8 46L3 38V26L9 17L17 13Z', fill: 'void' },
  // Treppiede
  { d: 'M11 45L7.5 59M39 45L42.5 59', stroke: 'steelMid', width: 3.4 },
  { d: 'M10.4 45L6.9 58.5', stroke: 'steelLight', width: 1.2 },
  { d: 'M9 43.5H41V47H9Z', fill: 'steelMid' },
  { d: 'M9 43.5H41V44.8H9Z', fill: 'steelLight' },
  // Fiamma
  { d: 'M25 46.5L30 52L31.5 56L29 60H21L18.5 56L20 51.5L22.5 53Z', fill: 'flame' },
  { d: 'M25 51L27.8 55.5L27 60H23L22 56Z', fill: 'goldLight' },
  // Collo che scende alla fiala
  { d: 'M29 11H43.5L50.5 16.5V36', stroke: 'skyDark', width: 6 },
  { d: 'M29 11H43.5L50.5 16.5V36', stroke: 'skyMid', width: 3.6 },
  { d: 'M31 9.8H43.8L51.2 15.6', stroke: 'skyLight', width: 1.4 },
  // Pallone
  { d: 'M19 11H31V16.5L39 19.5L45 27V36.5L39.5 43.5H10.5L5 36.5V27L11 19.5L19 16.5Z', fill: 'skyDark' },
  { d: 'M21 11H29V18L37.5 21L43 28V35.8L38.5 41.5H11.5L7 35.8V28L12.5 21L21 18Z', fill: 'skyMid' },
  // Liquido
  { d: 'M7 29H43V35.8L38.5 41.5H11.5L7 35.8Z', fill: 'leaf' },
  { d: 'M43 29V35.8L38.5 41.5H20L33 38L37 29Z', fill: 'leafMid' },
  { d: 'M7 29H43V31H7Z', fill: 'leafLight' },
  { d: 'M7 31H12L14 38L17 41.5H11.5L7 35.8Z', fill: 'leafLight', opacity: 0.6 },
  { d: 'M20 33H24V37H20ZM28 35H31V38H28ZM31 25H34V28H31ZM22.5 23H25.5V26H22.5Z', fill: 'leafLight' },
  { d: 'M27 19H29V21H27Z', fill: 'leaf' },
  // Riflesso
  { d: 'M10.5 27.5L14.5 22.5L18 21', stroke: 'white', width: 2 },
  // Tappo
  { d: 'M18.5 3.5H31.5V8L30 11.5H20L18.5 8Z', fill: 'wood' },
  { d: 'M18.5 3.5H25V11.5H20L18.5 8Z', fill: 'woodLight' },
  { d: 'M28 5.5V8M22 7V9.5', stroke: 'woodDark', width: 1.3 },
  // Fiala e goccia
  { d: 'M45 38H59.5V59.5H45Z', fill: 'skyDark' },
  { d: 'M46.5 40H58V58H46.5Z', fill: 'skyMid' },
  { d: 'M46.5 48H58V58H46.5Z', fill: 'mana' },
  { d: 'M54 50H58V58H49Z', fill: 'manaMid' },
  { d: 'M46.5 48H58V49.6H46.5Z', fill: 'manaLight' },
  { d: 'M50.5 41L52.5 44L51.5 46H49.5L48.5 44Z', fill: 'manaLight' },
  { d: 'M43.8 36.5H60V39H43.8Z', fill: 'goldMid' },
  { d: 'M43.8 36.5H54V37.8H43.8Z', fill: 'goldLight' },
  { d: 'M48 51.5V55.5', stroke: 'white', width: 1.5 },
]);

/** Orologeria: l'ora la segna la ruota grande, la fatica la fa quella piccola */
export const ART_CLOCKWORK: Art = art([
  { d: 'M45.4 37.1L45.8 33.7L50.2 33.7L50.6 37.1L53.9 38.5L56.6 36.3L59.7 39.4L57.5 42.1L58.9 45.4L62.3 45.8L62.3 50.2L58.9 50.6L57.5 53.9L59.7 56.6L56.6 59.7L53.9 57.5L50.6 58.9L50.2 62.3L45.8 62.3L45.4 58.9L42.1 57.5L39.4 59.7L36.3 56.6L38.5 53.9L37.1 50.6L33.7 50.2L33.7 45.8L37.1 45.4L38.5 42.1L36.3 39.4L39.4 36.3L42.1 38.5Z', fill: 'void' },
  // Ruota piccola, acciaio
  { d: 'M45.9 39.1L46.1 35.5L49.9 35.5L50.1 39.1L52.8 40.2L55.5 37.9L58.1 40.5L55.8 43.2L56.9 45.9L60.5 46.1L60.5 49.9L56.9 50.1L55.8 52.8L58.1 55.5L55.5 58.1L52.8 55.8L50.1 56.9L49.9 60.5L46.1 60.5L45.9 56.9L43.2 55.8L40.5 58.1L37.9 55.5L40.2 52.8L39.1 50.1L35.5 49.9L35.5 46.1L39.1 45.9L40.2 43.2L37.9 40.5L40.5 37.9L43.2 40.2Z', fill: 'steel' },
  { d: 'M58.1 40.5L55.8 43.2L56.9 45.9L60.5 46.1L60.5 49.9L56.9 50.1L55.8 52.8L58.1 55.5L55.5 58.1L52.8 55.8L50.1 56.9L49.9 60.5L46.1 60.5L45.9 56.9L43.2 55.8L40.5 58.1Z', fill: 'steelMid' },
  { d: 'M46.6 36.2H49.4M53 40.3L55.4 38.6M36.2 46.8H39.6', stroke: 'steelLight', width: 1.4 },
  { d: 'M53.5 50.3L50.3 53.5L45.7 53.5L42.5 50.3L42.5 45.7L45.7 42.5L50.3 42.5L53.5 45.7Z', fill: 'steelDark' },
  { d: 'M51.7 49.5L49.5 51.7L46.5 51.7L44.3 49.5L44.3 46.5L46.5 44.3L49.5 44.3L51.7 46.5Z', fill: 'flame' },
  { d: 'M44.3 46.5L46.5 44.3H49.5L44.3 49.5Z', fill: 'flameLight' },
  { d: 'M46.2 49.8L49.8 46.2', stroke: 'void', width: 1.6 },
  // Ruota grande, ottone
  { d: 'M23 6.9L23.8 1.7L30.2 1.7L31 6.9L36.2 8.5L39.9 4.9L45 8.6L42.7 13.3L45.8 17.6L51 16.9L53 22.9L48.3 25.3L48.3 30.7L53 33.1L51 39.1L45.8 38.4L42.7 42.7L45 47.4L39.9 51.1L36.2 47.5L31 49.1L30.2 54.3L23.8 54.3L23 49.1L17.8 47.5L14.1 51.1L9 47.4L11.3 42.7L8.2 38.4L3 39.1L1 33.1L5.7 30.7L5.7 25.3L1 22.9L3 16.9L8.2 17.6L11.3 13.3L9 8.6L14.1 4.9L17.8 8.5Z', fill: 'void' },
  { d: 'M23.3 8.8L24.1 3.7L29.9 3.7L30.7 8.8L35.3 10.4L38.9 6.6L43.7 10L41.2 14.7L44.1 18.6L49.2 17.7L51 23.3L46.3 25.6L46.3 30.4L51 32.7L49.2 38.3L44.1 37.4L41.2 41.3L43.7 46L38.9 49.4L35.3 45.6L30.7 47.2L29.9 52.3L24.1 52.3L23.3 47.2L18.7 45.6L15.1 49.4L10.3 46L12.8 41.3L9.9 37.4L4.8 38.3L3 32.7L7.7 30.4L7.7 25.6L3 23.3L4.8 17.7L9.9 18.6L12.8 14.7L10.3 10L15.1 6.6L18.7 10.4Z', fill: 'gold' },
  { d: 'M43.7 10L41.2 14.7L44.1 18.6L49.2 17.7L51 23.3L46.3 25.6L46.3 30.4L51 32.7L49.2 38.3L44.1 37.4L41.2 41.3L43.7 46L38.9 49.4L35.3 45.6L30.7 47.2L29.9 52.3L24.1 52.3L23.3 47.2L18.7 45.6L15.1 49.4L10.3 46Z', fill: 'goldMid' },
  { d: 'M23.3 8.8L24.1 3.7L29.9 3.7M18.7 10.4L15.1 6.6L10.3 10L12.8 14.7L9.9 18.6L4.8 17.7L3 23.3L7.7 25.6V30.4', stroke: 'goldLight', width: 1.4 },
  { d: 'M49.2 38.3L44.1 37.4L41.2 41.3L43.7 46M35.3 45.6L30.7 47.2L29.9 52.3H24.1', stroke: 'goldDark', width: 1.6 },
  // Quadrante
  { d: 'M41 31.8L37.3 38.3L30.8 42L23.2 42L16.7 38.3L13 31.8L13 24.2L16.7 17.7L23.2 14L30.8 14L37.3 17.7L41 24.2Z', fill: 'void' },
  { d: 'M39.1 31.2L35.8 36.8L30.2 40.1L23.8 40.1L18.2 36.8L14.9 31.2L14.9 24.8L18.2 19.2L23.8 15.9L30.2 15.9L35.8 19.2L39.1 24.8Z', fill: 'bone' },
  { d: 'M18.2 36.8L14.9 31.2L14.9 24.8L18.2 19.2L23.8 15.9L30.2 15.9L35.8 19.2Z', fill: 'boneLight' },
  { d: 'M27 18V20.5M37 28H34.5M27 38V35.5M17 28H19.5', stroke: 'woodMid', width: 2 },
  { d: 'M32 19.4L31.4 20.4M35.6 23L34.6 23.6M35.6 33L34.6 32.4M32 36.6L31.4 35.6M22 36.6L22.6 35.6M18.4 33L19.4 32.4M18.4 23L19.4 23.6M22 19.4L22.6 20.4', stroke: 'boneDark', width: 1.2 },
  { d: 'M27 28L21.5 22.5M27 28L33 24.5', stroke: 'void', width: 2.6 },
  { d: 'M27 28L25 33', stroke: 'blood', width: 1.4 },
  { d: 'M25 26H29V30H25Z', fill: 'goldMid' },
  { d: 'M25 26H28L25 29Z', fill: 'goldLight' },
]);

/** Terminale: qualcuno ha lasciato un comando a meta' */
export const ART_TERMINAL: Art = art([
  { d: 'M9 2H52L58 7V41L54 46H48L61 50V61H3V50L14 46H10L5 41V6Z', fill: 'void' },
  // Mobile: fianco, fronte, filo di luce
  { d: 'M10 4H51L56 8V40.5L53 44H11L7 40V7Z', fill: 'steelMid' },
  { d: 'M10 4H49V40L46 42.5H11L7 39.5V7Z', fill: 'steel' },
  { d: 'M10 4H49L47.5 6H11.5L9 8.5V40.8L7 39.5V7Z', fill: 'steelLight' },
  { d: 'M51.5 11H54M51.5 14.5H54M51.5 18H54M51.5 21.5H54', stroke: 'steelDark', width: 1.4 },
  // Tubo
  { d: 'M13 8.5H43L46 11.5V33L43 36H13L10.5 33V11.5Z', fill: 'void' },
  { d: 'M14.5 10.5H41.5L44 13V31.5L41.5 34H14.5L12.5 31.5V13Z', fill: 'leafDark' },
  { d: 'M14.5 10.5H30L12.5 26V13Z', fill: 'leafMid', opacity: 0.55 },
  // Righe scritte
  { d: 'M16 14.5H22M25 14.5H35M16 18.5H31M34 18.5H38', stroke: 'leaf', width: 1.8 },
  { d: 'M16.5 23L21 26.5L16.5 30', stroke: 'leafLight', width: 2.6 },
  { d: 'M24.5 23H30.5V31H24.5Z', fill: 'leafLight' },
  { d: 'M35 31.5L41.5 25V31L39 32.5H34Z', fill: 'leafMid', opacity: 0.5 },
  // Comandi sotto lo schermo
  { d: 'M13 38H28V40.5H13Z', fill: 'steelDark' },
  { d: 'M35 37.8H38V40.6H35Z', fill: 'leaf' },
  { d: 'M41 37.8H45V40.6H41Z', fill: 'blood' },
  { d: 'M41 37.8H45V38.8H41Z', fill: 'bloodLight' },
  // Collo
  { d: 'M20 44H44V48H20Z', fill: 'steelDark' },
  // Tastiera
  { d: 'M13 48H51L59 51.5V59.5H5V51.5Z', fill: 'steelMid' },
  { d: 'M13 48H51L58 51L57 56H7L6 51Z', fill: 'steel' },
  { d: 'M13 48H51L53 48.9H12.6L6.4 52L6 51Z', fill: 'steelLight' },
  { d: 'M5 57H59V59.5H5Z', fill: 'steelDark' },
  { d: 'M14 50.8H17M20.5 50.8H23.5M27 50.8H30M33.5 50.8H36.5M40 50.8H43M46.5 50.8H49.5', stroke: 'void', width: 2.4 },
  { d: 'M11 54.2H15M19 54.2H41M45 54.2H47M51 54.2H53', stroke: 'void', width: 2.4 },
  { d: 'M14 50.4H16.6M20.5 50.4H23.1M27 50.4H29.6M33.5 50.4H36.1M40 50.4H42.6M19 53.8H40.6M11 53.8H14.6', stroke: 'ink', width: 1.2 },
  { d: 'M46.5 50.4H49.4M51 53.8H53', stroke: 'flame', width: 1.4 },
]);
