/** Copertine di strada: il banco del mercato all'alba e il paiolo del bivacco. */

import type { Art, Shape } from './art';
import { box, cover, each, gon, placed, star } from './goods_music_kit';
import { disc, fill, line, outline } from './props_base';

const AWNING = 'M9 22H49L56 32Q56 36.4 52 36.4Q48.6 36.4 48 32.6Q47.6 36.4 43.6 36.4Q39.6 36.4 39.4 32.6Q39 36.4 34.6 36.4Q30.6 36.4 30.4 32.6Q30 36.4 25.6 36.4Q21.6 36.4 21.4 32.6Q21 36.4 16.6 36.4Q12.6 36.4 12.4 32.6Q12 36.4 7.6 36.4Q3 36.4 3 32Z';
const COUNTER = 'M5 47H54L52 60H7Z';
const COCK = 'M12 22Q8 20 9 15Q5 15 4 9Q8 7 11 11Q14 14 17 11V7Q17 4 20 4Q23.4 4 23 8L22 14Q22 20 17 22Z';
const APPLE = disc(0, 0, 2.5);
const APPLES = [{ x: 13, y: 45.8 }, { x: 18, y: 45.8 }, { x: 23, y: 45.8 }, { x: 15.6, y: 41.6 }, { x: 20.6, y: 41.6 }];

/** Mercato all'alba: il gallo ha gia' cantato, il tempo e' esaurito da ieri */
export const ART_MARKET: Art = cover({ x: 45, y: 19, label: ['flameDark', 'flame', 'gold'] }, [
  outline(box([6, 36, 3.4, 20], [49.6, 36, 3.4, 20])),
  fill('M9 36H50V50H9Z', 'void'),
  fill('M9.4 37H49.6V48H9.4Z', 'woodDark'),
  fill(box([6, 36, 3.4, 14], [49.6, 36, 3.4, 14]), 'wood'),
  line('M6.8 40V47M50.4 40V47', 'woodLight', 0.9),
  // Appesi: quattro salsicce, una gia' prenotata
  line('M28 36V39Q28 44 31.6 44Q35.4 44 35.4 39V36', 'void', 5),
  line('M28 36V39Q28 44 31.6 44Q35.4 44 35.4 39V36', 'bloodLight', 2.8),
  line('M26.6 41L29.2 40M31.6 42.4V45.4M34.2 40L36.8 41', 'void', 1),
  // Mele a piramide
  fill(each(disc(0, 0, 3.3), APPLES), 'void'),
  fill(each(APPLE, APPLES), 'blood'),
  fill(each(disc(-0.8, -0.8, 1), APPLES), 'bloodLight'),
  line(each('M0.4 -2L1.4 -3.2', APPLES), 'leaf', 0.9),
  // Il formaggio, gia' assaggiato
  outline('M38 47Q37.6 40 43.6 40Q49.6 40 49 47Z', 2.4),
  fill('M38 47Q37.6 40 43.6 40Q49.6 40 49 47Z', 'gold'),
  fill('M43.6 40Q49.6 40 49 47H44Z', 'goldMid'),
  fill('M42 43.4L48.4 42V47H42Z', 'goldLight'),
  fill(disc(44, 45, 0.7) + disc(46.8, 44.2, 0.6), 'goldDark'),
  // Il banco, con la lavagna dei prezzi
  outline(COUNTER),
  fill(COUNTER, 'woodMid'),
  fill('M5 47H54L53.6 50H5.4Z', 'woodLight'),
  fill('M46 50H53.6L52 60H46Z', 'woodDark'),
  line('M14.6 50.4L15 60M25 50.4V60M35 50.4V60M44.6 50.4L44 60', 'woodDark', 0.9),
  line('M8 53L8.4 58M18 56V59M39 52V55M41 55V58', 'wood', 0.9),
  outline('M19 50H37V59H19Z', 1.6),
  fill('M19 50H37V59H19Z', 'leafDark'),
  line('M19 50H37V59H19Z', 'wood', 1.1),
  // Una clessidra cancellata: finita
  line('M25.6 52H30.4L25.6 57H30.4Z', 'boneLight', 0.9),
  line('M23.4 57.4L32.6 51.6', 'blood', 1.2),
  // Il tendone a righe
  outline(AWNING),
  fill(AWNING, 'boneLight'),
  fill('M9 22H15L12.4 32.6Q12 36.4 7.6 36.4Q3 36.4 3 32ZM22 22H28.6L30.4 32.6Q30 36.4 25.6 36.4Q21.6 36.4 21.4 32.6ZM35.4 22H42L48 32.6Q47.6 36.4 43.6 36.4Q39.6 36.4 39.4 32.6Z', 'blood'),
  fill('M42 22H49L56 32Q56 36.4 52 36.4Q48.6 36.4 48 32.6Z', 'bone'),
  fill('M12.4 31.2H21.4V32.6Q21 36.4 16.6 36.4Q12.6 36.4 12.4 32.6ZM30.4 31.2H39.4V32.6Q39 36.4 34.6 36.4Q30.6 36.4 30.4 32.6ZM48 31.2H55.7Q56.4 36.4 52 36.4Q48.6 36.4 48 32.6Z', 'boneDark', 0.7),
  fill('M3.2 31.2H12.6L12.4 32.6Q12 36.4 7.6 36.4Q3 36.4 3.2 31.2ZM21.4 31.2H30.4V32.6Q30 36.4 25.6 36.4Q21.6 36.4 21.4 32.6ZM39.2 31.2H47.4L48 32.6Q47.6 36.4 43.6 36.4Q39.6 36.4 39.4 32.6Z', 'bloodMid'),
  line('M9.8 22.8H48.4', 'white', 1.1),
  line('M8.6 25L5 32.6M24 25L23.4 32', 'bloodLight', 1),
  // Il rattoppo cucito
  fill('M33 26.4L37 26V30.6L33.4 31Z', 'skyMid'),
  line('M32.4 27.4H33.6M34.6 25.6V26.8M36.6 28.4H37.8M35 30.2V31.6', 'void', 0.7),
  // Il gallo di vedetta
  outline(COCK + 'M22 7L26 9L22 10.4Z', 3),
  fill('M9 15Q5 15 4 9Q8 7 11 11Q13 13 14 16L11 20Q8.6 18.6 9 15Z', 'leafDark'),
  line('M5.6 9.6Q9 9.4 11.4 14.6M7 13Q9.6 13 11 16.4', 'leaf', 1),
  fill('M11 14Q14 14 17 11V7Q17 4 20 4Q23.4 4 23 8L22 14Q22 20 17 22H12Q9.6 18 11 14Z', 'flameDark'),
  fill('M17 11V7Q17 4 20 4Q23.4 4 23 8L22 14Q20 17 17 14Z', 'flame'),
  fill('M12 15Q15 14.6 18 16.4Q16 20 12.6 19Z', 'woodDark'),
  line('M13 16Q15 16 16.6 17M17.8 7Q18 5 20 4.8', 'gold', 0.9),
  fill('M17.6 4.6L17.4 1.8L19.2 3L20.4 1.4L21.4 3L23 2.6L22.4 5.4ZM21.6 10.4Q24 11 22.4 14Q20.6 13 21.6 10.4Z', 'blood'),
  fill('M22.4 7L26 9L22.4 10Z', 'gold'),
  line('M20.8 7.4H20.9', 'void', 1.6),
]);

const POLES = 'M31 6L7 58M33 6L57 58M34 3L36 13';
const POT = 'M19 28H45Q49 44 38 47H26Q15 44 19 28Z';
const FIRE = 'M14 57Q9 48 14 41Q15 36 13.4 33Q20 36 21 42Q23 40 23 36Q28 38 29 43Q33 41 33 37Q38 40 38 44Q42 41 42 36Q48 34 49.4 31Q49 37 50.4 42Q54 49 49 57Z';
const STONES = [{ x: 9, y: 57 }, { x: 18.6, y: 58 }, { x: 28, y: 58.4 }, { x: 37, y: 58.4 }, { x: 46, y: 58 }, { x: 55, y: 57 }];

/** Disegnato grande e poi ristretto: sotto deve restare spazio per il fuoco */
const CAULDRON: readonly Shape[] = [
  line('M20 29Q21 18 32 18Q43 18 44 29', 'void', 4.4),
  line('M20 29Q21 18 32 18Q43 18 44 29', 'steel', 1.6),
  // Il paiolo
  outline(POT + 'M16 26H48V30.4H16Z', 3.6),
  fill(POT, 'steelDark'),
  fill('M19 30H24Q20 42 28 47H26Q15 44 19 30Z', 'steelMid'),
  fill('M41 30H45Q49 44 38 47H33Q44 43 41 30Z', 'night'),
  line('M21.6 33Q20.4 39 23.6 42.6', 'steelLight', 1.4),
  line('M27 46.4H38Q44 44 45.4 37', 'flame', 1.1),
  line('M30 34L32 36.4L30.6 38.6L33 41', 'void', 0.9),
  line('M26 34H26.1M38 34H38.1', 'steel', 1.5),
  // La zuppa
  fill('M18 26.4Q32 21 46 26.4L45 28H19Z', 'leafMid'),
  line('M21 26Q28 23.8 34 24.2', 'leafLight', 0.9),
  fill(disc(38.6, 25.4, 1.2) + disc(25.4, 26, 0.9), 'leaf'),
  fill('M16 26.8H48V30.4H16Z', 'steelMid'),
  line('M17 27.4H45', 'steelLight', 1),
  // Il mestolo
  line('M39 26L46 14', 'void', 4),
  line('M39 26L46 14', 'woodLight', 1.8),
];

/** Bivacco: la zuppa bolle piano, per non svegliare nessuno due valli piu' in la' */
export const ART_CAMPFIRE: Art = cover({ x: 18.6, y: 20, label: ['manaDark', 'manaMid', 'mana'] }, [
  line(POLES, 'void', 6),
  line('M33 6L57 58', 'woodMid', 2.8),
  line('M33.4 8L56 57', 'wood', 1),
  line('M34 3L36 13', 'wood', 2.4),
  line('M31 6L7 58', 'wood', 2.8),
  line('M30.2 6.6L7.4 56', 'woodLight', 1),
  line('M13 45L14.6 46M50 43L48.6 44', 'woodDark', 1),
  // Il fuoco, dietro il fondo del paiolo
  outline(FIRE, 3),
  fill(FIRE, 'flameDark'),
  fill('M16.6 57Q12.6 49 16.6 43Q17.4 40 17 38Q20 42 20 46Q23 46 24.6 42Q28 45 28.4 48Q33 46 34 42.6Q37 45 37 49Q42 47 43.6 41Q46 40 47 37.6Q47 42 48 45Q50 50 46.6 57Z', 'flame'),
  fill('M20 57Q16.6 51 18.6 47Q20.6 50 23 49.4Q24.6 48 25 46Q28 49 28.6 51Q32 50 34 47Q36 49 36 52Q41 51 44.6 45Q47 52 43 57Z', 'gold'),
  fill('M24 57Q21.6 54 22.6 51.6Q25 53.4 27.6 53.4Q31 53 33 50.6Q35 53 36.6 54Q40 53.4 41.6 51.6Q42.4 55 40 57Z', 'goldLight'),
  // Catena e manico
  line('M32 9V16', 'void', 3.4),
  line('M32 9V10.4M32 12.2V13.6', 'steelLight', 1.5),
  ...placed(CAULDRON, { x: 7, y: 2, scale: 0.78 }),
  // Lo spiedo con la salsiccia, a carico del fuoco
  line('M61 44L42 51', 'void', 3),
  line('M61 44L42 51', 'woodLight', 1.2),
  line('M50 48L44.6 50', 'void', 5),
  line('M50 48L44.6 50', 'bloodMid', 3),
  line('M49.4 47.4L45.4 48.8', 'bloodLight', 0.9),
  // Ceppi e giro di pietre
  line('M20 57L42 53.6M22 53.6L44 57', 'void', 5),
  line('M20 57L42 53.6', 'woodMid', 2.8),
  line('M22 53.6L44 57', 'wood', 2.8),
  line('M24 53.4L34 55', 'woodLight', 0.8),
  fill(each('M-5.8 3L-4.6 -3L0 -5L4.8 -3L5.8 3Z', STONES), 'void'),
  fill(each('M-4.6 2L-3.6 -2.2L0 -3.8L3.8 -2.2L4.6 2Z', STONES), 'steelMid'),
  fill(each('M-4.2 0.4L-3.6 -2.2L0 -3.8L1.4 -3.2L-1.6 -1.6Z', STONES), 'steelLight'),
  fill(each('M1.6 2L2.4 -0.6L3.8 -2.2L4.6 2Z', STONES), 'steelDark'),
  // Scintille
  fill(star(50, 32, 2, 0.7) + star(13, 38, 1.8, 0.6) + gon(52, 24, 0.9) + gon(47, 38, 0.8), 'gold'),
]);
