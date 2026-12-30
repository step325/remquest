/** Suoni di una volta: le campane nella cella e il flauto di canne. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const BIG = 'M32 14Q41 15 42.6 26L44.6 40Q46 46 51 49V53H13V49Q18 46 19.4 40L21.4 26Q23 15 32 14Z';
const ARCH = 'M3 60V24Q4 4 32 3Q60 4 61 24V60H52V26Q50 13 32 12Q14 13 12 26V60Z';

/** Campane: la grande e' crepata, la piccola fa finta di niente */
export const ART_BELLS: Art = art([
  outline(ARCH, 3.4),
  // La cella del campanile, a conci, con il cielo della sera dentro
  fill('M11 60V26Q13 11 32 11Q51 11 53 26V60Z', 'night'),
  fill('M11 60V44Q20 40 28 43Q40 47 53 41V60Z', 'manaDark', 0.7),
  fill('M11 60V52Q24 48 34 51Q46 54 53 50V60Z', 'flameDark', 0.6),
  line('M17 24V24.1M46 21V21.1M49 32V32.1M15 35V35.1', 'white', 1.4),
  fill(ARCH, 'steelMid'),
  fill('M3 60V24Q4 4 32 3V12Q14 13 12 26V60Z', 'steel'),
  fill('M55 60V25Q53 9 38 3.4Q60 6 61 24V60Z', 'steelDark'),
  line('M4.4 58V24Q6 6 31 4.4', 'steelLight', 1.4),
  line('M3.6 50H11.6M3.6 40H11.6M3.6 30H11.6M5.4 18L13 22M12 9L18.4 15M24 4L26 12M40 4L38 12M52 9L45.6 15M58.6 18L51 22M52.4 30H60.4M52.4 40H60.4M52.4 50H60.4', 'void', 1.2),
  line('M6 45L8.4 46.6L7.6 48.6M56 34L58.4 36M55 55L57 53.4', 'steelDark', 1.1),
  // Edera sul pilastro
  line('M3.6 60Q9 54 6 47Q4.6 42 9 37', 'leafDark', 1.8),
  fill('M9 37L12.4 34L12.6 39ZM5.8 46L1.6 43L2.4 48ZM7.6 52L12 50L10.6 55ZM5 57L1 54V59Z', 'leafMid'),
  fill('M9 37L12.4 34L11 37.4ZM5.8 46L1.6 43L4 46.4ZM7.6 52L12 50L10 52.6Z', 'leafLight'),
  // Trave e ferri
  outline('M9 13.4H55V19H9Z', 2.6),
  fill('M9 13.4H55V19H9Z', 'woodMid'),
  fill('M9 13.4H55V15H9Z', 'woodLight'),
  line('M14 17H22M41 17.4H50M36 16.6H38', 'woodDark', 1),
  fill('M27 12.4H37V20H27Z', 'steelDark'),
  line('M28 13.4H36', 'steelLight', 1.2),
  // Battaglio, prima della campana che lo copre
  line('M32 40V54', 'void', 5),
  line('M32 40V54', 'steelMid', 2.4),
  outline(disc(32, 55.4, 3.6), 2.6),
  fill(disc(32, 55.4, 3.6), 'steel'),
  fill(disc(31, 54.2, 1.3), 'white'),
  // La campana grande
  outline(BIG),
  fill(BIG, 'goldMid'),
  fill('M32 14Q25 16 23.6 26L22 40Q21 46 17 49V53H13V49Q18 46 19.4 40L21.4 26Q23 15 32 14Z', 'gold'),
  fill('M27 17Q24 22 23.4 30L22 41Q21 46 18.6 48.4H29Q27 40 28 28Q28.4 20 31 15.4Q28.6 15.6 27 17Z', 'goldLight'),
  fill('M37 16Q41.6 18 42.6 26L44.6 40Q46 46 51 49V53H39Q41 46 40 36Q39.4 22 37 16Z', 'goldDark'),
  fill('M13 49H51V53H13Z', 'goldDark'),
  fill('M13 49H40V51H13Z', 'gold'),
  line('M14 49.8H27', 'goldLight', 1.2),
  // Fregio, iscrizione consumata e crepa
  line('M21.6 27Q32 30 42.4 27M20.4 35.4Q32 39 43.6 35.4', 'goldDark', 1.3),
  line('M24 32.6V32.7M27.4 31.4V34.4M30.6 32V35M33.8 32V35M37 31.6V34.2M40.2 32V32.1', 'goldDark', 1.4),
  line('M36 53L34.6 48.6L38 45.6L36 42L38.6 39.4', 'void', 1.4),
  fill('M30 21L32 18.6L34 21L32 23.4Z', 'blood'),
  // La corda, consumata da chi si aggrappa
  line('M46 18Q50 30 47.6 40Q46.6 48 48.6 59', 'void', 4.4),
  line('M46 18Q50 30 47.6 40Q46.6 48 48.6 59', 'boneDark', 2.4),
  line('M47 22L48.6 23M48 28L49.4 29.2M47.6 34L49 35M47 40L48.2 41.4M46.6 46L48 47M47 52L48.4 53.4', 'boneLight', 1),
  fill('M46 55H51.4L52 60.4H46Z', 'blood'),
  fill('M46 55H51.4V56.6H46Z', 'bloodLight'),
  // Onde: suona davvero
  line('M16.4 34Q13.6 38 14.6 43M49.8 26Q52 24 52 21', 'skyLight', 1.3),
]);

/** Il flauto: canne legate, e un merlo che pretende i diritti d'autore */
export const ART_FLUTE: Art = art([
  outline('M6 12H12V31H6ZM13 12H19V39H13ZM20 12H26V46H20ZM27 12H33V53H27ZM34 12H40V60H34ZM41 12H47V53H41ZM48 12H54V44H48Z', 4.4),
  // Dietro: foglie di quercia
  { d: 'M50 45Q60 44 62 53Q55 51 54 58Q47 56 50 45ZM18 46Q8 46 4 57Q11 53 14 60Q21 56 18 46Z', fill: 'void', stroke: 'void', width: 3 },
  fill('M50 45Q60 44 62 53Q55 51 54 58Q47 56 50 45Z', 'leafMid'),
  fill('M18 46Q8 46 4 57Q11 53 14 60Q21 56 18 46Z', 'leaf'),
  fill('M18 46Q8 46 4 57L12 51Z', 'leafLight'),
  line('M51 46L58.6 51.4M17.4 47L7.4 55.6M16 49L14.4 57M52 49L53.6 55', 'leafDark', 1.1),
  // Le canne: luce a sinistra, ombra a destra
  fill('M6 12H12V31H6ZM13 12H19V39H13ZM20 12H26V46H20ZM27 12H33V53H27ZM34 12H40V60H34ZM41 12H47V53H41ZM48 12H54V44H48Z', 'wood'),
  fill('M6 12H8.4V31H6ZM13 12H15.4V39H13ZM20 12H22.4V46H20ZM27 12H29.4V53H27ZM34 12H36.4V60H34ZM41 12H43.4V53H41ZM48 12H50.4V44H48Z', 'woodLight'),
  fill('M10.4 12H12V31H10.4ZM17.4 12H19V39H17.4ZM24.4 12H26V46H24.4ZM31.4 12H33V53H31.4ZM38.4 12H40V60H38.4ZM45.4 12H47V53H45.4ZM52.4 12H54V44H52.4Z', 'woodMid'),
  line('M7 14V28M14 14V22M21 14V24M28 14V20M35 14V32M42 14V23M49 14V21', 'boneLight', 0.9),
  // Bocche e tappi
  fill('M7 12.6H11V15.4H7ZM14 12.6H18V15.4H14ZM21 12.6H25V15.4H21ZM28 12.6H32V15.4H28ZM35 12.6H39V15.4H35ZM42 12.6H46V15.4H42ZM49 12.6H53V15.4H49Z', 'void'),
  fill('M6 28.6H12V31H6ZM13 36.6H19V39H13ZM20 43.6H26V46H20ZM27 50.6H33V53H27ZM34 57.6H40V60H34ZM41 50.6H47V53H41ZM48 41.6H54V44H48Z', 'woodDark'),
  // Nodi del bambu' e venature
  line('M6.4 25H11.6M13.4 33H18.6M20.4 40H25.6M27.4 46H32.6M34.4 50H39.6M41.4 45H46.6M48.4 37.4H53.6', 'woodDark', 1.3),
  line('M9.6 26.4V28M16.4 34.4V36M30.4 47.6V49.6M37.4 52V56M44.4 47V49M23.4 35V38M51.4 38.6V40.4', 'woodDark', 0.9),
  // Legature di cuoio incrociate
  fill('M4.4 19H55.6V24.4H4.4Z', 'void'),
  fill('M5 19.8H55V23.6H5Z', 'bloodMid'),
  fill('M5 19.8H55V21H5Z', 'bloodLight'),
  line('M12.5 19.4L12.5 24M19.5 19.4V24M26.5 19.4V24M33.5 19.4V24M40.5 19.4V24M47.5 19.4V24', 'bloodDark', 1.4),
  // Il laccio che pende, con due perline e una piuma
  line('M54 23Q60 27 57 33', 'void', 3.4),
  line('M54 23Q60 27 57 33', 'bloodMid', 1.6),
  fill(disc(57, 32.4, 2.6), 'void'),
  fill(disc(57, 32.4, 1.7), 'sky'),
  outline('M57 34.6Q61.6 39 58.4 45.6Q54 41 57 34.6Z', 2.2),
  fill('M57 34.6Q61.6 39 58.4 45.6Q54 41 57 34.6Z', 'skyLight'),
  line('M57.2 36L58 44', 'skyMid', 0.9),
  // Il merlo, in piedi sulle canne corte
  outline('M37 12L36 6.4L39.6 2.6L44.6 3L47 6L55 6.6L51 9L46 12Z', 3),
  fill('M37 12L36 6.4L39.6 2.6L44.6 3L47 6L55 6.6L51 9L46 12Z', 'steelDark'),
  fill('M37 12L36 6.4L39.6 2.6L42 2.8L39.4 6L41 12Z', 'steelMid'),
  fill('M43 7L49 6.8L53 7.4L48 9.6L43.6 10.4Z', 'steel'),
  outline('M36.4 5L32 6.4L36 8Z', 1.8),
  fill('M36.4 5L32 6.4L36 8Z', 'flame'),
  fill(disc(39, 5.6, 1.2), 'goldLight'),
  fill(disc(38.8, 5.6, 0.6), 'void'),
  // Note che scappano
  outline('M12 9.4V3L18 1.6V7.6', 3),
  line('M12.4 8.6V3.2L18 2V7.4', 'goldLight', 1.4),
  fill(`${disc(11, 9, 1.8)}${disc(16.6, 7.8, 1.8)}`, 'gold'),
  outline('M25.6 8.6V3.4L28.4 5', 2.6),
  line('M25.6 8V3.4L28.4 5', 'leafLight', 1.3),
  fill(disc(24.4, 8.4, 1.6), 'leaf'),
]);
