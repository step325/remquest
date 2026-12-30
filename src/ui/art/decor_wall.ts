/** Arredi da parete: l'arazzo, la mappa, il cucu'. Appesi, quindi centrati. */

import { type Art, art } from './art';
import { box, fill, gon, line, mirror, outline, star, ticks } from './decor_kit';

const CLOTH = 'M8 10L56 10L56 49L50 55L44 50L38 58L32 52L26 58L20 50L14 55L8 49Z';
const DRAGON =
  'M16.6 23L19.6 19.4L24.6 17.4L29 19L29.4 23L27 26.4L28 29.4L33 30.6L38 34L40 39L38 44L32 46.6L26.6 44.6L24 39.6L22 34L21.4 28L23 25L18.4 25.6Z';
const WING = 'M30 31L29.6 23L36 13.6L48 15L45.4 19L49.4 23.4L45 25L47 31L41.4 30.4L38 35Z';

/** Arazzo: il drago d'oro, rammendato in un angolo da qualcuno con poca pazienza */
const TAPESTRY: Art = art([
  line('void', 4.4, 'M12 7L32 3L52 7'),
  outline(box([4, 5.6, 56, 3.6]), CLOTH),
  line('goldMid', 1.4, 'M12 7L32 3L52 7'),
  fill('goldMid', CLOTH),
  fill('gold', 'M8 10L11 10L11 47.6L14 51L20 46L20 50L14 55L8 49Z'),
  fill('goldDark', 'M56 10L53 10L53 47.6L50 51L44 46L38 54L32 48L26 54L20 46L20 50L26 58L32 52L38 58L44 50L50 55L56 49Z'),
  line('goldLight', 1, 'M9.4 14V17M9.4 21V24M9.4 28V31M9.4 35V38M9.4 42V45'),
  line('gold', 1, 'M54.5 14V17M54.5 21V24M54.5 28V31M54.5 35V38M54.5 42V45M23 51L25 53.6M29 53.4L31 51.2M35 52.8L37 55M41 51.8L43 49'),
  // Campo rosso, con la trama a losanghe e le pieghe della stoffa
  fill('bloodMid', 'M12 13L52 13L52 47L50 49L44 44.6L38 52L32 46.4L26 52L20 44.6L14 49L12 47Z'),
  line('bloodDark', 0.9, 'M12 22L21 13M12 34L33 13M12 46L45 13M22 47L52 18M33 47L52 30M43 46L52 42M43 13L52 22M31 13L52 34M19 13L52 46M12 18L41 48M12 30L29 48M12 42L18 47'),
  fill('blood', 'M12 13L17 13L16 24L17.4 36L16 47.4L14 49L12 47Z', 0.7),
  fill('bloodDark', 'M52 13L47 13L48.4 26L46.6 38L48 47.6L50 49L52 47Z', 0.75),
  // Ala, dietro il corpo
  line('void', 2.4, WING),
  fill('goldDark', WING),
  fill('goldMid', 'M31 30L30.6 23.6L36.4 15L46 16L39 20Z'),
  line('goldLight', 1.2, 'M31 29L36.4 14.6L47 15.6M36.4 15L44 24.6M36 15.6L40.6 30'),
  // Coda e zampe
  line('void', 5, 'M36 43L43 44.4L47.4 40L44 36.6'),
  line('goldMid', 2.4, 'M36 43L43 44.4L47.4 40L44 36.6'),
  fill('gold', 'M45.6 38.6L40.6 36.4L45 33.6Z'),
  line('void', 4.4, 'M24 33L18.6 32L16.4 35.4M25 39L19.6 40.6L18.6 44M29 44L25.6 48L22 47.6'),
  line('gold', 2.2, 'M24 33L18.6 32L16.4 35.4M25 39L19.6 40.6L18.6 44M29 44L25.6 48L22 47.6'),
  line('boneLight', 1, 'M16.4 35.4L14.6 35M16.4 35.4L16 37.4M18.6 44L16.8 44M18.6 44L19 46M22 47.6L20.4 46.4'),
  // Corpo a squame
  line('void', 2.4, DRAGON),
  fill('gold', DRAGON),
  fill('goldMid', 'M29.4 23L27 26.4L28 29.4L33 30.6L38 34L40 39L38 44L32 46.6L34.6 41L33 35.6L27 32.6L25 28L27 24Z'),
  fill('goldLight', 'M23 25.6L24.2 31L26 36L28 41L30.4 44.6L26.6 44.6L24 39.6L22 34L21.4 28Z'),
  line('goldMid', 0.9, 'M22 30L24 29.6M22.8 34L25 33M24.2 38L26.6 37M25.8 42L28.2 40.6'),
  line('goldDark', 1, 'M29.6 34L31 35.4L32.6 34.4M31.6 38L33 39.6L35 38.4M34.6 35.6L36 37L37.4 36.2M32.6 42.4L34 43.6L36 42'),
  // Testa: corna, occhio, fiato
  fill('goldLight', 'M24.6 17.4L30.6 13.6L28.8 18.8ZM19.6 19.4L24.6 17.4L25.4 18.6L20 21Z'),
  fill('void', 'M21.6 20.6L24.6 19.8L23.6 22Z'),
  line('goldDark', 0.9, 'M18 24L22.6 23.4L24.4 24.4'),
  fill('flame', 'M16.4 24.4L12.6 21.6L13.4 25L12 28.4L15.4 27L17.6 28.6L18.4 25.8Z'),
  fill('goldLight', 'M16.8 25L14 24.2L14.4 26.4Z'),
  // Toppa cucita male, in alto
  fill('manaMid', 'M13.6 13.6L19.8 14.4L19 19.6L13.2 18.6Z'),
  line('manaLight', 0.9, 'M12.8 15.2L14.6 15.4M12.4 17.4L14.2 17.6M15.8 13L15.6 14.8M18.2 13.4L18 15.2M20.6 16.4L18.8 16.2M20 18.6L18.4 18.2M15.6 20.2L15.8 18.4M17.6 20.4L17.8 18.8'),
  // Bastone, passanti, pomoli
  fill('woodMid', box([4, 5.6, 56, 3.6])),
  fill('woodLight', box([4, 5.6, 56, 1.2])),
  fill('woodDark', box([4, 8.2, 56, 1])),
  fill('void', box([10.4, 4.6, 5.2, 6.4], [19.4, 4.6, 5.2, 6.4], [29.4, 4.6, 5.2, 6.4], [39.4, 4.6, 5.2, 6.4], [48.4, 4.6, 5.2, 6.4])),
  fill('blood', box([11.2, 5, 3.6, 6], [20.2, 5, 3.6, 6], [30.2, 5, 3.6, 6], [40.2, 5, 3.6, 6], [49.2, 5, 3.6, 6])),
  fill('bloodLight', box([11.2, 5, 1.2, 5], [20.2, 5, 1.2, 5], [30.2, 5, 1.2, 5], [40.2, 5, 1.2, 5], [49.2, 5, 1.2, 5])),
  outline(gon(4.6, 7.4, 2.4), gon(59.4, 7.4, 2.4)),
  fill('gold', gon(4.6, 7.4, 2.6) + gon(59.4, 7.4, 2.6)),
  fill('goldLight', gon(3.9, 6.6, 1.1) + gon(58.7, 6.6, 1.1)),
]);

const PAPER =
  'M4.6 12L12 10L20 11.6L31 9.6L42 11.2L52 9.4L59.4 11L58 21L60 32L57.6 42L58.6 47L52 54.6L41 53L30 55.6L19 53.6L11 55.4L4 53L6 43L4 32L6 21Z';
const ISLE = 'M15 27L20 20.6L27 21.6L32 18L40 17.6L46 21L52 23L53 30L48.6 36L41 38L37.6 43.6L30 46L23 44L22 38L16.6 34Z';

/** Mappa: la X e' segnata, ma qualcuno ci ha gia' appoggiato la tazza */
const MAP: Art = art([
  outline(PAPER),
  fill('bone', PAPER),
  fill('boneLight', 'M4.6 12L12 10L20 11.6L31 9.6L42 11.2L22 16L12 25L8 40L6 43L4 32L6 21Z'),
  fill('woodLight', 'M59.4 11L58 21L60 32L57.6 42L58.6 47L55 50L56 41L58 32L56 21L56.6 12.4L52 11.4L52 9.4ZM4 53L6 43L7.6 50L12 53L19 51.6L30 53.6L41 51L41 53L30 55.6L19 53.6L11 55.4Z', 0.8),
  // Mare
  fill('sky', 'M9 14L20 15L31 13L42 14.6L54.6 13L54 22L56 32L54 41L53 48L42 49.6L30 52L19 50L10 51L9.6 42L8 32L10 22Z', 0.5),
  line('skyMid', 1, 'M10.6 18L12.6 17L14.6 18M45 15.8L47 14.8L49 15.8M9.8 37L11.8 36L13.8 37M12 47L14 46L16 47M51 39.6L53 38.6M24 49.6L26 48.6L28 49.6'),
  // Isola
  line('skyDark', 4, ISLE),
  fill('boneLight', ISLE),
  fill('leaf', 'M17 27.6L21 22.4L27.4 23.4L32.6 20L39.6 19.4L45.2 22.6L50 24.4L51 29.6L47.4 34.2L40 36.2L36 42L30 44L24.6 42.4L24 37L18 33Z'),
  fill('leafMid', 'M51 29.6L47.4 34.2L40 36.2L36 42L30 44L24.6 42.4L24.4 40L30 41L34 38L37 33.4L45 31.6L49.6 26Z'),
  // Monti, bosco, fiume
  line('skyMid', 1.6, 'M33 27L31.6 31L34 34L31 38.6L32 44'),
  fill('void', 'M26 30.4L32 20.4L35.6 25.4L38.4 21L44.4 30.4Z'),
  fill('steel', 'M28 29.4L32 22.6L36 29.4ZM35.6 29.4L38.6 23.4L42.6 29.4Z'),
  fill('steelMid', 'M32 22.6L36 29.4L32.6 29.4ZM38.6 23.4L42.6 29.4L39.4 29.4Z'),
  fill('white', 'M32 22.6L30.4 25.2L32 25L33.6 25.6ZM38.6 23.4L37.4 25.6L38.6 25.4L40 25.6Z'),
  fill('leafDark', 'M18.6 32L20.6 27L22.6 32ZM22 34.4L24 29.4L26 34.4ZM25.6 38L27.6 33L29.6 38ZM45 28L46.8 24L48.6 28Z'),
  line('leafLight', 0.8, 'M20 29.6L19.4 31.2M23.4 32L22.8 33.6M27 35.6L26.4 37.2'),
  // Rotta tratteggiata fino alla X
  line('void', 2.6, 'M13 42.6L15.6 40.8M18.4 40.4L21 41.4M26 41L28.4 40M34.6 38.4L36.6 36.4M38 33.4L40 32'),
  line('blood', 1.5, 'M13 42.6L15.6 40.8M18.4 40.4L21 41.4M26 41L28.4 40M34.6 38.4L36.6 36.4M38 33.4L40 32'),
  line('void', 5, 'M42.6 29.4L48.6 35M48.6 29.4L42.6 35'),
  line('blood', 2.6, 'M42.6 29.4L48.6 35M48.6 29.4L42.6 35'),
  line('bloodLight', 0.9, 'M42.8 29L45 31'),
  // Nave, coda di qualcosa di grosso, rosa dei venti
  fill('void', 'M8.6 41.4L10.4 34.4L16.6 41L16 44.8H10Z'),
  fill('white', 'M11 40L11.2 36.6L14.6 40.6Z'),
  fill('wood', 'M9.8 41.6H15.8L15 43.8H10.8Z'),
  fill('void', 'M43.6 49.4L43.8 45.6L37.8 40.4L44.4 40.4L46.4 42.4L48.4 40.4L54.6 40.4L49.2 45.6L49.4 49.4Z'),
  fill('manaMid', 'M45 48.6L45 45L40.6 41.6L44.2 41.8L46.4 44L48.6 41.8L51.8 41.6L48 45L48 48.6Z'),
  fill('mana', 'M45 48.6L45 45L40.6 41.6L44.2 41.8L46 44L46 48.6Z'),
  line('white', 1, 'M41.4 49L44.4 48.2L47 49.2L50.6 48.2'),
  fill('void', star(21, 16.6, 5.2, 1.8, 4)),
  fill('gold', star(21, 16.6, 4, 1.2, 4)),
  fill('blood', 'M21 12.6L22 16L21 16.6L20 16Z'),
  // Pieghe, alone della tazza, strappo
  { ...line('woodDark', 0.8, 'M23 11.6L22.4 53.4M41.4 11.6L41 52.4M5 32.4L58.6 32.4'), opacity: 0.45 },
  { ...line('white', 0.7, 'M23.9 11.8L23.3 53.4M42.3 11.8L41.9 52M6 33.3L58 33.3'), opacity: 0.5 },
  { ...line('woodMid', 1.2, 'M46.4 13.6C44 17.6 46.6 22 51 22C55 22 57 18.4 56 15'), opacity: 0.75 },
  fill('void', 'M33 55L34.6 50.6L36 54.2Z'),
  // Angolo arricciato
  fill('void', 'M58.6 46.4L49.6 45.6L51.6 55.4Z'),
  fill('boneDark', 'M57.6 47L51 46.8L52 53.4Z'),
  fill('boneLight', 'M55 47L51 46.8L51.6 50.6Z'),
  // Puntine
  outline(gon(9, 13.4, 1.4), gon(54.6, 12.8, 1.4)),
  fill('blood', gon(9, 13.4, 2) + gon(54.6, 12.8, 2)),
  fill('bloodLight', gon(8.4, 12.8, 0.9) + gon(54, 12.2, 0.9)),
]);

const ROOF = 'M32 9L58 25L55 30L32 16L9 30L6 25Z';
const LEAF = 'M21 13L15 13.6L9 10.6L10.4 14.4L6 16L11 19L10 22.4L16 20.4L21 17.4Z';
const CONE = 'M14 48L18 48L20 51L19 56L16 60L13 56L12 51Z';

/** Cucu': la casetta intagliata, con l'inquilino puntualissimo */
const CLOCK: Art = art([
  line('void', 4, 'M16 40V50M48 40V50M32 40V54'),
  outline(ROOF, LEAF, mirror(LEAF), box([14, 22, 36, 21]), 'M32 3L37 7L36 14L28 14L27 7Z', CONE, mirror(CONE), gon(32, 56, 4)),
  // Catene e pigne
  line('goldMid', 1.6, 'M16 43V49M48 43V49'),
  line('goldLight', 0.8, 'M16 43.6V44.6M16 46V47M48 43.6V44.6M48 46V47'),
  line('gold', 1.8, 'M32 43V54'),
  fill('woodMid', CONE + mirror(CONE)),
  fill('woodLight', 'M14 48L16 48L15 53L14.4 57L13 56L12 51ZM46 48L48 48L47 53L46.4 57L45 56L44 51Z'),
  line('woodDark', 0.9, 'M12.6 51.6L16 53.4L19.6 51.6M13 54.6L16 56.6L19 54.6M44.6 51.6L48 53.4L51.6 51.6M45 54.6L48 56.6L51 54.6M14 49.4H18M46 49.4H50'),
  // Pendolo
  fill('goldMid', gon(32, 56, 4.4)),
  fill('gold', gon(31.6, 55.6, 3.2)),
  fill('goldLight', gon(30.6, 54.6, 1.3)),
  // Cassa a doghe
  fill('woodMid', box([14, 20, 36, 23])),
  fill('wood', box([14, 20, 24, 23])),
  fill('woodLight', box([14, 24, 2, 17])),
  line('woodDark', 0.9, 'M20 22V41M26 22V41M38 22V41M44 22V41'),
  // Cuori traforati, ombra del tetto sulla cassa
  fill('void', 'M19 38.6L16.8 36.2L17.8 34.8L19 35.8L20.2 34.8L21.2 36.2ZM45 38.6L42.8 36.2L43.8 34.8L45 35.8L46.2 34.8L47.2 36.2Z'),
  fill('void', 'M14 25L32 13.8L50 25L50 29.6L32 18L14 29.6Z', 0.4),
  line('woodDark', 0.7, 'M17.4 30V34L18 36M22.6 38V40.6M46.6 29V32M47.4 35V39'),
  fill('woodDark', box([12.6, 40.4, 38.8, 3.2])),
  fill('woodLight', box([12.6, 40.4, 38.8, 1])),
  // Tetto a scandole
  fill('woodMid', ROOF),
  fill('woodLight', 'M32 9L6 25L7.2 27L32 11.8L56.8 27L58 25Z'),
  line('woodDark', 1, 'M28 12.4L29.4 17M23.4 15.2L25 19.8M18.8 18L20.4 22.6M14.2 21L15.8 25.6M10 23.6L11.4 28M36 12.4L34.6 17M40.6 15.2L39 19.8M45.2 18L43.6 22.6M49.8 21L48.2 25.6M54 23.6L52.6 28'),
  line('gold', 0.9, 'M10 28.6L32 14.4L54 28.6'),
  // Foglie intagliate e pomo in cima
  fill('leafMid', LEAF + mirror(LEAF)),
  fill('leaf', 'M21 13L15 13.6L9 10.6L10.4 14.4L6 16L20 15.6ZM43 13L49 13.6L55 10.6L53.6 14.4L58 16L44 15.6Z'),
  line('leafDark', 0.9, 'M21 15.4L9 15.8M15.6 15.6L13 12.8M14.6 15.6L12.4 19.2M43 15.4L55 15.8M48.4 15.6L51 12.8M49.4 15.6L51.6 19.2'),
  fill('wood', 'M32 3L37 7L36 14L28 14L27 7Z'),
  fill('woodLight', 'M32 3L27 7L28 14L30 14L29.6 8Z'),
  fill('blood', 'M32 6.6L34 9L32 11.8L30 9Z'),
  // Porticina: uccellino fuori, anta aperta
  fill('void', 'M27 25L27 19.6L32 16.6L37 19.6L37 25Z'),
  fill('woodLight', 'M37 19.4L41.4 18.4L41.4 25.4L37 25Z'),
  line('woodDark', 0.9, 'M37 19.4L41.4 18.4L41.4 25.4L37 25Z'),
  fill('sky', 'M29 24.6L29 20.6L31.4 18.6L34 20L35.4 22.4L34.6 24.8Z'),
  fill('skyMid', 'M34 20L35.4 22.4L34.6 24.8L31.6 24.8L33.4 22.8Z'),
  fill('flame', 'M29.2 20.4L25 21.6L29 22.8Z'),
  fill('void', gon(30.8, 20.8, 0.8)),
  // Quadrante
  fill('void', gon(32, 32.6, 9.4, 12)),
  fill('goldMid', gon(32, 32.6, 8.2, 12)),
  fill('boneLight', gon(32, 32.6, 6.8, 12)),
  fill('bone', 'M38.6 31L38.6 34.4L35.4 38.4L32 39.4L28.6 38.6L34 36Z'),
  line('woodDark', 0.8, ticks(32, 32.6, 5.4, 6, 12)),
  line('void', 1.3, ticks(32, 32.6, 4.8, 6, 4)),
  line('void', 1.6, 'M32 32.6L32 28M32 32.6L35 34.4'),
  fill('blood', gon(32, 32.6, 1.1)),
]);

export const WALL_ART = { 'decor:tapestry': TAPESTRY, 'decor:map': MAP, 'decor:clock': CLOCK };
