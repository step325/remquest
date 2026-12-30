/** Il baule dei pirati: cerchiato di ferro, incrostato, con un inquilino. */

import { art, type Shape } from './art';
import type { ChestArt } from './goods_chests';
import { disc, fill, line, outline } from './props_base';
import { coins, dots } from './props_chest';

const BODY = 'M7 35H57L55 59H9Z';
const SAND = 'M2 60Q6 54.6 13 56Q22 53.4 32 56Q43 53.6 51 56Q59 55 62 60Z';

const STARFISH = 'M53 49L55 53L59.6 52.6L56.8 56L59 60L54.6 58.4L51 61L51 56.6L47 54.4L51.6 53.4Z';

const body: readonly Shape[] = [
  fill(BODY, 'woodMid'),
  fill('M7 35H57L56.4 42.4H7.6Z', 'wood'),
  fill('M8.4 51H55.6L55 59H9Z', 'woodDark'),
  line('M8 43H56M8.6 51H55.4', 'void', 1.3),
  line('M19 39H26M39 38.6H45M20 47H24M41 47.4H46M22 55H27M36 55.4H42M29 46V48', 'woodDark', 1),
  line('M8.6 36.6H55', 'woodLight', 1.1),
  // Fasce di ferro, arrugginite dove le bagna il mare
  fill('M10 35H17.4L18 59H11.4ZM46.6 35H54L52.6 59H46Z', 'steelMid'),
  fill('M10 35H12.6L13.6 59H11.4ZM46.6 35H49L48.4 59H46Z', 'steelLight'),
  fill('M15.4 35H17.4L18 59H16.4ZM52 35H54L52.6 59H50.8Z', 'steelDark'),
  fill('M12 49L15 47L17.6 50V59H11.4ZM46.2 53L50 50L52.8 54L52.6 59H46Z', 'flameDark', 0.6),
  dots([[14.4, 38.6], [14.8, 46.4], [15.2, 55], [50.2, 38.6], [49.8, 46.4], [49.4, 55]], 'void', 2.8),
  dots([[14.1, 38.2], [14.5, 46], [14.9, 54.6], [49.9, 38.2], [49.5, 46], [49.1, 54.6]], 'steelLight', 1.4),
];

/** Quello che il baule si e' portato su dal fondo */
const beach: readonly Shape[] = [
  outline(SAND, 2.4),
  fill(SAND, 'woodLight'),
  fill('M2 60Q6 54.6 13 56Q22 53.4 32 56Q22 55.4 14 58Q7 57 4.6 60Z', 'boneLight'),
  dots([[20, 58.4], [27, 59], [37, 58.4], [43, 59.2], [33, 57.4]], 'wood', 1.1),
  // Alghe
  line('M8 59Q3.4 53 7 48Q10 44 7 39M12 59Q14 54 11 50', 'void', 4.4),
  line('M8 59Q3.4 53 7 48Q10 44 7 39M12 59Q14 54 11 50', 'leafMid', 2.4),
  line('M6 54Q5.6 51 7.4 48.6Q9.6 45 7.6 41', 'leafLight', 0.9),
  // Cirripedi
  dots([[21, 56.6], [24.4, 55.4], [23.4, 58.4]], 'void', 4),
  dots([[21, 56.6], [24.4, 55.4], [23.4, 58.4]], 'steelLight', 2.8),
  dots([[21, 56.6], [24.4, 55.4], [23.4, 58.4]], 'steelDark', 1.1),
  outline(STARFISH, 2.8),
  fill(STARFISH, 'flame'),
  fill('M53 49L55 53L53.4 56L51 56.6L47 54.4L51.6 53.4Z', 'flameLight'),
  dots([[53, 52.4], [56, 54.4], [54.6, 57], [52, 58], [50.4, 55]], 'flameDark', 1),
];

const LID = 'M5 35V24Q5 9 20 9H44Q59 9 59 24V35Z';
const SKULL = 'M23.4 31Q22.6 21 32 21Q41.4 21 40.6 31L38.6 36H36.6V40.4H27.4V36H25.4Z';

const closed = art([
  outline(BODY + LID),
  ...body,
  fill(LID, 'woodMid'),
  fill('M7 24Q7 11 20 11H44Q57 11 57 24Z', 'wood'),
  fill('M11 16.4Q14 11 20 11H44Q50 11 53 16.4Z', 'woodLight'),
  line('M9.6 17.4H54.4M6.6 25H57.4', 'void', 1.3),
  line('M21 14H27M38 14.4H43M20 21H23M42 21H45M20 29H22M42 29.4H45', 'woodDark', 1),
  fill('M59 24V35H54.4V25Q54.4 14 47 9.2Q59 11 59 24Z', 'woodDark', 0.5),
  fill('M9.6 35V24Q9.6 13 15.6 9.6Q18 9 24 9Q17.4 14 17.4 24V35ZM54.4 35V24Q54.4 13 48.4 9.6Q46 9 40 9Q46.6 14 46.6 24V35Z', 'steelMid'),
  fill('M9.6 35V24Q9.6 13 15.6 9.6Q17 9 19 9Q12.4 14 12.4 24V35ZM49.2 35V24Q49.2 14 43 9H40Q46.6 14 46.6 24V35Z', 'steelLight'),
  dots([[14.6, 29], [14.8, 20.6], [18, 12.6], [51.8, 29], [51.6, 20.6], [47.6, 12.6]], 'void', 2.6),
  dots([[14.3, 28.6], [14.5, 20.2], [17.7, 12.2], [51.5, 28.6], [51.3, 20.2], [47.3, 12.2]], 'white', 1.1),
  fill('M7 35H57V37.4H7Z', 'void', 0.6),
  fill('M4.6 31.6H59.4V35.6H4.6Z', 'steelMid'),
  line('M5.4 32.4H58.4', 'steelLight', 1.2),
  // Corda girata due volte, con il nodo
  line('M22 9.6Q20 22 21 34Q21.4 46 22.4 57.4', 'void', 4.6),
  line('M22 9.6Q20 22 21 34Q21.4 46 22.4 57.4', 'boneDark', 2.8),
  line('M21 13L22.6 14.4M20.2 18L21.8 19.4M20 23L21.6 24.4M20 28L21.6 29.4M20.4 40L22 41.4M20.8 45L22.4 46.4M21.2 50L22.8 51.4', 'boneLight', 1.1),
  // Ossa e teschio che fa da serratura, con una benda
  outline('M20.6 24.4L43.4 42M43.4 24.4L20.6 42', 7),
  line('M20.6 24.4L43.4 42M43.4 24.4L20.6 42', 'bone', 3.2),
  dots([[19.8, 25.6], [21.8, 23.4], [44.2, 25.6], [42.2, 23.4], [19.8, 40.8], [21.8, 43], [44.2, 40.8], [42.2, 43]], 'boneLight', 3.6),
  outline(SKULL, 3.4),
  fill(SKULL, 'bone'),
  fill('M23.4 31Q22.6 21 32 21Q27 24 27 31L28.6 40.4H27.4V36H25.4Z', 'boneLight'),
  fill('M37 22.4Q41.4 25 40.6 31L38.6 36H36.6V40.4H34.6Q38.6 31 37 22.4Z', 'boneDark'),
  fill(`${disc(28.4, 30, 2.4)}M32 32L33.4 35H30.6Z`, 'void'),
  fill(disc(28.6, 30.2, 1), 'blood'),
  line('M23.4 26L41 28.4', 'void', 1.6),
  fill('M33.4 27.4L39 28.2L38.6 31.6Q36 34 33.6 31.6Z', 'void'),
  line('M29.6 37V40M32 37.4V40.4M34.4 37V40', 'void', 1),
  fill('M31.2 37.4H33V39.6H31.2Z', 'gold'),
  // Un tentacolo prova il coperchio
  line('M59.6 45Q63 38 58 33.6Q54 30.6 53.6 26Q54 22.6 56.6 24', 'void', 6),
  line('M59.6 45Q63 38 58 33.6Q54 30.6 53.6 26Q54 22.6 56.6 24', 'manaMid', 3.4),
  line('M59.8 42Q61.4 37.6 57.4 33.8Q54 31 53.2 27', 'manaLight', 1),
  dots([[60.8, 38.6], [59, 35.4], [56, 32.4]], 'manaLight', 1.5),
  ...beach,
]);

const OPEN_LID = 'M7 33L5 17Q5 4 18 4H46Q59 4 59 17L57 33Z';
const FEATHER = 'M42 15Q47 4 59 2.6Q60.4 7 57 11L54.4 10.6L54 13.4L51 13L50 16L46 18Z';
const HAT = 'M13 23Q14 13 23 9Q31 6 39 10Q47 14 48 24Q40 18 31 19Q21 19 13 23Z';

const open = art([
  outline(BODY + OPEN_LID),
  fill(OPEN_LID, 'steelMid'),
  line('M6.6 18Q6.4 5.4 18 5.4H45', 'steelLight', 1.4),
  fill('M46 4Q59 4 59 17L57 33H53.4L55 17Q55 8 46 4Z', 'steelDark'),
  fill('M10.6 33L8.6 17Q8.6 7.6 18 7.6H46Q55.4 7.6 55.4 17L53.4 33Z', 'woodDark'),
  fill('M12 33L10.4 17.4Q10.4 9.6 18.6 9.6H45.4Q53.6 9.6 53.6 17.4L52 33Z', 'woodMid'),
  line('M10.8 15H53M10.8 22H53M11.6 28.6H52', 'woodDark', 1.2),
  // Il mucchio
  fill('M10 37Q12 29 20 28Q32 22 44 28Q53 29 54 37Z', 'goldDark'),
  ...coins([[30, 25], [14, 32], [22, 29], [37, 28], [44, 30], [51, 33], [30, 31]]),
  // Tricorno col teschio e la piuma di qualcuno che c'era affezionato
  outline(FEATHER, 2.6),
  fill(FEATHER, 'blood'),
  fill('M42 15Q47 4 59 2.6L44.6 15.6Z', 'bloodLight'),
  fill('M59 2.6Q60 6 58 9.4L55 8.6L56.6 5Z', 'gold'),
  line('M44 15.6L57.4 4.6M50 10.4L50.4 7M50 10.4L53 11', 'bloodDark', 1),
  outline(HAT, 3.2),
  fill(HAT, 'night'),
  fill('M13 23Q14 13 23 9Q26 8 28 8Q20 13 19 20.6Z', 'steelMid'),
  line('M13.6 22.4Q21 17.6 31 17.6Q40 17 47.4 23', 'gold', 1.6),
  fill('M27.4 12.6Q27.4 9.8 30.6 9.8Q33.8 9.8 33.8 12.6L33 14.4H32.4V16H28.8V14.4H28.2Z', 'boneLight'),
  dots([[29.4, 12.6], [31.8, 12.6]], 'void', 1.3),
  // Perle, rubino, calice
  line('M12 36Q18 28.6 25 33Q30 36.6 36 31', 'void', 4),
  dots([[12.6, 35.4], [15, 33], [18, 31.4], [21.4, 31.4], [24.6, 32.8], [27.6, 34], [30.8, 34], [33.6, 32.6], [36, 31]], 'boneLight', 2.7),
  dots([[12.3, 35], [14.7, 32.6], [17.7, 31], [21.1, 31], [24.3, 32.4], [27.3, 33.6], [30.5, 33.6], [33.3, 32.2], [35.7, 30.6]], 'white', 1.1),
  outline('M40 24H50Q50 31 46 32V35H44V32Q40 31 40 24Z', 2.4),
  fill('M40 24H50Q50 31 46 32V35H44V32Q40 31 40 24Z', 'gold'),
  fill('M40 24H43Q43 30 45 32V35H44V32Q40 31 40 24Z', 'goldLight'),
  fill('M44 26L46 25L48 26L46 29Z', 'blood'),
  ...coins([[20, 36], [29, 37], [38, 36], [48, 37]]),
  ...body,
  fill('M7 35H57L56.8 37.4H7.2Z', 'steelMid'),
  line('M8 35.8H56', 'steelLight', 1.2),
  // Il lucchetto pende aperto, e un granchio fa la guardia
  outline('M27 41H37V49H27Z', 2.8),
  line('M29 41V38.4Q29 35.4 32 35.4Q35 35.4 35 37.6', 'void', 4),
  line('M29 41V38.4Q29 35.4 32 35.4Q35 35.4 35 37.6', 'steelLight', 1.8),
  fill('M27 41H37V49H27Z', 'goldMid'),
  fill('M27 41H30V49H27Z', 'goldLight'),
  fill(`${disc(32.4, 44.4, 1.2)}M31.8 45H33L33.4 47.4H31.4Z`, 'void'),
  ...beach,
  outline('M31 57Q31 52.4 36.6 52.4Q42.2 52.4 42.2 57Q39 60 36.6 60Q34 60 31 57Z', 2.4),
  line('M31 55L28 52L29.6 49.6M42 55L45 52L43.6 49.6', 'void', 4),
  line('M31 55L28 52L29.6 49.6M42 55L45 52L43.6 49.6', 'blood', 2.2),
  fill('M31 57Q31 52.4 36.6 52.4Q42.2 52.4 42.2 57Q39 60 36.6 60Q34 60 31 57Z', 'blood'),
  fill('M31 57Q31 52.4 36.6 52.4L34 57Z', 'bloodLight'),
  dots([[34.8, 53.4], [38.6, 53.4]], 'void', 2.4),
  dots([[34.6, 53], [38.4, 53]], 'white', 1),
]);

export const PIRATE: ChestArt = { closed, open };
