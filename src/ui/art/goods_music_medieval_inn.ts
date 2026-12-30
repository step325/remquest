/** Copertine da locanda: il liuto accanto alla botte e l'arpa del menestrello pigro. */

import type { Art, Shape } from './art';
import { cover, each, gon, placed, ticks } from './goods_music_kit';
import { disc, fill, line, outline } from './props_base';

const BOWL = 'M0 -21C3 -15 13 -9 13 3C13 12 7 17 0 17C-7 17 -13 12 -13 3C-13 -9 -3 -15 0 -21Z';
const NECK = 'M-2.2 -13L-1.8 -35H1.8L2.2 -13Z';
const HEAD = 'M-2.4 -34H2.4L7.6 -39.4L4.8 -42Z';

/** Disegnato dritto e poi inclinato: cosi' corde e tasti restano paralleli */
const LUTE: readonly Shape[] = [
  outline(BOWL + NECK + HEAD, 3.8),
  line('M0 -36L-2 -38.6M2 -37.4L0.6 -40.4M6 -36L8.6 -34.6M3.6 -34L6 -32.4', 'boneLight', 1.7),
  fill(HEAD, 'woodDark'),
  line('M-0.6 -34.8L4.6 -40.6', 'wood', 1.2),
  fill(BOWL, 'wood'),
  fill('M0 -21C-3 -15 -13 -9 -13 3C-13 8 -11 12 -8 14.4Q-10 -4 0 -21Z', 'woodLight'),
  fill('M0 -21C3 -15 13 -9 13 3C13 12 7 17 0 17Q12 8 7 -8Q4 -14 0 -21Z', 'woodMid'),
  // Le doghe del piano armonico e il filetto chiaro
  line('M-4.6 -11Q-8.4 0 -5.6 14.4M4.6 -11Q8 0 5.6 14', 'woodMid', 0.7),
  line('M-1.6 -16.6C-5 -11 -11.6 -6 -11.6 3C-11.6 8 -10 11 -7.4 13.2', 'goldLight', 0.9),
  fill(NECK, 'woodDark'),
  fill('M-1.8 -35H-0.4V-13H-2.2Z', 'woodMid'),
  line('M-1.8 -31.4H1.8M-1.8 -28H1.8M-1.9 -24.8H1.9M-2 -21.8H2M-2 -19H2', 'goldMid', 0.8),
  // La rosetta traforata
  fill(gon(0, -3, 5.4, 12), 'woodDark'),
  fill(gon(0, -3, 4, 12), 'void'),
  line(ticks(0, -3, 1, 3.8, 6), 'gold', 0.9),
  line(gon(0, -3, 4.7, 12), 'goldMid', 0.8),
  // Ponticello e corde, una saltata e arricciata
  fill('M-6 8.4H6L7 11H-7Z', 'woodDark'),
  line('M-5.6 9H5.4', 'woodLight', 0.7),
  line('M-1.6 9.4L-1 -34M0.2 9.4V-34M2 9.4L1.2 -34', 'boneLight', 0.6),
  line('M4 9.4Q6 5 8.4 6.4Q9.6 8 8 8.6', 'boneLight', 0.7),
];

const CASK = 'M37 39H59Q62.6 49 59 60H37Q33.4 49 37 39Z';
const MUG = 'M40 25H52V39H40Z';
const FOAM = 'M38.6 27Q36.6 23.6 40 22.6Q41 19.4 44.4 20.6Q47 18 49.4 20.8Q53 20.4 52.8 23.6Q54.6 26 52.4 27.6L50 27.4V30.4Q48.8 32 47.8 30.4V27.6H43.6L43 29H41.6Z';

/** Taverna: l'ultimo boccale e' del liutista, ma lui non se n'e' accorto */
export const ART_TAVERN: Art = cover({ x: 46, y: 18.6, label: ['goldDark', 'goldMid', 'gold'] }, [
  outline(CASK),
  fill(CASK, 'woodMid'),
  fill('M37 39H43Q40 49 43 60H37Q33.4 49 37 39Z', 'wood'),
  fill('M54 39H59Q62.6 49 59 60H54Q57.4 49 54 39Z', 'woodDark'),
  line('M43 40Q40.4 49 43 59.6M48.4 40V59.6M54 40Q56.6 49 54 59.6', 'woodDark', 0.9),
  line('M39 47Q38.6 50 39 53M45.6 42V45M51 54V58', 'woodLight', 0.8),
  fill('M36 42H60L60.8 45.4H35.2ZM35.2 53.4H60.8L60 57H36Z', 'steelMid'),
  line('M36.4 42.7H58M35.8 54.1H58', 'steelLight', 0.9),
  line('M39.4 44H39.5M48 44H48.1M56.8 44H56.9M39.4 55.4H39.5M48 55.4H48.1M56.8 55.4H56.9', 'night', 1.2),
  // Il rubinetto perde
  line('M49 49.4H56', 'void', 4),
  line('M49 49.4H55.6V51', 'gold', 1.8),
  line('M52 46.6V49', 'goldLight', 1.4),
  fill('M55.6 53Q54.2 55.8 55.6 56.2Q57 55.8 55.6 53Z', 'goldLight'),
  // Il boccale traboccante
  line('M52 28H56.4V35.6H52', 'void', 5),
  line('M52 28.4H56V35.2H52', 'steel', 1.8),
  outline(MUG + FOAM, 3),
  fill(MUG, 'wood'),
  fill('M40 25H43V39H40Z', 'woodLight'),
  fill('M49 25H52V39H49Z', 'woodMid'),
  line('M43.2 28V39M46.2 30V39M49 30V39', 'woodDark', 0.7),
  fill('M40 34H52V36.4H40Z', 'steel'),
  line('M40.4 34.4H50', 'ink', 0.7),
  fill(FOAM, 'boneLight'),
  fill('M52.4 27.6Q54.6 26 52.8 23.6Q50 26 46 25.4Q42 27 38.6 27L41.6 29H43L43.6 27.6H47.8V30.4Q48.8 32 50 30.4V27.4Z', 'bone'),
  fill(disc(43, 23.4, 0.8) + disc(48.6, 22.8, 1), 'white'),
  ...placed(LUTE, { x: 23, y: 42.4, turn: -20 }),
]);

const BOX = 'M46 10L54 13L24 60H9V56Z';
const PILLAR = 'M9 14H15Q10 36 16 56H9Q3 36 9 14Z';
const ARCH = 'M7 17Q5 9 12 9Q22 9 30 15Q38 20 44 8Q50 4 56 9L54 16Q48 12 45 18Q38 28 27 21Q18 15 14 18Z';
const CAP = 'M2.6 14.6Q3 4 14 3Q20 4 21 9.6L27 12.4Q14 18.6 2.6 14.6Z';
const STRINGS = 'M18 16.6V45M22 18V39.6M26 20.4V34M30 22.4V29.4';
const WEB = 'M14.6 18.4L13.4 31M14.6 18.4L19 30M14.6 18.4L24.6 26M14.6 18.4L27 21.4';

/** Il menestrello pigro: l'arpa e' accordata, le ragnatele pure */
export const ART_MINSTREL: Art = cover({ x: 44, y: 43, label: ['bloodDark', 'blood', 'bloodLight'] }, [
  line(STRINGS, 'void', 3),
  outline(PILLAR + ARCH),
  outline(BOX),
  line(STRINGS, 'goldLight', 1.1),
  line('M34 22V24.6', 'goldLight', 1.1),
  // La colonna, con un'edera intagliata
  fill(PILLAR, 'wood'),
  fill('M9 14H11.4Q6.4 36 11.6 56H9Q3 36 9 14Z', 'woodLight'),
  fill('M13.6 18L15 14Q10 36 16 56H14Q9.4 36 13.6 18Z', 'woodMid'),
  line('M9.6 24Q12 27 9 30Q6.6 33 9.4 36Q12 39 9.4 42Q8 45 11 48', 'goldMid', 1),
  fill(each('M0 0Q1 -2.4 3 -1.4Q2.4 0.6 0 0Z', [{ x: 10.6, y: 27 }, { x: 8, y: 33, turn: 180 }, { x: 10.8, y: 39 }, { x: 9, y: 45, turn: 180 }]), 'gold'),
  // La cassa
  fill(BOX, 'wood'),
  fill('M46 10L49 11.2L15 60H9V56Z', 'woodLight'),
  fill('M52 12.2L54 13L24 60H18Z', 'woodMid'),
  line('M44 18L20 53.6', 'woodDark', 0.8),
  fill(gon(38.4, 29.6, 1.7) + gon(31.4, 40, 1.9) + gon(24, 50.6, 2.1), 'void'),
  line('M37 28.6L38 27.8M30 38.8L31 38M22.4 49.4L23.6 48.4', 'goldLight', 0.8),
  line('M18 45.4H18.1M22 40H22.1M26 34.4H26.1M30 29.8H30.1M34 24.8H34.1', 'void', 1.6),
  // La mensola a collo di cigno
  fill(ARCH, 'wood'),
  fill('M12 9Q22 9 30 15Q38 20 44 8Q50 4 56 9L55.4 11Q49 7 45.6 12Q39 24 29 18Q20 12 9 12Z', 'woodLight'),
  line('M17 17Q21 17.4 27 20.4Q37 26 44.4 17', 'woodDark', 1.1),
  fill(gon(51, 10, 2.8, 10), 'goldMid'),
  fill(gon(50.6, 9.6, 1.7, 8), 'goldLight'),
  line('M22 15H22.1M26 17H26.1M30 19H30.1M34 19.4H34.1', 'gold', 1.8),
  // La ragnatela, col proprietario al lavoro
  line(`${WEB}M14.2 23Q15.6 22.4 16.4 23.4Q17.4 21.8 18.6 21.6Q18.4 20.4 19.4 19.8M13.8 27.6Q16.4 26 17.8 27.2Q19.4 24.2 22 24Q21.6 21.6 23.4 20.6`, 'ink', 0.6),
  line('M22 24V31', 'ink', 0.6),
  line('M20.4 32L18.8 31M20.4 33.4L19 35M23.6 32L25.2 31M23.6 33.4L25 35', 'mana', 0.8),
  fill(gon(22, 32.8, 2.6, 8), 'void'),
  fill(gon(22, 32.8, 1.8, 8), 'manaMid'),
  fill(gon(21.4, 32.2, 0.7, 6), 'manaLight'),
  // Il berretto appeso, con la piuma
  outline(CAP, 3.2),
  line('M8 9Q14 1 28 4', 'void', 6),
  fill(CAP, 'leafMid'),
  fill('M4 12Q5 5 14 4.4Q17 5 18.6 7.4Q10 6 4 12Z', 'leaf'),
  fill('M2.6 14.6Q14 15 21 9.6L27 12.4Q14 18.6 2.6 14.6Z', 'leafDark'),
  line('M4 13.6Q13 14 20.4 9.6', 'gold', 1.3),
  fill('M7 10.6Q12 1.4 29 2.8Q24 8.6 14 8.6Q10 9 7 10.6Z', 'blood'),
  fill('M9 8.6Q14 2.6 29 2.8Q20 4 9 8.6Z', 'bloodLight'),
  line('M7 10.6Q14 5.4 26 3.6', 'boneLight', 0.7),
  // Zoccolo
  outline('M5 56H27L29 60H4Z', 2.4),
  fill('M5 56H27L29 60H4Z', 'woodMid'),
  line('M5.6 56.7H26', 'woodLight', 1),
]);
