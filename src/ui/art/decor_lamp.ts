/** Lumi: cristallo, lanterna, lava. A 48 px: poche masse, ben accese. */

import { type Art, art } from './art';
import { box, fill, gon, line, outline, star } from './decor_kit';

const MAIN = 'M32 3L38.6 10L40 38L32 44L24 38L25.4 10Z';
const LEFT = 'M15 14L21.6 18L28 40L22 44L14.6 38L11.4 21Z';
const RIGHT = 'M50.4 18L53 25L48.6 39L41 44L36.4 40L43.6 21Z';
const CLAW = 'M10 33L15 37L21 43L32 46L43 43L49 37L54 33L54.4 39L49 46L41 50L39 53L25 53L23 50L15 46L9.6 39Z';

/** Cristallo: si accende da solo quando capisci qualcosa. Spesso e' spento */
const CRYSTAL: Art = art([
  outline(MAIN, LEFT, RIGHT, CLAW, 'M14 60L17 54L25 51.4H39L47 54L50 60Z', 'M8 9L10.6 12L8 16L5.4 12Z', 'M55 8L57 10.6L55 14L53 10.6Z'),
  // Punte di lato
  fill('manaMid', LEFT),
  fill('mana', 'M15 14L21.6 18L24 40L18 40L14.6 38L11.4 21Z'),
  fill('manaLight', 'M15 14L18.6 19.6L18 40L14.6 38L11.4 21Z'),
  line('white', 0.9, 'M13.4 21L16 36'),
  line('manaDark', 0.8, 'M21.6 18L18.6 19.6L15 14M18.6 19.6L18.4 38M23 27L25.6 32L24 36'),
  fill('skyDark', RIGHT),
  fill('skyMid', 'M50.4 18L53 25L48.6 39L42 40L47.4 25.6Z'),
  fill('sky', 'M50.4 18L43.6 21L36.4 40L41 42L47.4 25.6Z'),
  line('skyLight', 0.9, 'M44.4 23L39.6 37M50.4 18L47.4 25.6L53 25'),
  line('skyDark', 0.8, 'M46 28L43.6 31L44 34'),
  // Punta grande, a facce
  line('void', 2.4, MAIN),
  fill('sky', MAIN),
  fill('skyMid', 'M32 3L38.6 10L40 38L32 44L35 14Z'),
  fill('skyDark', 'M38.6 10L40 38L36.6 40.6L36.4 13Z'),
  fill('skyLight', 'M32 3L25.4 10L24 38L28 41L29 14Z'),
  fill('white', 'M32 3L25.4 10L29 14L35 14Z', 0.75),
  line('white', 1.1, 'M26.8 13L26 33M29 14L35 14L38.6 10'),
  // Il lume chiuso dentro e una crepa
  fill('goldLight', star(31.8, 25, 6.4, 2.2, 4)),
  fill('white', star(31.8, 25, 3.8, 1.5, 4)),
  line('skyDark', 0.8, 'M36.6 30L34.6 33L36 35.4L34 39M30 17.6L31.4 19.4'),
  line('white', 0.8, 'M30.4 33L31.8 35L30.6 37'),
  // Schegge che galleggiano
  fill('mana', 'M8 9L10.6 12L8 16L5.4 12Z'),
  fill('manaLight', 'M8 9L8 16L5.4 12Z'),
  fill('sky', 'M55 8L57 10.6L55 14L53 10.6Z'),
  fill('white', 'M55 8L55 11L53 10.6Z'),
  // Artiglio d'oro che stringe
  line('void', 2, CLAW),
  fill('goldMid', CLAW),
  fill('gold', 'M10 33L15 37L21 43L32 46L37 45L32 49L24 48L15 43L10 38Z'),
  fill('goldDark', 'M54 33L54.4 39L49 46L41 50L39 53H31L38 49L47 44L52 38Z'),
  line('goldLight', 1, 'M11 36L15 40.4L22 45.4L31 47.6'),
  line('goldDark', 0.8, 'M18 42L16.4 45M25 46L24 49M39.4 46L41 48.6M46 42L48 44.4'),
  fill('void', gon(32, 48.4, 2.6)),
  fill('blood', gon(32, 48.4, 1.8)),
  fill('bloodLight', gon(31.4, 47.8, 0.8)),
  // Base di pietra con le rune
  fill('steelMid', 'M14 60L17 54L25 52.4H39L47 54L50 60Z'),
  fill('steel', 'M14 60L17 54L25 52.4H33L26 55L23 60Z'),
  fill('steelLight', 'M17 54L25 52.4H39L40 53.4H25L18 55Z'),
  line('skyLight', 1, 'M21 56L20 58.4M20 57L22 57.6M30.6 55.6V58.4L33 57M40 55.6L42 57.4L40.8 58.6'),
]);

const HOUSE = 'M18 22L46 22L48 52L16 52Z';

/** Lanterna: la falena paga l'affitto regolarmente */
const LANTERN: Art = art([
  line('void', 6.4, 'M20 17L20 9L26 4L38 4L44 9L44 17'),
  outline(HOUSE, 'M13 22L20 15L27 12H37L44 15L51 22L49 24H15Z', 'M12 60L13 54L16 51.4H48L51 54L52 60Z', 'M28 12V8.6H36V12Z'),
  // Manico
  line('steelMid', 2.6, 'M20 17L20 9L26 4L38 4L44 9L44 17'),
  line('steelLight', 0.9, 'M19.4 15.6V9L25.6 3.6H37'),
  fill('woodMid', box([28, 2.4, 8, 3.4])),
  fill('woodLight', box([28, 2.4, 8, 1])),
  // Vetri e luce calda
  fill('flameDark', HOUSE),
  fill('flame', 'M19 23H45L44 44L38 51H26L20 44Z'),
  fill('gold', 'M32 23.4L40 29L41 38L37 46H27L23 38L24 29Z'),
  fill('goldLight', gon(32, 34.6, 6.6, 10)),
  // Candela colata
  fill('void', 'M26 52V43L28 40.6H36L38 43V52Z'),
  fill('boneLight', 'M27.4 52V43.6L28.8 42H35.2L36.6 43.6V52Z'),
  fill('bone', 'M33.6 42H35.2L36.6 43.6V52H33Z'),
  fill('white', 'M27.4 43.6L28.8 42H35.2L34 44.6L33 48L31.6 44.6L30 46.4L29 50L27.4 47Z'),
  line('void', 1.1, 'M32 42V39.4'),
  // Fiamma
  fill('void', 'M32.6 24L37 32L36.6 37L33.6 40H30.4L27.4 37L27.6 32L30.6 30Z'),
  fill('flame', 'M32.6 26.6L35.6 32.4L35.2 36.4L33 38.8H31L28.8 36.4L29 33L31.4 31.4Z'),
  fill('goldLight', 'M32.4 31L34.2 34.4L33 37.8H31L30 35.4Z'),
  fill('white', 'M32.2 34.4L33 36.4L32.2 37.6L31.4 36.4Z'),
  // Riflessi e una crepa nel vetro
  fill('white', 'M20.6 25H23.4L21.6 40H19.6ZM24.4 25H25.4L24 36H23.2Z', 0.45),
  line('white', 0.7, 'M40.6 49L42 46L41 44M42 46L44 44.6'),
  // Montanti di ferro
  fill('steelDark', 'M17.6 22H20.4L19 52H15.8ZM43.6 22H46.4L48.2 52H45Z'),
  line('steel', 1, 'M18.4 24L16.8 50'),
  line('steelMid', 1, 'M45.4 24L46.8 50'),
  // Cappello con gli sfiati
  fill('steelMid', 'M13 22L20 15L27 12H37L44 15L51 22L49 24H15Z'),
  fill('steel', 'M13 22L20 15L27 12H33L24 16L18 22.6Z'),
  fill('steelDark', 'M51 22L49 24H15L13 22L30 22.8Z'),
  line('steelLight', 1, 'M14.4 21L20.6 15.4L27.4 12.6H36'),
  fill('flame', 'M25 19L26.4 16.4H28.4L27.4 19ZM30.8 19V16.4H33.2V19ZM39 19L37.6 16.4H35.6L36.6 19Z'),
  fill('steel', box([28, 8.6, 8, 3.8])),
  fill('steelLight', box([28, 8.6, 2, 3.8], [28, 8.6, 8, 0.9])),
  // Base con le borchie e la cera caduta
  fill('steelMid', 'M12 60L13 54L16 51.4H48L51 54L52 60Z'),
  fill('steel', 'M12 60L13 54L16 51.4H27L20 54L18 60Z'),
  fill('steelLight', 'M13 54L16 51.4H48L49.4 52.6H17L14 55Z'),
  fill('steelDark', 'M12 60L12.4 57.6H51.6L52 60Z'),
  fill('gold', gon(20, 55.6, 1.2) + gon(28, 55.6, 1.2) + gon(36, 55.6, 1.2) + gon(44, 55.6, 1.2)),
  fill('boneLight', 'M37 51.4H42.4L42.6 55.4L41.4 56.6L40.4 54.6L38.6 55.4Z'),
  // La falena, di ronda
  outline('M55 9L51 4.6L49.4 9L52 12.4L55 11L58 12.4L60.6 9L59 4.6Z'),
  fill('bone', 'M55 9L51 4.6L49.4 9L52 12.4L55 11L58 12.4L60.6 9L59 4.6Z'),
  fill('boneLight', 'M55 9L51 4.6L49.4 9ZM55 9L59 4.6L60.6 9Z'),
  fill('flameDark', gon(51.8, 7.8, 0.9) + gon(58.2, 7.8, 0.9)),
  line('woodDark', 1.4, 'M55 8L55 12.4'),
  line('woodDark', 0.6, 'M54.8 7.4L53.8 5.2M55.2 7.4L56.2 5.2'),
]);

const TUBE = 'M26 9L38 9L44 28L46 42L42 47L22 47L18 42L20 28Z';

/** Lampada di lava: dentro c'e' un vulcano vero, molto piccolo */
const LAVA: Art = art([
  outline(TUBE, 'M25 9L27 3H37L39 9Z', 'M20 46H44L40 52L46 60H18L24 52Z'),
  fill('manaDark', TUBE),
  fill('manaMid', 'M26 9L34 9L30 24L28 47H22L18 42L20 28Z'),
  // Chiarore dal fondo
  fill('bloodDark', 'M19 36L26 32L38 32L45.4 36L46 42L42 47H22L18 42Z'),
  fill('bloodMid', 'M18.4 40L26 36.4L38 36.4L45.8 40L46 42L42 47H22L18 42Z'),
  // Vulcanetto
  fill('void', 'M20.4 47L27 37.4H37L43.6 47Z'),
  fill('steelMid', 'M22.4 47L28 38.6H36L41.6 47Z'),
  fill('steel', 'M22.4 47L28 38.6H31L28.4 47Z'),
  line('steelDark', 0.8, 'M37 41L38.4 43.4L37.6 45.4M27 43L28 44.8'),
  fill('flame', 'M28 38.4H36L35 41L36 44.6L34 43.4L32.8 47H30.8L31 43L29.6 42Z'),
  fill('goldLight', 'M30 38.4H34L33 41.4L32 44L31.6 41Z'),
  // Bolle di lava
  fill('void', 'M29 38.6L29.6 33.6L26 30.4L25.4 25.4L29 21.4L34.4 21L38.4 24.4L38.6 29.6L35 33L35 38.6Z'),
  fill('blood', 'M30.4 38.6L31 33L27.4 29.8L26.8 26L29.6 22.8L34 22.4L37 25L37.2 29L33.8 32.4L33.8 38.6Z'),
  fill('flame', 'M31.4 38.6L32 32.6L28.4 29.4L27.8 26.4L30 23.8L33.6 23.4L35.4 25.6L35.4 28.6L32.8 31.6L33 38.6Z'),
  fill('goldLight', 'M28.8 26.6L30.6 24.6L32.6 24.4L31 26.4L30.6 28.6Z'),
  fill('void', gon(32.4, 14.8, 4.2)),
  fill('blood', gon(32.4, 14.8, 3.1)),
  fill('flame', gon(31.9, 14.3, 2.2)),
  fill('goldLight', gon(31.3, 13.7, 1)),
  fill('void', gon(25, 37, 2.4) + gon(39.6, 33.6, 2.6) + gon(27.4, 18.4, 1.8)),
  fill('flame', gon(25, 37, 1.4) + gon(39.6, 33.6, 1.7) + gon(27.4, 18.4, 0.9)),
  fill('goldLight', gon(24.6, 36.6, 0.6) + gon(39.2, 33.2, 0.7)),
  // Vetro
  fill('white', 'M26.6 10.6H28.8L24.4 27L23 40L20.6 41L22 28Z', 0.5),
  line('white', 1, 'M39 15L42 26M42.8 30L43.4 34'),
  // Cappuccio d'ottone col camino
  fill('goldMid', 'M25 9.6L27.4 3.4H36.6L39 9.6Z'),
  fill('goldLight', 'M25 9.6L27.4 3.4H30L28.4 9.6Z'),
  fill('goldDark', 'M34.6 3.4H36.6L39 9.6H36ZM25.4 8.6H38.6L39 9.8H25Z'),
  // Base a clessidra
  fill('goldMid', 'M20 46H44L40 52L46 60H18L24 52Z'),
  fill('gold', 'M20 46H30L28.6 52L27 60H18L24 52Z'),
  fill('goldLight', 'M20 46H44L43.4 47.2H21ZM18 60L24 52H26L21.6 60Z'),
  fill('goldDark', 'M44 46L40 52L46 60H41L37 52L40 46Z'),
  line('void', 1, 'M24 52H40'),
  fill('flame', 'M29 60V56.4L30.4 55H33.6L35 56.4V60Z'),
  fill('goldLight', 'M30.4 60V57.6L32 55.8L33.6 57.6V60Z'),
  line('goldDark', 1, 'M29 60V56.4L30.4 55H33.6L35 56.4V60M32 55V60'),
  fill('goldDark', gon(32, 49.2, 0.9) + gon(26.4, 49.2, 0.9) + gon(37.6, 49.2, 0.9)),
]);

export const LAMP_ART = { 'decor:crystal': CRYSTAL, 'decor:lantern': LANTERN, 'decor:lavalamp': LAVA };
