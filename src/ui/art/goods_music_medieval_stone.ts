/** Copertine di pietra: il codice dello scriptorium e la torre nella nebbia. */

import type { Art } from './art';
import { box, cover, each, gon, star } from './goods_music_kit';
import { disc, fill, line, outline } from './props_base';

const COVERS = 'M3 32L31 35L33 35L61 32V56L34 60H30L3 56Z';
const LEFT = 'M6 29Q20 25 32 32V57Q20 51 6 54Z';
const RIGHT = 'M58 29Q44 25 32 32V57Q44 51 58 54Z';
const QUILL = 'M50 47Q46 30 57 11Q63 24 54 40L51.4 47Z';
const WAX = 'M4 24Q7.4 22.6 10.6 24V50H4Z';

/** Scriptorium: sul margine c'e' una lumaca armata, e il gatto ha calpestato il finale */
export const ART_SCRIPTORIUM: Art = cover({ x: 32, y: 18.6, label: ['skyDark', 'skyMid', 'sky'] }, [
  outline(COVERS + LEFT + RIGHT),
  fill(COVERS, 'bloodDark'),
  fill('M3 32L6 32.4V54.6L30 58.4V60L3 56Z', 'bloodMid'),
  line('M3.8 33V55.4', 'bloodLight', 0.9),
  fill('M6 52L32 56L58 52V55.4L32 59L6 55.4Z', 'boneDark'),
  line('M7 54.4L31 57.6L57 54.4', 'bone', 0.8),
  fill(LEFT, 'boneLight'),
  fill(RIGHT, 'bone'),
  fill('M32 32Q27 29 23 28.2Q28 34 28 54.6L32 57Z', 'bone'),
  fill('M32 32Q37 29 40 28.4Q36 36 36.4 55L32 57Z', 'boneDark'),
  line('M7 29.6Q20 26.4 31 32.4', 'white', 0.9),
  line('M32 32V57', 'woodMid', 1.1),
  // La miniatura: capolettera d'oro con un drago a forma di S
  fill('M14.6 30.4L24 30.6V42.4L14.6 41Z', 'skyDark'),
  line('M15.2 31.1L23.4 31.3V41.6L15.2 40.4Z', 'gold', 1),
  line('M21.8 33.4Q17.4 32 17.4 34.8Q17.8 36.6 20 36.8Q22 37.6 21 39.2Q19 40.4 17 39', 'goldLight', 1.5),
  line('M21.8 33.4H21.9', 'blood', 1.7),
  // Il tetragramma rosso e i neumi quadrati
  line('M25.4 32.4L30 34.2M25.4 34.6L30 36.4M25.4 36.8L30 38.6', 'blood', 0.6),
  line('M36 33.8Q45 30 55 31M36 36Q45 32.2 55 33.2M36 38.2Q45 34.4 55 35.4M36 40.4Q45 36.6 55 37.6', 'blood', 0.6),
  fill(box([26.6, 33.6, 1.9, 1.9], [38, 34, 2.1, 2.1], [41.4, 34.8, 2.1, 2.1], [44.6, 31.4, 2.1, 2.1], [47.8, 33.2, 2.1, 2.1]), 'void'),
  line('M40.1 34.6V38M46.7 32V35.4', 'void', 0.7),
  // La scrittura
  line('M14.8 44Q22 43.6 28.6 46.4M14.8 47Q22 46.6 28.6 49.4M14.8 50Q19 49.6 23 50.6', 'woodMid', 1),
  line('M36 44.6Q41 42 46 41.2M36 47.6Q41 45 45 44.4', 'woodMid', 1),
  line('M14.8 44L17.6 43.9M36 44.6L38 43.6', 'blood', 1.2),
  // Le impronte del gatto
  fill(disc(38.6, 51.6, 1) + disc(43, 49, 1), 'steelMid'),
  line('M37.2 50.4H37.3M38.4 49.6H38.5M39.8 50H39.9M41.6 47.8H41.7M42.8 47H42.9M44.2 47.4H44.3', 'steelMid', 0.8),
  // Il segnalibro
  fill('M30 56H33.4V62L31.7 60.4L30 62Z', 'gold'),
  // La candela, colata sul bordo
  outline('M2 49H13.4V54L11 57.4H4.4L2 54Z', 3),
  outline(WAX, 3),
  fill(WAX, 'bone'),
  fill('M8.8 23.4L10.6 24V50H8.8Z', 'boneDark'),
  fill('M3.4 28Q3 24.4 5 24.4H8.6V32Q7.8 33.6 7 32V29.4Q6 28.4 5.6 30V38Q4.6 39.4 3.4 38Z', 'white'),
  fill('M2 49H13.4V54L11 57.4H4.4L2 54Z', 'goldMid'),
  fill('M2 49H13.4V51H2Z', 'gold'),
  line('M3 49.6H11', 'goldLight', 0.9),
  line('M13 52.4H16.4V55.4H12.4', 'goldMid', 1.3),
  line('M7.4 23.6V20', 'void', 1.2),
  outline('M7.4 7Q11.6 13.6 10.2 17.6Q7.4 21.4 4.6 17.6Q3.2 13.6 7.4 7Z', 2.6),
  fill('M7.4 7Q11.6 13.6 10.2 17.6Q7.4 21.4 4.6 17.6Q3.2 13.6 7.4 7Z', 'flame'),
  fill('M7.4 11Q10 15 9 17.8Q7.4 19.6 5.8 17.8Q5 15 7.4 11Z', 'goldLight'),
  // Penna d'oca nel calamaio
  outline(QUILL, 3),
  fill(QUILL, 'ink'),
  fill('M57 11Q63 24 54 40L51.4 47Q54 30 57 11Z', 'steelLight'),
  line('M57 12Q52 28 51 49', 'steel', 0.9),
  line('M59.6 22L56.6 24.6M59 28L55.4 30.4M49.4 31L52.4 32.4', 'void', 0.9),
  outline('M46 48H56L59 53V60H43V53Z', 3),
  fill('M46 48H56L59 53V60H43V53Z', 'manaDark'),
  fill('M46 48H50L48 53V60H43V53Z', 'manaMid'),
  line('M45 53.4V58', 'manaLight', 1.1),
  fill('M45 46.4H57V49.4H45Z', 'gold'),
  line('M45.6 47H54', 'goldLight', 0.8),
]);

const SHAFT = 'M29 24H49L51 58H27Z';
const CROWN = 'M26 19H52V26L49 29H29L26 26Z';
const ROOF = 'M39 3L53 20H25Z';
const TURRET = 'M16 36H26V58H16Z';
const TROOF = 'M21 24L28 37H14Z';
const CRAG = 'M8 60L14 50L20 53L27 47L38 50L50 47L55 53L60 60Z';
const FOG_BACK = 'M4 50Q3 45 9 45Q12 40 18 43Q23 40 27 44Q31 46 28 49Q18 52 4 50Z';
const FOG = 'M3 60Q0 55 6 53.6Q9 48.6 16 51.6Q21 47.6 27 51.6Q33 48 39 52Q45 47 51 51Q58 49 59 54Q64 57 61 60Z';

/** Torre nella nebbia: chi e' lassu' ha chiesto altri libri, non un cavaliere */
export const ART_CASTLE: Art = cover({ x: 20, y: 21, label: ['steelMid', 'steelLight', 'ink'] }, [
  outline(CRAG),
  fill(CRAG, 'steelDark'),
  outline(TURRET + TROOF),
  fill(TURRET, 'steelMid'),
  fill('M16 36H19V58H16Z', 'steel'),
  line('M20 41H23M22 44.6H25M19.6 48H22.4', 'steelDark', 0.9),
  fill(TROOF, 'manaMid'),
  fill('M21 24L21.6 37H14Z', 'mana'),
  line('M17.6 32H22M16.6 34.8H25', 'manaDark', 0.8),
  fill('M20 40H23V44H20Z', 'void'),
  outline(SHAFT + CROWN + ROOF),
  // Il fusto, concio per concio
  fill(SHAFT, 'steelMid'),
  fill('M29 24H35L33.6 58H27Z', 'steel'),
  fill('M45 24H49L51 58H45.6Z', 'steelDark'),
  line('M30 33H34M36 36H41M43 33.6H47M29.6 40H33M37 43.6H42M44 41H48.6M29 47H34M38 50H43', 'night', 0.9),
  line('M30 32.2H33.4M36 35.2H40M29.6 39.2H32.4M29 46.2H33', 'steelLight', 0.8),
  // La corona col ballatoio
  fill(CROWN, 'steel'),
  fill('M45 19H52V26L49 29H45Z', 'steelMid'),
  line('M27 25.6H51', 'night', 1),
  line('M30 26V28.4M34 26V28.4M44 26V28.4M48 26V28.4', 'night', 1.1),
  line('M27 20.4V24.6', 'steelLight', 0.9),
  // Il tetto di tegole
  fill(ROOF, 'manaMid'),
  fill('M39 3L36 20H25Z', 'mana'),
  fill('M39 3L53 20H45Z', 'manaDark'),
  line('M34.6 10L36 11.4L38 10.4L40 11.6L43 10.4M31 14.4L33.4 16L36 14.6L39 16L42 14.6L46 16', 'void', 0.8),
  line('M38 5.6L27.4 18.6', 'manaLight', 1),
  line('M24.6 19.8H53.4', 'gold', 1.4),
  line('M39 4V1.6', 'goldLight', 1.2),
  // La finestra: una lettrice, una pila di libri
  outline('M33 37V25Q33 17.6 39 17.6Q45 17.6 45 25V37Z', 2.4),
  fill('M33 37V25Q33 17.6 39 17.6Q45 17.6 45 25V37Z', 'gold'),
  fill('M34.4 36V25Q34.6 19.4 39 19.2Q36.4 24 37 36Z', 'goldLight'),
  fill('M36 36Q34.6 27 36.4 24Q39 20.6 42 24Q43.4 27 43 36Z', 'flameDark'),
  fill('M37 25.6Q39 23.6 41 25.6V28.4Q39 30.4 37 28.4Z', 'flameLight'),
  fill('M37.2 23.8L37 21.6L38.2 22.6L39.2 21L40.2 22.6L41.4 21.6L41.2 23.8Z', 'white'),
  line('M37.6 27H38.2M39.8 27H40.4', 'void', 0.8),
  fill('M34 31L39 32.4L44 31V35.6L39 37L34 35.6Z', 'void'),
  fill('M34.8 32L38.7 33V36L34.8 35Z', 'blood'),
  fill('M39.3 33L43.2 32V35L39.3 36Z', 'bloodMid'),
  outline('M31.6 37H46.4V39.4H31.6Z', 2),
  fill('M31.6 37H46.4V39.4H31.6Z', 'steelLight'),
  // L'edera, unica scala disponibile
  line('M47.6 57Q46 50 48 45Q46.6 40 48 34', 'leafDark', 1.6),
  fill(each('M0 0Q0 -3 3 -2.6Q3 0.4 0 0Z', [{ x: 47, y: 52 }, { x: 48, y: 47, turn: -80 }, { x: 47, y: 42 }, { x: 47.6, y: 37, turn: -70 }]), 'leaf'),
  // La nebbia, a banchi
  outline(FOG_BACK, 2.4),
  fill(FOG_BACK, 'steelLight'),
  line('M8 49Q14 47 21 49', 'steel', 1),
  outline(FOG, 3),
  fill(FOG, 'steelLight'),
  fill('M3 60Q0 55 6 53.6Q9 48.6 16 51.6Q21 47.6 27 51.6Q33 48 39 52Q45 47 51 51Q46 52 43 55Q36 52 31 55Q22 52 17 56Q9 54 3 60Z', 'ink'),
  line('M10 58Q14 56.6 19 58M33 58Q38 56.4 43 58M49 55.6Q53 54 57 56', 'steel', 1),
  fill(star(56, 10, 2.6, 0.8) + star(57, 34, 2, 0.6), 'goldLight'),
  fill(gon(49, 8, 0.8), 'ink'),
]);
