/** Temi leggendari: il drago sul mucchio, il pianeta, l'aurora, il trono. */

import { type Art, art } from './art';

/** Tesoro: dorme con un occhio solo, l'altro conta le monete */
export const ART_HOARD: Art = art([
  { d: 'M2 4L10 5L20 12L24 9L28 5L31 13L40 18L52 20L60 25L62 32L58 38L62 46V61H2V44L5 34L4 24L9 18L3 11Z', fill: 'void' },
  // Corna
  { d: 'M4 6L10 7L21 15L18 21L12 18L9 11Z', fill: 'bone' },
  { d: 'M4 6L10 7L21 15L19.6 17.4L10 10Z', fill: 'boneLight' },
  { d: 'M10 10L12.4 8.6M14 14L16.4 11.6', stroke: 'boneDark', width: 1.4 },
  { d: 'M27.4 8L29.6 14L27 17L22 14Z', fill: 'bone' },
  { d: 'M27.4 8L22 14L24 15Z', fill: 'boneLight' },
  // Collo e testa
  { d: 'M12 19L20 14.5L29 15.5L39 20L51 22L58 26L60 31L57 36L40 41L30 46H6V35L6 25Z', fill: 'blood' },
  { d: 'M60 31L57 36L40 41L30 46H12L24 40L38 36L54 33Z', fill: 'bloodMid' },
  { d: 'M12 19L20 14.5L29 15.5L39 20L51 22L58 26L52 25L38 23L28 19L20 18L9 25L7 34L6 25Z', fill: 'bloodLight' },
  // Orecchio a pinna e squame
  { d: 'M7 27L15 24L19 29L15 31L18 35L12 35L13 40L7 38Z', fill: 'bloodDark' },
  { d: 'M9 28L14.6 26M9.6 32L14 31.6M9 36L11.6 35.6', stroke: 'flame', width: 1.6 },
  { d: 'M35 24L38 26L41 25M42 27L45 28.6L48 27.4M22 36L25 38L28 36.6M30 32.6L33 34.4L36 33', stroke: 'bloodDark', width: 1.4 },
  // Occhio
  { d: 'M21 22L28 20.5L34 26L28 30L22 28Z', fill: 'void' },
  { d: 'M23.4 24.4L27.6 23.4L31.6 26L27.6 28.4L24 27Z', fill: 'gold' },
  { d: 'M27 23.6H29V28H27Z', fill: 'void' },
  { d: 'M24.8 24.6H26.4V26H24.8Z', fill: 'white' },
  { d: 'M20.5 21.4L28 19.6L35.4 25.4', stroke: 'bloodDark', width: 2 },
  // Narice, bocca, denti
  { d: 'M52.6 26.6L56 27.6L54.4 29.6Z', fill: 'void' },
  { d: 'M59 32.6L45 35.4L36 38.4L30 37', stroke: 'void', width: 1.6 },
  { d: 'M53 34L52 38L50 34.6ZM46 35.4L44.6 39.4L42.6 36.4ZM57 33.2L56.4 36L55 33.6Z', fill: 'boneLight' },
  // Mucchio d'oro
  { d: 'M3.5 47L9 43L17 41L25 40L34 42L42 39L52 39.5L60.5 45V59.5H3.5Z', fill: 'goldDark' },
  { d: 'M4 46.4L6.5 49.5H10.5L13 46.4V49.5L10.5 51.7H6.5L4 49.5ZM13 43.9L15.5 47H19.5L22 43.9V47L19.5 49.2H15.5L13 47ZM22 42L24.5 45.1H28.5L31 42V45.1L28.5 47.3H24.5L22 45.1ZM42 40.9L44.5 44H48.5L51 40.9V44L48.5 46.2H44.5L42 44ZM51 42.4L53.5 45.5H57.5L60 42.4V45.5L57.5 47.7H53.5L51 45.5ZM8.5 51.4L11 54.5H15L17.5 51.4V54.5L15 56.7H11L8.5 54.5ZM18 49.4L20.5 52.5H24.5L27 49.4V52.5L24.5 54.7H20.5L18 52.5ZM41 47.4L43.5 50.5H47.5L50 47.4V50.5L47.5 52.7H43.5L41 50.5ZM50.5 48.8L53 51.9H57L59.5 48.8V51.9L57 54.1H53L50.5 51.9ZM29 46.6L31.5 49.7H35.5L38 46.6V49.7L35.5 51.9H31.5L29 49.7ZM4 54.8L6.5 57.9H10.5L13 54.8V57.9L10.5 60.1H6.5L4 57.9ZM13 54.2L15.5 57.3H19.5L22 54.2V57.3L19.5 59.5H15.5L13 57.3ZM23.5 54.6L26 57.7H30L32.5 54.6V57.7L30 59.9H26L23.5 57.7ZM33 54.8L35.5 57.9H39.5L42 54.8V57.9L39.5 60.1H35.5L33 57.9ZM51.5 54.4L54 57.5H58L60.5 54.4V57.5L58 59.7H54L51.5 57.5Z', fill: 'goldMid' },
  { d: 'M6.5 45H10.5L13 46.4V48.2L10.5 49.5H6.5L4 48.2V46.4ZM15.5 42.5H19.5L22 43.9V45.7L19.5 47H15.5L13 45.7V43.9ZM24.5 40.6H28.5L31 42V43.8L28.5 45.1H24.5L22 43.8V42ZM44.5 39.5H48.5L51 40.9V42.7L48.5 44H44.5L42 42.7V40.9ZM53.5 41H57.5L60 42.4V44.2L57.5 45.5H53.5L51 44.2V42.4ZM11 50H15L17.5 51.4V53.2L15 54.5H11L8.5 53.2V51.4ZM20.5 48H24.5L27 49.4V51.2L24.5 52.5H20.5L18 51.2V49.4ZM43.5 46H47.5L50 47.4V49.2L47.5 50.5H43.5L41 49.2V47.4ZM53 47.4H57L59.5 48.8V50.6L57 51.9H53L50.5 50.6V48.8ZM31.5 45.2H35.5L38 46.6V48.4L35.5 49.7H31.5L29 48.4V46.6ZM6.5 53.4H10.5L13 54.8V56.6L10.5 57.9H6.5L4 56.6V54.8ZM15.5 52.8H19.5L22 54.2V56L19.5 57.3H15.5L13 56V54.2ZM26 53.2H30L32.5 54.6V56.4L30 57.7H26L23.5 56.4V54.6ZM35.5 53.4H39.5L42 54.8V56.6L39.5 57.9H35.5L33 56.6V54.8ZM54 53H58L60.5 54.4V56.2L58 57.5H54L51.5 56.2V54.4Z', fill: 'gold' },
  { d: 'M6.4 46.2H9M15.4 43.7H18M24.4 41.8H27M44.4 40.7H47M53.4 42.2H56M10.9 51.2H13.5M20.4 49.2H23M43.4 47.2H46M52.9 48.6H55.5M31.4 46.4H34M6.4 54.6H9M15.4 54H18M25.9 54.4H28.5M35.4 54.6H38M53.9 54.2H56.5', stroke: 'goldLight', width: 1.3 },
  // Gemme
  { d: 'M27 46.5H36L39 50L31.5 57L24 50Z', fill: 'void' },
  { d: 'M28 48H35L37 50.2L31.5 55L26 50.2Z', fill: 'sky' },
  { d: 'M28 48H32L29.5 53L26 50.2Z', fill: 'skyLight' },
  { d: 'M16.5 55L20 52L23.5 55L20 60.5Z', fill: 'void' },
  { d: 'M18 55.2L20 53.6L22 55.2L20 58.6Z', fill: 'leaf' },
  { d: 'M41 54H48L50 57L48 60H41L39 57Z', fill: 'void' },
  { d: 'M41.8 55.4H47.2L48.4 57L47.2 58.8H41.8L40.6 57Z', fill: 'mana' },
  { d: 'M41.8 55.4H46L41 57.6Z', fill: 'manaLight' },
]);

/** Cosmo: il pianeta con l'anello, e la luna che gli gira al largo */
export const ART_COSMOS: Art = art([
  { d: 'M58.3 23.9A28 9 -20 1 1 5.7 43.1A28 9 -20 1 1 58.3 23.9Z', stroke: 'void', width: 8 },
  { d: 'M25 11H39L49 17L55 27V40L49 50L39 56H25L15 50L9 40V27L15 17Z', fill: 'void' },
  { d: 'M5.7 43.1A28 9 -20 0 1 58.3 23.9', stroke: 'goldDark', width: 4.4 },
  // Globo a fasce
  { d: 'M25.6 13H38.4L47.4 18.2L53 27.6V39.4L47.4 48.8L38.4 54H25.6L16.6 48.8L11 39.4V27.6L16.6 18.2Z', fill: 'mana' },
  { d: 'M25.6 13H38.4L41 14.6L30 19L14.5 21.8L16.6 18.2Z', fill: 'manaLight' },
  { d: 'M12.4 25.4L30 22L44 16.4L47.4 18.2L50 22.6L34 29L11 33.4V27.6Z', fill: 'bloodLight' },
  { d: 'M12.4 25.4L30 22L36 19.6L32 25L11 29.6V27.6Z', fill: 'flameLight' },
  { d: 'M11 38L34 33.6L53 26.6V33L36 40L13.4 43.6L11 39.4Z', fill: 'manaMid' },
  { d: 'M47.4 18.2L53 27.6V39.4L47.4 48.8L38.4 54H25.6L20 50.8L34 49L43 41L47 30Z', fill: 'manaDark', opacity: 0.65 },
  { d: 'M36 23L41 21.4L43 23.4L39 26L35.4 25.6Z', fill: 'blood' },
  { d: 'M13 28L18 19.4L26 14.6H33', stroke: 'white', width: 1.4 },
  // Anello davanti
  { d: 'M58.3 23.9A28 9 -20 0 1 5.7 43.1', stroke: 'void', width: 8 },
  { d: 'M58.3 23.9A28 9 -20 0 1 5.7 43.1', stroke: 'goldMid', width: 4.8 },
  { d: 'M58.6 23A28 9 -20 0 1 6 42.2', stroke: 'goldLight', width: 1.5 },
  { d: 'M57.6 25.8A28 9 -20 0 1 6.4 44.8', stroke: 'goldDark', width: 1.2 },
  // Luna
  { d: 'M50 45H57L61 49V56L57 60H50L46 56V49Z', fill: 'void' },
  { d: 'M50.8 47H56.2L59 49.8V55.2L56.2 58H50.8L48 55.2V49.8Z', fill: 'steelLight' },
  { d: 'M59 50V55.2L56.2 58H50.8L49.4 56.6L55 54.6Z', fill: 'steel' },
  { d: 'M51 50H53.4V52.4H51ZM55 53.4H56.6V55H55Z', fill: 'steelMid' },
  // Stelle
  { d: 'M9 2L11.6 7.4L17 10L11.6 12.6L9 18L6.4 12.6L1 10L6.4 7.4Z', fill: 'void' },
  { d: 'M9 5L10.4 8.6L14 10L10.4 11.4L9 15L7.6 11.4L4 10L7.6 8.6Z', fill: 'goldLight' },
  { d: 'M54 4L55.8 7.2L59 9L55.8 10.8L54 14L52.2 10.8L49 9L52.2 7.2Z', fill: 'void' },
  { d: 'M54 6.4L54.9 8.1L56.6 9L54.9 9.9L54 11.6L53.1 9.9L51.4 9L53.1 8.1Z', fill: 'skyLight' },
  { d: 'M12 52L13.4 54.6L16 56L13.4 57.4L12 60L10.6 57.4L8 56L10.6 54.6Z', fill: 'sky' },
]);

/** Aurora: tre tende di luce dietro la cima, che per una volta non e' la meta */
export const ART_AURORA: Art = art([
  { d: 'M3 13L9 6L16 10L23 2L30 7L38 1L45 6L52 3L59 8L62 14L60 30L62 45V61H2V44L4 30Z', fill: 'void' },
  // Notte
  { d: 'M5 13.6L9.4 8.6L16.4 12.6L23.4 4.8L30.2 9.6L38.2 3.6L45 8.4L52 5.4L57.8 9.6L60 14.4L58 30V46H5L6 30Z', fill: 'night' },
  // Tenda viola, la piu' lontana
  { d: 'M38.2 3.6L45 8.4L52 5.4L57.8 9.6L60 14.4L57 21L58 29L54.6 24L52 30L48.6 23L45 27L42 20Z', fill: 'manaMid' },
  { d: 'M45 8.4L48.6 7V23L45 27L46.6 16ZM52 5.4L55 7.6L54 15L54.6 24L52 30L53 16Z', fill: 'mana' },
  { d: 'M52 5.4L53.4 6.4L52.6 16L53 25L52 30L52.4 16Z', fill: 'manaLight' },
  // Tenda azzurra
  { d: 'M23.4 4.8L30.2 9.6L38.2 3.6L43 7L41 15L43 24L42 35L38 28L34 36L30.6 27L26 33L23 24Z', fill: 'skyMid' },
  { d: 'M30.2 9.6L34 6.8L32.6 17L34.6 26L34 36L30.6 27L31.6 18ZM38.2 3.6L40.6 5.3L38.6 14L40.6 24L42 35L38 28L36.8 15Z', fill: 'sky' },
  { d: 'M38.2 3.6L39.4 4.5L37.8 14L39 25L38 28L36.8 15Z', fill: 'skyLight' },
  // Tenda verde, davanti
  { d: 'M5 13.6L9.4 8.6L16.4 12.6L23.4 4.8L28.6 8.5L26 17L28.4 27L27 41L23 33L19 42L14.6 34L10 42L5 36L7 24Z', fill: 'leafMid' },
  { d: 'M5 13.6L9.4 8.6L8.6 18L11 27L10 42L5 36L7 24ZM16.4 12.6L20 8.6L18 19L20.4 29L19 42L14.6 34L16 24L14.4 17Z', fill: 'leaf' },
  { d: 'M5 13.6L6.6 11.8L6.8 18L8.6 25L6.6 37.4L5 36L7 24ZM16.4 12.6L17.8 11L16 18.6L17.8 26L15.8 36L14.6 34L16 24L14.4 17Z', fill: 'leafLight' },
  // Cime
  { d: 'M39 21L46 30L51 27L62 44V61H2V48L14 38L20 42Z', fill: 'void' },
  { d: 'M39 24L46 33L51 30.4L60 45V59.5H22L24 44Z', fill: 'steelMid' },
  { d: 'M39 24L31 34.6L24 44L20 59.5H36L34 48L39 40Z', fill: 'steel' },
  { d: 'M39 24L46 33L43 36L41 34L39 40L36 36L31 40L29 37.4Z', fill: 'white' },
  { d: 'M39 24L46 33L43 36L41 34L39 40Z', fill: 'steelLight' },
  { d: 'M51 30.4L56.4 39L53 38L51 41L48 37L47 33Z', fill: 'steelLight' },
  { d: 'M43 44L47 50L45 59.5H60V47L54 45L50 48Z', fill: 'steelDark' },
  { d: 'M14 40.4L24 50V59.5H4V49Z', fill: 'steel' },
  { d: 'M14 40.4L4 49V52L9 49L12 52L14 48L17 50L20 46.2Z', fill: 'white' },
  // Riflesso verde sulla neve
  { d: 'M29.4 37L38.6 24.6M5 48.4L13.4 41.2', stroke: 'leafLight', width: 1.3 },
  // Abeti
  { d: 'M12 44L20 57V61H4V57ZM54 42L62 56V61H46V56Z', fill: 'void' },
  { d: 'M12 47L15 52H13.8L17.6 58H6.4L10.2 52H9ZM54 45L57 50.4H55.8L59.8 57H48.2L52.2 50.4H51Z', fill: 'leafDark' },
  { d: 'M12 47V52H9ZM12 52V58H6.4L10.2 52ZM54 45V50.4H51ZM54 50.4V57H48.2L52.2 50.4Z', fill: 'leafMid' },
  { d: 'M12 58V59.5M54 57V59.5', stroke: 'woodMid', width: 2 },
  { d: 'M20 57H46V59.5H20Z', fill: 'steelLight' },
]);

/** Trono: comodo no, ma nessuno chiede il permesso di alzarsi */
export const ART_ROYAL: Art = art([
  { d: 'M32 1L37 5L44 3L43 11L50 13L52 28L58 29V46L56 48V53L61 55V61H3V55L8 53V48L6 46V29L12 28L14 13L21 11L20 3L27 5Z', fill: 'void' },
  // Schienale
  { d: 'M16 15L22 12H42L48 15L50 46H14Z', fill: 'goldMid' },
  { d: 'M16 15L22 12H42L44 13L23 14.4L19 17L17 46H14Z', fill: 'goldLight' },
  { d: 'M45 17L48 15L50 46H46Z', fill: 'goldDark' },
  { d: 'M20.5 18L24 16H40L43.5 18L45 44H19Z', fill: 'bloodDark' },
  { d: 'M22 19L25 17.6H39L42 19L43.4 44H20.6Z', fill: 'blood' },
  { d: 'M22 19L25 17.6H31L25 26L22.6 44H20.6Z', fill: 'bloodLight' },
  { d: 'M42 19L43.4 44H36L39.6 30Z', fill: 'bloodMid' },
  // Trapunta: le losanghe arrivano ai bordi, coi chiodi agli incroci
  { d: 'M24 18.4L40.6 33L31.8 41M40 18.4L22.6 33L31.8 41M31.8 41L34 43.6M31.8 41L29.6 43.6', stroke: 'bloodDark', width: 1.2 },
  { d: 'M32 23.2L34 25.4L32 27.6L30 25.4ZM23 31L25 33L23 35L21.6 33ZM41 31L42.4 33L41 35L39 33ZM31.8 36L33.6 38L31.8 40L30 38Z', fill: 'gold' },
  // Corona in cima
  { d: 'M21.6 5L27 7.6L32 3L37 7.6L42.4 5L41 14H23Z', fill: 'gold' },
  { d: 'M21.6 5L27 7.6L32 3L32 6L27.4 10.4L24 9L24.6 14H23Z', fill: 'goldLight' },
  { d: 'M42.4 5L41 14H36L38.4 9Z', fill: 'goldMid' },
  { d: 'M23 12H41V14H23Z', fill: 'goldDark' },
  { d: 'M30 8.6L32 6.8L34 8.6L32 11.4Z', fill: 'sky' },
  { d: 'M14 16.5L16.5 13L19 16.5L16.5 19ZM45 16.5L47.5 13L50 16.5L47.5 19Z', fill: 'gold' },
  // Seduta
  { d: 'M13 39H51V48H13Z', fill: 'void' },
  { d: 'M15 40H49L51 46H13Z', fill: 'blood' },
  { d: 'M15 40H49L49.6 41.8H14.4Z', fill: 'bloodLight' },
  { d: 'M13 45H51V51H13Z', fill: 'goldMid' },
  { d: 'M13 45H51V46.4H13Z', fill: 'goldLight' },
  { d: 'M36 46.4H51V51H34Z', fill: 'goldDark' },
  { d: 'M29 48.6L32 46.6L35 48.6L32 50.8Z', fill: 'mana' },
  // Braccioli
  { d: 'M8 31H16V51H10V45H8Z', fill: 'gold' },
  { d: 'M8 31H16V33H10V45H8Z', fill: 'goldLight' },
  { d: 'M13.6 34H16V51H13Z', fill: 'goldMid' },
  { d: 'M48 31H56V45H54V51H48Z', fill: 'goldMid' },
  { d: 'M48 31H56V33H48Z', fill: 'goldLight' },
  { d: 'M53 34H56V45H54V51H52Z', fill: 'goldDark' },
  { d: 'M10.4 36H13.4V39H10.4ZM50.2 36H53.2V39H50.2Z', fill: 'blood' },
  // Pedana e guida rossa
  { d: 'M9 51H55V55.5H9Z', fill: 'steel' },
  { d: 'M9 51H55V52.3H9Z', fill: 'steelLight' },
  { d: 'M4.6 55.5H59.4V59.5H4.6Z', fill: 'steelMid' },
  { d: 'M4.6 55.5H59.4V56.8H4.6Z', fill: 'steelLight' },
  { d: 'M24 51H40V55.5H42V59.5H22V55.5H24Z', fill: 'blood' },
  { d: 'M24 51H26V55.5H24.4V59.5H22V55.5H24ZM38 51H40V55.5H42V59.5H39.6V55.5H38Z', fill: 'gold' },
  { d: 'M26 55.5H38V56.6H26Z', fill: 'bloodDark' },
]);
