/**
 * I temi in vendita, raccontati da un oggetto del loro mondo.
 *
 * Un tema e' una tavolozza, e una tavolozza non si mette su uno scaffale: si
 * espone la cosa da cui viene. I colori veri li mostra la vetrina accanto.
 */

import { type Art, art } from './art';

/** Console tascabile: la cartuccia sporge, cosi' la sagoma non e' un mattone */
export const ART_GAMEBOY: Art = art([
  { d: 'M16 1H46L49 4V8H52L55 11V52L47 61H12L9 58V11L12 8H13V4Z', fill: 'void' },
  // Cartuccia: zigrinature per le dita, etichetta con un drago, uno strappo
  { d: 'M16 3H46L47 4.5V12H15V4.5Z', fill: 'steelMid' },
  { d: 'M16 3H46L46.6 4.2H15.4L15 12V4.5Z', fill: 'steelLight' },
  { d: 'M43 4.2H47V12H43Z', fill: 'steelDark' },
  { d: 'M17 6V9M19 6V9M43.8 6V9M45.6 6V9', stroke: 'night', width: 0.8 },
  { d: 'M21.5 5H40.5V12H21.5Z', fill: 'bloodMid' },
  { d: 'M22.2 5.6H39.8V12H22.2Z', fill: 'flame' },
  { d: 'M22.2 5.6H39.8L37 7H22.2Z', fill: 'flameLight' },
  { d: 'M24 12V9.4L26 7L27 8.4H29L30 7L32 9.4L35 8.4L38 9.6L36.4 10.4L38 12Z', fill: 'bloodDark' },
  { d: 'M27 9.4L29.2 10.2L27.4 10.8Z', fill: 'goldLight' },
  { d: 'M37.6 5.6H39.8V8Z', fill: 'boneLight' },
  // Guscio: fianco in ombra, fronte, filo di luce, usura
  { d: 'M13 10H51L53 12V51.5L46 59H13L11 57V12Z', fill: 'boneDark' },
  { d: 'M13 10H49.5L51 11.5V50.5L44 57.5H13L11 55.5V12Z', fill: 'bone' },
  { d: 'M11 55.5V12L13 10H49.5L48 11.8H14L12.8 13V56Z', fill: 'boneLight' },
  { d: 'M51 36V50.5L44 57.5H28Z', fill: 'boneDark', opacity: 0.35 },
  { d: 'M52 14V50.6L45.6 57.4', stroke: 'woodLight', width: 0.7, opacity: 0.7 },
  { d: 'M13 12.8H50', stroke: 'boneDark', width: 0.7 },
  { d: 'M16 10.2V12.6M47 10.2V12.6', stroke: 'boneDark', width: 0.9 },
  { d: 'M13.6 50L15 52.5L14.2 54M47 52.5L48.6 50.8', stroke: 'boneDark', width: 0.8 },
  // Cornice dello schermo, con l'angolo smussato e le due righe colorate
  { d: 'M15 14.5H48V32.5L43.5 37H15Z', fill: 'night' },
  { d: 'M15 14.5H47.4V32L43 36.2H15.8Z', fill: 'steelDark' },
  { d: 'M15 14.5H47.4V15.6H16.2V37H15Z', fill: 'steelMid' },
  { d: 'M17.5 16.8H24M41 16.8H45.8', stroke: 'mana', width: 0.7 },
  { d: 'M17.5 18.1H22M43 18.1H45.8', stroke: 'sky', width: 0.7 },
  { d: 'M16.8 24H19V26.2H16.8Z', fill: 'bloodMid' },
  { d: 'M17 24.2H18.6V25.6H17Z', fill: 'bloodLight' },
  // Vetro e scena: melma sulla collina, eroe, cuori, luna
  { d: 'M20.4 18.4H44V34H20.4Z', fill: 'leafDark' },
  { d: 'M21.4 19.4H44V34H21.4Z', fill: 'leaf' },
  { d: 'M21.4 19.4H37L21.4 31Z', fill: 'leafLight' },
  { d: 'M21.4 31.5H25V30.5H30V31.2H37V30H41V31H44V34H21.4Z', fill: 'leafMid' },
  { d: 'M21.4 33H44V34H21.4Z', fill: 'leafDark' },
  { d: 'M23 20.6H24.2V21.2H25V20.6H26.2V22L24.6 23.6L23 22ZM27.4 20.6H28.6V21.2H29.4V20.6H30.6V22L29 23.6L27.4 22Z', fill: 'leafDark' },
  { d: 'M39.6 20.6H42V21.4H40.8V23.4H42.6V24.2H40L39 23.2V21.2Z', fill: 'leafLight' },
  { d: 'M33 30.5V27.6H34.2V26.2H35.6V25.2H39.4V26.2H40.8V27.6H42V30.5Z', fill: 'leafDark' },
  { d: 'M35.2 27.6H36.6V29.2H35.2ZM38.4 27.6H39.8V29.2H38.4Z', fill: 'leafLight' },
  { d: 'M25 30.5V28H24V26.8H25V24.8H28.4V26.4H30V25H31V28H28.6V30.5H27.4V29H26.2V30.5Z', fill: 'leafDark' },
  { d: 'M26.4 26H28V27H26.4Z', fill: 'leafLight' },
  { d: 'M36 19.4H39L25 34H22Z', fill: 'white', opacity: 0.22 },
  // Croce direzionale nella sua conca
  { d: 'M18 38.4H25V41.2H28V48H25V51H18V48H15V41.2H18Z', fill: 'boneDark' },
  { d: 'M19 39.2H24V42.2H27V47.2H24V50.2H19V47.2H16V42.2H19Z', fill: 'void' },
  { d: 'M19.8 40H23.2V43H26.2V46.2H23.2V49.2H19.8V46.2H16.8V43H19.8Z', fill: 'steelDark' },
  { d: 'M19.8 40H23.2V41H19.8ZM16.8 43H19.8V44H16.8ZM23.2 43H26.2V44H23.2Z', fill: 'steel' },
  { d: 'M21.5 41.8V42.6M21.5 47V47.8M18 44.8H18.6M24.4 44.8H25', stroke: 'steelMid', width: 0.9 },
  { d: 'M20.6 43.8H22.4V45.4H20.6Z', fill: 'night' },
  // Pulsanti in diagonale, nel loro solco
  { d: 'M30 46L42 38L47.6 39.6L48.4 44.6L36 52L30.6 51Z', fill: 'boneDark', opacity: 0.55 },
  { d: 'M41.2 38.6H45L47.2 40.8V44.2L45 46.4H41.2L39 44.2V40.8Z', fill: 'bloodDark' },
  { d: 'M41.4 38.8H44.6L46.4 40.6V43.2L44.6 45H41.4L39.6 43.2V40.6Z', fill: 'blood' },
  { d: 'M41.4 44.2H44L45.6 42.6V43L44.6 45H41.4L39.6 43.2V42.4Z', fill: 'bloodMid' },
  { d: 'M41.4 39.6H43.6L42 41.6H40.6V40.4Z', fill: 'bloodLight' },
  { d: 'M32.8 43.6H36.6L38.8 45.8V49.2L36.6 51.4H32.8L30.6 49.2V45.8Z', fill: 'bloodDark' },
  { d: 'M33 43.8H36.2L38 45.6V48.2L36.2 50H33L31.2 48.2V45.6Z', fill: 'blood' },
  { d: 'M33 49.2H35.6L37.2 47.6V48L36.2 50H33L31.2 48.2V47.4Z', fill: 'bloodMid' },
  { d: 'M33 44.6H35.2L33.6 46.6H32.2V45.4Z', fill: 'bloodLight' },
  // Start, select, altoparlante
  { d: 'M18.6 55.4L22.6 53.4M25 55.4L29 53.4', stroke: 'boneDark', width: 2.6 },
  { d: 'M18.6 54.8L22.6 52.8M25 54.8L29 52.8', stroke: 'steelMid', width: 1.6 },
  { d: 'M34.5 56L39 51.5M37.5 56L42 51.5M40.5 56L45 51.5M43.5 56L48 51.5', stroke: 'boneDark', width: 1.4 },
  { d: 'M34.5 55.4L38.4 51.5M37.5 55.4L41.4 51.5M40.5 55.4L44.4 51.5M43.5 55.4L47.4 51.5', stroke: 'woodDark', width: 0.6 },
]);

/** Cripta: la porta socchiusa e le candele che qualcuno ha acceso */
export const ART_CRYPT: Art = art([
  { d: 'M30 1H34L38 6L57 19.5V28H54V38H58L61 44V48H62V61H2V48H3V42L6 38H10V28H7V19.5L26 6Z', fill: 'void' },
  // Gradini consumati, con la muffa
  { d: 'M4 54H60V59.5H4Z', fill: 'steelMid' },
  { d: 'M4 54H60V55.4H27L25 56.4L22 55.4H4Z', fill: 'steelLight' },
  { d: 'M42 55.4H60V59.5H38Z', fill: 'steelDark' },
  { d: 'M9 49H55V54H9Z', fill: 'steel' },
  { d: 'M9 49H55V50.4H36L34 51.4L30 50.4H9Z', fill: 'steelLight' },
  { d: 'M40 50.4H55V54H37Z', fill: 'steelMid' },
  { d: 'M17 55.6V59.4M33 56V59.4M47 55.6V59.4M24 51V53.8M41 51V53.8', stroke: 'night', width: 0.8 },
  { d: 'M14 49.4H20L19 51.2H17.6L17 52.6L16 51H14ZM28 54.4H33L32 56L30.6 55.8L30 57.4L29 55.6Z', fill: 'leafMid' },
  { d: 'M14.6 49.4H18V50.2H14.6ZM28.6 54.4H31V55.2H28.6Z', fill: 'leaf' },
  // Muro a conci
  { d: 'M12 26H52V49H12Z', fill: 'steelMid' },
  { d: 'M43 26H52V49H43Z', fill: 'steelDark' },
  { d: 'M12 26H19V49H12Z', fill: 'steel' },
  { d: 'M12 26H13.2V49H12ZM13 32.8H19V33.6H13ZM13 40.8H19V41.6H13Z', fill: 'steelLight' },
  { d: 'M46 26H50.4V49H46Z', fill: 'steelMid' },
  { d: 'M12 32.4H19M12 40.4H19M15.6 26.4V32M17 33.8V40M15 41.6V49M46 34H51M46 42H51M48.6 34.4V41.6', stroke: 'night', width: 0.8 },
  { d: 'M14 36L15.4 37.4L14.8 39M47.4 27.6L48.4 30L47.4 31.6', stroke: 'steelDark', width: 0.8 },
  // Edera morta sullo stipite
  { d: 'M50.6 26C49 31 52 34 50 39C49 42 51 45 50 48.6', stroke: 'leafDark', width: 1.2 },
  { d: 'M50 30L47.6 29L48.6 31.4ZM50.6 35L53 34L51.8 36.6ZM50 40L47.4 40L49 42ZM50.2 45L52.6 44.4L51.2 47Z', fill: 'leafMid' },
  // Timpano con la cornice e una crepa
  { d: 'M32 3.6L55 20V26H9V20Z', fill: 'steelMid' },
  { d: 'M32 3.6L9 20V22L32 6.8L55 22V20Z', fill: 'steelLight' },
  { d: 'M32 3.6L55 20V22L32 6.8Z', fill: 'steel' },
  { d: 'M32 8.8L50 21H14Z', fill: 'steelDark' },
  { d: 'M32 8.8L14 21H16.4L32 10.6L47.6 21H50Z', fill: 'night' },
  { d: 'M9 22.4H55V26H9Z', fill: 'steel' },
  { d: 'M9 22.4H55V23.4H9Z', fill: 'steelLight' },
  { d: 'M37 23.4H55V26H35Z', fill: 'steelMid' },
  { d: 'M13 25H15M18 25H20M44 25H46M49 25H51', stroke: 'steelDark', width: 1 },
  { d: 'M46 15.6L44 18.4L46.6 20L45 23.6L46.4 25.8', stroke: 'void', width: 0.9 },
  // Ragnatela sotto lo spiovente, col suo padrone
  { d: 'M10 26.4L18 33.5M10 26.4L13 37M10 26.4L22 28M12 30L14.6 30.4L16 28M12.4 33.4L16 32.4L18.6 27.6', stroke: 'ink', width: 0.5, opacity: 0.75 },
  { d: 'M20 27.8V31.6', stroke: 'ink', width: 0.5 },
  { d: 'M18.4 31.4L17.4 33.4M18.4 33L17.6 35M21.6 31.4L22.6 33.4M21.6 33L22.4 35M19.2 31.4H20.8L21.4 33L20 34.4L18.6 33Z', stroke: 'void', width: 0.7, fill: 'void' },
  // Teschio sul portale
  { d: 'M28 9.5H36L39 12.5V17L36.8 19V22.4H27.2V19L25 17V12.5Z', fill: 'void' },
  { d: 'M28.5 10.8H35.5L37.6 13V16.6L35.2 18.6V21.4H28.8V18.6L26.4 16.6V13Z', fill: 'bone' },
  { d: 'M28.5 10.8H34L28.6 16.4H26.4V13Z', fill: 'boneLight' },
  { d: 'M36.2 11.6L37.6 13V16.6L35.2 18.6V21.4H33.6V18Z', fill: 'boneDark' },
  { d: 'M27.8 13.8H31V16L30 17H27.8ZM33 13.8H36.2V17H34L33 16ZM31.4 17.2H32.6V18.6H31.4ZM29.9 19.6H30.6V21.4H29.9ZM31.7 19.6H32.4V21.4H31.7ZM33.5 19.6H34.2V21.4H33.5Z', fill: 'void' },
  { d: 'M29 14.8H30V15.8H29ZM34 14.8H35V15.8H34Z', fill: 'mana' },
  // Porta: buio, luce viola a gradini, una mano di nebbia
  { d: 'M20.6 49V34L26 27.6H38L43.4 34V49Z', fill: 'void' },
  { d: 'M20.6 49V34L26 27.6H38L36.8 29.4H27L22.8 34.6V49Z', fill: 'steelLight' },
  { d: 'M21 38.6H22.8M21 43.6H22.8M22.6 32L24 33.2M27 28V29.6M32 27.8V29.4', stroke: 'steelDark', width: 0.8 },
  { d: 'M23.4 49V35L27.4 30H36.8L40.5 35V49Z', fill: 'manaDark' },
  { d: 'M25 49V40L28.6 34.6H34.6V49Z', fill: 'manaMid' },
  { d: 'M26.8 49V43.6L30.6 38.6H34.6V49Z', fill: 'mana' },
  { d: 'M29 49V46L32 43H34.6V49Z', fill: 'manaLight' },
  { d: 'M25.4 35.6L27.2 36.6L25.6 37.4ZM28.4 36.6L30.4 35.4V37.4Z', fill: 'goldLight' },
  // Il battente di quercia, con le bandelle e il batacchio
  { d: 'M34.4 29.4H38L42.2 34.4V49.2L34.4 47.6Z', fill: 'void' },
  { d: 'M35.8 31H37.4L41 35.3V47.8L35.8 46.6Z', fill: 'woodMid' },
  { d: 'M35.8 31H37V47L35.8 46.6Z', fill: 'woodLight' },
  { d: 'M39.6 33.8L41 35.3V47.8L39.6 47.4Z', fill: 'woodDark' },
  { d: 'M38.4 32.6V47M37.8 40L38 42.6', stroke: 'woodDark', width: 0.6 },
  { d: 'M35.8 35.8L41 38M35.8 43L41 44.4', stroke: 'steelDark', width: 1.8 },
  { d: 'M35.8 35.4L41 37.6M35.8 42.6L41 44', stroke: 'steelLight', width: 0.7 },
  { d: 'M36.6 39.2H38.2V41.2H36.6Z', stroke: 'gold', width: 0.8 },
  // Candele con la cera colata
  { d: 'M4.6 41H14.4V54.6H4.6Z', fill: 'void' },
  { d: 'M6 43L7.6 42H11.6L13 43V54H6Z', fill: 'bone' },
  { d: 'M6 43L7.6 42H9V50.4L8 52L7 50.4L6 51Z', fill: 'boneLight' },
  { d: 'M11.6 42L13 43V54H11.2V47L10.4 46V43.4Z', fill: 'boneDark' },
  { d: 'M50.6 45H60.4V54.6H50.6Z', fill: 'void' },
  { d: 'M52 47L53.6 46H57.6L59 47V54H52Z', fill: 'bone' },
  { d: 'M52 47L53.6 46H55V51.4L54 52.8L53 51.4L52 52Z', fill: 'boneLight' },
  { d: 'M57.6 46L59 47V54H57.2V50.4L56.4 49.4V47.4Z', fill: 'boneDark' },
  { d: 'M9.5 29.4L14.2 36.4L12.2 41.6H6.8L4.8 36.4ZM55.5 33.4L60.2 40.4L58.2 45.6H52.8L50.8 40.4Z', fill: 'void' },
  { d: 'M9.5 32L12.8 37L11.2 41H7.8L6.2 37ZM55.5 36L58.8 41L57.2 45H53.8L52.2 41Z', fill: 'flameDark' },
  { d: 'M9.3 33.4L12 37.2L10.8 41H7.8L6.8 37ZM55.3 37.4L58 41.2L56.8 45H53.8L52.8 41Z', fill: 'flame' },
  { d: 'M9.4 36L11 38.6L10.2 41H8.6L7.8 38.6ZM55.4 40L57 42.6L56.2 45H54.6L53.8 42.6Z', fill: 'goldLight' },
  { d: 'M9.5 40V42.4M55.5 44V46.4', stroke: 'woodDark', width: 0.8 },
]);
