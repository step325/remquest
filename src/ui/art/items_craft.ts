/** Gli altri due temi: quelli che sanno di mestiere, ferro e inchiostro. */

import { type Art, art } from './art';

/** Fucina: il martello e' appena caduto sul ferro, le scintille lo dicono */
export const ART_FORGE: Art = art([
  { d: 'M33 2L38 10L61 2V7L41 15L46 25H56V34L48 37L44 42H54V61H11V42H21L20 38L8 35L1 27V24H20L21 14Z', fill: 'void' },
  // Ceppo
  { d: 'M13 45H52V59.5H13Z', fill: 'woodMid' },
  { d: 'M13 45H20V59.5H13Z', fill: 'wood' },
  { d: 'M44 45H52V59.5H44Z', fill: 'woodDark' },
  { d: 'M13 45H52V47H13Z', fill: 'woodLight' },
  { d: 'M25 48V55M31 50V59M38 48V54M41 52V58', stroke: 'woodDark', width: 1.4 },
  { d: 'M13 51.5H52V55H13Z', fill: 'steelMid' },
  { d: 'M13 51.5H52V52.6H13Z', fill: 'steelLight' },
  { d: 'M17 53.8H18M30 53.8H31M46 53.8H47', stroke: 'void', width: 1.6 },
  // Incudine: corno a sinistra
  { d: 'M3 26H54V33L46 35.5L41 40V42H46V46H19V42H24V40L21 36L9 33.5Z', fill: 'steelMid' },
  { d: 'M3 26H54V29H5.5Z', fill: 'steelLight' },
  { d: 'M5.5 29H54V31H7Z', fill: 'steel' },
  { d: 'M38 33H54L46 35.5L41 40V42H46V46H36Z', fill: 'steelDark' },
  { d: 'M24 36L27 40V42H22', stroke: 'steel', width: 1.6 },
  // Ferro rovente
  { d: 'M17 21H46V26.5H17Z', fill: 'void' },
  { d: 'M18 22.5H45V26H18Z', fill: 'flame' },
  { d: 'M18 22.5H40V24H18Z', fill: 'goldLight' },
  // Martello
  { d: 'M36 13L60 4', stroke: 'void', width: 7 },
  { d: 'M36 13L60 4', stroke: 'wood', width: 4 },
  { d: 'M37 11.6L59.6 3.1', stroke: 'woodLight', width: 1.3 },
  { d: 'M56 5.5L57 8M52 7L53 9.4', stroke: 'woodDark', width: 1.2 },
  { d: 'M33.5 1L44 18.5L42 21L33 25.5L30 25L20.5 8L22 6Z', fill: 'void' },
  { d: 'M33 3.5L41.8 18.8L31.8 23.4L23 8.5Z', fill: 'steelMid' },
  { d: 'M33 3.5L35.6 8L25.6 13L23 8.5Z', fill: 'steelLight' },
  { d: 'M25.6 13L30.5 10.6L36 21.4L31.8 23.4Z', fill: 'steel' },
  { d: 'M39.8 15.3L41.8 18.8L31.8 23.4L29.9 20.2Z', fill: 'steelLight' },
  { d: 'M38 16.2L39.8 15.3L41.8 18.8L37 21Z', fill: 'steel' },
  // Scintille
  { d: 'M12 21L6 17M14 16L9 9M19 12L18 5', stroke: 'void', width: 5 },
  { d: 'M12 21L6 17M14 16L9 9M19 12L18 5', stroke: 'flame', width: 2.4 },
  { d: 'M12 21L9.5 19.4M14 16L12 13M19 12L18.6 9', stroke: 'goldLight', width: 2 },
]);

/** Pergamena: penna nel calamaio, il testo e' gia' cominciato */
export const ART_PARCHMENT: Art = art([
  { d: 'M9 4H44L50 8V16L47 18V38L56 38L61 44V56L57 61H8L2 57V49L8 46V18L4 15V8Z', fill: 'void' },
  { d: 'M59 1L62 4L61 14L52 32L46 40L43 38L46 24L52 10Z', fill: 'void' },
  // Foglio
  { d: 'M10 14H45V52H10Z', fill: 'bone' },
  { d: 'M10 14H15V52H10Z', fill: 'boneLight' },
  { d: 'M40 14H45V52H40Z', fill: 'boneDark' },
  { d: 'M10 14H45V17.5H10Z', fill: 'boneDark' },
  // Rotolo in alto
  { d: 'M9.5 6H43.5L48 9V14L45 16H9L6 14V9Z', fill: 'bone' },
  { d: 'M9.5 6H43.5L46 7.7L44 9H8L6 10.5V9Z', fill: 'boneLight' },
  { d: 'M6 13H48V14L45 16H9L6 14Z', fill: 'boneDark' },
  { d: 'M43 8.5H46V13H43Z', fill: 'woodMid' },
  // Capolettera e righe
  { d: 'M15 21H23V30H15Z', fill: 'bloodMid' },
  { d: 'M19 22.5L21.5 25.5L19 28.5L16.5 25.5Z', fill: 'gold' },
  { d: 'M19 22.5L21.5 25.5H16.5Z', fill: 'goldLight' },
  { d: 'M26 22H38M26 25.5H36M26 29H39M15 33.5H37M15 37H34M15 40.5H30', stroke: 'woodDark', width: 1.6 },
  // Rotolo in basso
  { d: 'M8 48H46L49 50.5V57L46 59.5H9L4 56V51Z', fill: 'bone' },
  { d: 'M8 48H46L48 49.7L45 51.5H7L4 53V51Z', fill: 'boneLight' },
  { d: 'M4 55.5H49V57L46 59.5H9L4 56Z', fill: 'boneDark' },
  // Ceralacca
  { d: 'M19 43H25L28 46V51L25 54H19L16 51V46Z', fill: 'bloodDark' },
  { d: 'M19.5 44H24L26.5 46.5V50L24 52.5H19.5L17 50V46.5Z', fill: 'blood' },
  { d: 'M19.5 44H24L17 50V46.5Z', fill: 'bloodLight' },
  { d: 'M22 46L24 48.2L22 50.5L20 48.2Z', fill: 'bloodDark' },
  // Calamaio
  { d: 'M40 38H54V42L60 47V57L57 61H37L34 57V47L40 42Z', fill: 'void' },
  { d: 'M42 40H52V43L58 48V56.5L56 59H38L36 56.5V48L42 43Z', fill: 'skyDark' },
  { d: 'M42 43L36 48V56.5L38 59H41V49L45 43Z', fill: 'skyMid' },
  { d: 'M38.5 49V54', stroke: 'skyLight', width: 1.8 },
  { d: 'M42 40H52V42.5H42Z', fill: 'goldMid' },
  { d: 'M42 40H48V41.3H42Z', fill: 'goldLight' },
  { d: 'M45 50H54V55H45Z', fill: 'bone' },
  // Penna
  { d: 'M59.5 3.5L60 13L51.5 30L47.5 37L45.5 36L48 24L53.5 11Z', fill: 'steelLight' },
  { d: 'M59.5 3.5L60 13L51.5 30L48 35Z', fill: 'steel' },
  { d: 'M59.5 3.5L53.5 11L48 24L47 30Z', fill: 'white' },
  { d: 'M59 5L46.5 40', stroke: 'steelMid', width: 1.3 },
  { d: 'M60 14L55.5 17M56 22L52.5 24M50 19.5L52.5 22', stroke: 'steelMid', width: 1.3 },
]);
