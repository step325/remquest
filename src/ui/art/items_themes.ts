/**
 * I temi in vendita, raccontati da un oggetto del loro mondo.
 *
 * Un tema e' una tavolozza, e una tavolozza non si mette su uno scaffale: si
 * espone la cosa da cui viene. I colori veri li mostra la vetrina accanto.
 */

import { type Art, art } from './art';

/** Console tascabile: la cartuccia sporge, cosi' la sagoma non e' un mattone */
export const ART_GAMEBOY: Art = art([
  { d: 'M16 2H46L48 4V8H52L55 11V52L47 61H12L9 58V11L12 8H14V4Z', fill: 'void' },
  // Cartuccia
  { d: 'M17 4H45V12H17Z', fill: 'steelMid' },
  { d: 'M17 4H45V6H17Z', fill: 'steel' },
  { d: 'M42 6H45V12H42Z', fill: 'steelDark' },
  { d: 'M22 8H39V12H22Z', fill: 'flame' },
  { d: 'M22 8H39V9.4H22Z', fill: 'flameLight' },
  // Guscio: fianco in ombra, fronte, filo di luce
  { d: 'M13 10H51L53 12V51.5L46 59H13L11 57V12Z', fill: 'boneDark' },
  { d: 'M13 10H49L50 11V50L43.5 57H13L11 55V12Z', fill: 'bone' },
  { d: 'M11 55V12L13 10H49L47.5 12H14L13 13V55.5Z', fill: 'boneLight' },
  { d: 'M50 38V50L43.5 57H30Z', fill: 'boneDark', opacity: 0.4 },
  // Cornice dello schermo, con l'angolo smussato
  { d: 'M15 14H46V32L42 36H15Z', fill: 'steelDark' },
  { d: 'M15 14H46V15.5H16.5V36H15Z', fill: 'steelMid' },
  { d: 'M17 23H19V25H17Z', fill: 'blood' },
  // Vetro e scena: una melma sulla collina
  { d: 'M21 17H43V33H21Z', fill: 'leafDark' },
  { d: 'M22 18H43V33H22Z', fill: 'leaf' },
  { d: 'M22 18H36L22 29Z', fill: 'leafLight' },
  { d: 'M22 30H28V29H36V30H43V33H22Z', fill: 'leafMid' },
  { d: 'M28 29V25H29.5V23H31V21.5H36V23H37.5V25H39V29Z', fill: 'leafDark' },
  { d: 'M31 24.5H32.8V26.5H31ZM34.8 24.5H36.6V26.5H34.8Z', fill: 'leafLight' },
  // Croce direzionale
  { d: 'M19 39H24V42H27V47H24V50H19V47H16V42H19Z', fill: 'void' },
  { d: 'M20 40H23V43H26V46H23V49H20V46H17V43H20Z', fill: 'steelDark' },
  { d: 'M20 40H23V41.2H20ZM17 43H20V44.2H17ZM23 43H26V44.2H23Z', fill: 'steel' },
  // Pulsanti in diagonale
  { d: 'M41 38.5H45L47 40.5V44L45 46H41L39 44V40.5Z', fill: 'bloodDark' },
  { d: 'M41 38.5H44.5L46 40V43L44.5 44.5H41L39.5 43V40Z', fill: 'blood' },
  { d: 'M41 39.5H43.5V41H41Z', fill: 'bloodLight' },
  { d: 'M32.5 43H36.5L38.5 45V48.5L36.5 50.5H32.5L30.5 48.5V45Z', fill: 'bloodDark' },
  { d: 'M32.5 43H36L37.5 44.5V47.5L36 49H32.5L31 47.5V44.5Z', fill: 'blood' },
  { d: 'M32.5 44H35V45.5H32.5Z', fill: 'bloodLight' },
  // Start, select, altoparlante
  { d: 'M19 54L22 52.5M25 54L28 52.5', stroke: 'steelMid', width: 1.8 },
  { d: 'M37 55L41 51M40.5 55L44.5 51M44 55L47 52', stroke: 'boneDark', width: 1.3 },
]);

/** Cripta: la porta socchiusa e le candele che qualcuno ha acceso */
export const ART_CRYPT: Art = art([
  { d: 'M32 1L37 6L57 20V28H54V38H58V48H62V61H2V48H6V38H10V28H7V20L27 6Z', fill: 'void' },
  // Gradini
  { d: 'M4 54H60V59.5H4Z', fill: 'steelMid' },
  { d: 'M4 54H60V55.6H4Z', fill: 'steel' },
  { d: 'M42 55.6H60V59.5H42Z', fill: 'steelDark' },
  { d: 'M9 49H55V54H9Z', fill: 'steel' },
  { d: 'M9 49H55V50.5H9Z', fill: 'steelLight' },
  { d: 'M40 50.5H55V54H40Z', fill: 'steelMid' },
  // Muro
  { d: 'M12 26H52V49H12Z', fill: 'steelMid' },
  { d: 'M44 26H52V49H44Z', fill: 'steelDark' },
  { d: 'M12 26H18V49H12Z', fill: 'steel' },
  { d: 'M12 26H13.6V49H12Z', fill: 'steelLight' },
  { d: 'M46 26H50V49H46Z', fill: 'steelMid' },
  { d: 'M12 33H18M12 41H18M46 34H50M46 42H50', stroke: 'steelDark', width: 1.2 },
  // Timpano
  { d: 'M32 4L55 20.5V26H9V20.5Z', fill: 'steelMid' },
  { d: 'M32 4L9 20.5V22.5L32 7.5L55 22.5V20.5Z', fill: 'steelLight' },
  { d: 'M32 4L55 20.5V22.5L32 7.5Z', fill: 'steel' },
  { d: 'M9 23H55V26H9Z', fill: 'steel' },
  { d: 'M36 23H55V26H36Z', fill: 'steelMid' },
  { d: 'M44 17L42 20L45 21.5L43.5 23', stroke: 'steelDark', width: 1.2 },
  // Teschio sul portale
  { d: 'M28 9.5H36L39 12.5V17L36.5 19V22H27.5V19L25 17V12.5Z', fill: 'void' },
  { d: 'M28.5 11H35.5L37.5 13V16.5L35 18.5V21H29V18.5L26.5 16.5V13Z', fill: 'bone' },
  { d: 'M28.5 11H34L28.5 16.5H26.5V13Z', fill: 'boneLight' },
  { d: 'M28 13.8H31V17H28ZM33 13.8H36V17H33ZM31.3 19H32.7V21H31.3Z', fill: 'void' },
  // Porta: buio, luce viola dal basso, occhi
  { d: 'M21 49V34L26 28H38L43 34V49Z', fill: 'void' },
  { d: 'M23.5 49V35L27 30.5H37L40.5 35V49Z', fill: 'manaDark' },
  { d: 'M25.5 49V40L29 35H35L38.5 40V49Z', fill: 'manaMid' },
  { d: 'M28 49V44L32 39.5L36 44V49Z', fill: 'mana' },
  { d: 'M21 49V34L26 28H38L36.6 30H27L23 34.8V49Z', fill: 'steelLight' },
  // Il battente, socchiuso verso l'interno
  { d: 'M34.5 29.5H38L42 34.6V49L34.5 47.5Z', fill: 'void' },
  { d: 'M36 31H37.4L40.8 35.3V47.8L36 46.6Z', fill: 'woodMid' },
  { d: 'M36 31H37.2V47L36 46.6Z', fill: 'woodLight' },
  { d: 'M36 36.5L40.8 38.5M36 42.5L40.8 43.7', stroke: 'steel', width: 1.4 },
  // Candele
  { d: 'M5 41H14V54H5Z', fill: 'void' },
  { d: 'M6.5 42.5H12.5V54H6.5Z', fill: 'bone' },
  { d: 'M6.5 42.5H9V50L8 51.5L6.5 50Z', fill: 'boneLight' },
  { d: 'M51 45H60V54H51Z', fill: 'void' },
  { d: 'M52.5 46.5H58.5V54H52.5Z', fill: 'bone' },
  { d: 'M52.5 46.5H55V50.5L54 52L52.5 50.5Z', fill: 'boneLight' },
  { d: 'M9.5 30L14 36.5L12 41.5H7L5 36.5Z', fill: 'void' },
  { d: 'M9.5 32.5L12.6 37L11.2 41H7.8L6.4 37Z', fill: 'flame' },
  { d: 'M9.5 36L11 38.5L10.3 41H8.7L8 38.5Z', fill: 'goldLight' },
  { d: 'M55.5 34L60 40.5L58 45.5H53L51 40.5Z', fill: 'void' },
  { d: 'M55.5 36.5L58.6 41L57.2 45H53.8L52.4 41Z', fill: 'flame' },
  { d: 'M55.5 40L57 42.5L56.3 45H54.7L54 42.5Z', fill: 'goldLight' },
]);
