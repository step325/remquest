/** In vetrina: fuoco, ghiaccio e fulmine. Armi vere, col loro difetto. */

import { type Art, art } from './art';
import { type Place, paint, rim, scatter, trace } from './strikes_kit';

const TONGUE = 'M-5 4Q-7 -2 -3 -6Q-3 -3 -1 -3Q-3 -9 3 -15Q2 -9 4 -7Q6 -4 5 4Z';
const LICK = [
  rim('void', TONGUE, 4),
  paint('bloodMid', TONGUE),
  paint('flame', 'M-4 4Q-5.4 -1 -2.8 -4Q-2 -1 0 -2Q-1.8 -8 2 -12Q1.4 -7 3 -5Q5 -2 4.2 4Z'),
  paint('gold', 'M-2 4Q-2.6 1 -1 -0.4Q0.6 0 0.8 -5Q3 -1 2.4 4Z'),
];

const SWORD: Place = [33, 31, 0.96, 42];
const BLADE = 'M-5 10L-5.6 -26L0 -38L5.6 -26L5 10Z';
/** Fuoco: la lama e' gia' rovente, l'elsa e' gia' stata avvolta due volte */
export const FIRE_ITEM: Art = art(scatter([
  ...scatter(LICK, [[57, 14, 0.8, 34], [50, 26, 0.95, 62], [42, 35, 0.95, 66], [35, 41, 0.6, 80], [46, 7, 0.9, -8], [36, 13, 1.1, -4], [27, 20, 1, -8], [22, 28, 0.6, -20]]),
  ...scatter([
    rim('void', BLADE, 4),
    paint('flameDark', BLADE),
    paint('flame', 'M-5 10L-5.6 -26L0 -38L1.6 -34L2.6 10Z'),
    paint('gold', 'M-3.6 10L-4 -25L0 -35L0.8 10Z'),
    paint('goldLight', 'M-2.4 8L-2.8 -24L-0.6 -31L-0.8 8Z'),
    trace('bloodMid', 1.2, 'M2 8L2 -6L3.4 -10L2 -14L2.4 -24'),
    // Rune incise
    trace('bloodDark', 1.2, 'M-1.6 4L1 1L-1.6 -2M-1.6 -7L1 -10M-1.6 -10L1 -7M0 -15L0 -20M-1.6 -18L1.4 -18'),
    paint('white', 'M-4.4 -24L-3.4 -25L-1 -32L-2.6 -27L-3.6 -20Z'),
    // Tacche sul filo
    paint('void', 'M5.6 -18L3.4 -16.6L5.4 -15ZM-5.4 -4L-3.6 -3L-5.2 -1.6Z'),
    // Guardia ad ali di drago
    rim('void', 'M-14 6L-6 10L0 8L6 10L14 6L13 14L6 17L-6 17L-13 14Z', 4),
    paint('goldMid', 'M-14 6L-6 10L0 8L6 10L14 6L13 14L6 17L-6 17L-13 14Z'),
    paint('gold', 'M-14 6L-6 10L0 8L6 10L14 6L13.4 9L6 13L-6 13L-13.4 9Z'),
    paint('goldLight', 'M-14 6L-6 10L0 8L0 10L-6 12L-13.6 8Z'),
    trace('goldDark', 0.9, 'M-10 9L-9 14M-7 11L-6.4 16M7 11L6.4 16M10 9L9 14'),
    rim('void', 'M0 7.6L4 12L0 16.6L-4 12Z', 1.6),
    paint('blood', 'M0 7.6L4 12L0 16.6L-4 12Z'),
    paint('bloodLight', 'M0 7.6L0 12L-4 12Z'),
    // Impugnatura fasciata, con un lembo bruciato
    rim('void', 'M-3 17L3 17L3 32L-3 32Z', 4),
    paint('woodMid', 'M-3 17L3 17L3 32L-3 32Z'),
    paint('woodLight', 'M-3 18L3 20.4L3 22.4L-3 20ZM-3 22.4L3 24.8L3 26.8L-3 24.4ZM-3 26.8L3 29.2L3 31.2L-3 28.8Z'),
    trace('woodDark', 0.9, 'M-3 20.6L3 23M-3 25L3 27.4M-3 29.4L3 31.6'),
    rim('void', 'M3 29L9 31L8 35L11 38L3 33Z', 2.6),
    paint('bone', 'M3 29L9 31L8 35L11 38L3 33Z'),
    paint('flame', 'M8 35L11 38L7 36Z'),
    // Pomo
    rim('void', 'M-4 32L4 32L5.4 36L0 41L-5.4 36Z', 4),
    paint('goldMid', 'M-4 32L4 32L5.4 36L0 41L-5.4 36Z'),
    paint('goldLight', 'M-4 32L0 32L-2 36L0 41L-5.4 36Z'),
  ], [SWORD]),
  ...scatter([rim('void', 'M0 -2.6L2 0L0 2.6L-2 0Z', 2.4), paint('gold', 'M0 -2.6L2 0L0 2.6L-2 0Z')], [[20, 9, 1], [60, 34, 0.9], [13, 18, 0.8], [47, 50, 0.9], [29, 4, 0.7]]),
], [[1.8, 6.2, 0.89]]));

const AXE: Place = [28, 36, 0.94, 22];
const BIT = 'M2 -24L10 -29L20 -30L27 -24L29 -12L26 0L19 6L18 -1L10 -7L2 -8Z';
const SPUR = 'M-2 -23L-9 -26L-18 -19L-9 -14L-2 -10Z';
/** Ghiaccio: un'ascia che non si e' mai scongelata. Nemmeno chi la portava */
export const ICE_ITEM: Art = art([
  ...scatter([
    // Manico, ossa e cuoio
    rim('void', 'M-3 -28L3 -28L3 25L-3 25Z', 4),
    paint('woodDark', 'M-3 -28L3 -28L3 25L-3 25Z'),
    paint('woodMid', 'M-3 -28L1 -28L0.6 25L-3 25Z'),
    paint('wood', 'M-3 -28L-1.4 -28L-1.6 25L-3 25Z'),
    trace('woodDark', 0.7, 'M-1 -4L-1.4 2M0.6 2L0 9'),
    paint('skyDark', 'M-3.4 10L3.4 12L3.4 24L-3.4 22Z'),
    trace('sky', 1.2, 'M-3 12.6L3 14.8M-3 16L3 18.2M-3 19.4L3 21.6'),
    // Lama e sperone
    rim('void', BIT, 4.4),
    rim('void', SPUR, 4.4),
    paint('skyMid', BIT + SPUR),
    paint('sky', 'M2 -24L10 -29L20 -30L27 -24L19 -19L10 -13L2 -14ZM-2 -23L-9 -26L-18 -19L-8 -18L-2 -18Z'),
    paint('skyLight', 'M10 -29L20 -30L27 -24L20 -22ZM27 -24L29 -12L26 0L19 6L22 -4L24 -14ZM-9 -26L-18 -19L-9 -21Z'),
    paint('skyDark', 'M2 -14L10 -13L18 -1L10 -7L2 -8ZM-2 -18L-8 -18L-9 -14L-2 -10Z'),
    paint('white', 'M28 -20L29 -12L26 0L20.6 4.6L25 -3L27 -12Z'),
    trace('skyDark', 1, 'M10 -24L14 -20L12 -16L17 -11M14 -20L20 -21M17 -11L22 -11'),
    trace('white', 0.9, 'M12 -27L18 -28M4 -22L9 -25M-8 -23.4L-13 -20'),
    // Runa congelata sotto la superficie
    trace('manaLight', 1.1, 'M7 -21L7 -14M7 -18L10 -20M7 -16L4.4 -18'),
    // Cerchiatura
    rim('void', 'M-4.4 -26L4.4 -26L4.4 -21L-4.4 -21ZM-4.4 -13L4.4 -13L4.4 -8L-4.4 -8Z', 2),
    paint('steel', 'M-4.4 -26L4.4 -26L4.4 -21L-4.4 -21ZM-4.4 -13L4.4 -13L4.4 -8L-4.4 -8Z'),
    paint('steelLight', 'M-4.4 -26L0 -26L0 -24L-4.4 -24ZM-4.4 -13L0 -13L0 -11L-4.4 -11Z'),
    paint('void', 'M-2.6 -24L-1.4 -24L-1.4 -22.6L-2.6 -22.6ZM1.4 -11L2.6 -11L2.6 -9.6L1.4 -9.6Z'),
    // Punta
    rim('void', 'M-3 -28L0 -37L3 -28Z', 4),
    paint('sky', 'M-3 -28L0 -37L3 -28Z'),
    paint('skyLight', 'M-3 -28L0 -37L0 -28Z'),
  ], [AXE]),
  // Ghiaccioli e un guanto rimasto attaccato
  rim('void', 'M36 38L39 49L42 38ZM43 40L45 47L48 39Z', 3),
  paint('sky', 'M36 38L39 49L42 38ZM43 40L45 47L48 39Z'),
  paint('skyLight', 'M36 38L39 49L38.6 38ZM43 40L45 47L45 39.6Z'),
  rim('void', 'M14 41L25 45L25 50L21 53L12 50L10 46Z', 3.4),
  paint('bloodMid', 'M14 41L25 45L25 50L21 53L12 50L10 46Z'),
  paint('blood', 'M14 41L25 45L24.4 47L12.4 44Z'),
  trace('bloodDark', 1, 'M14 45L23.6 48.4M12.6 47.6L22 50.8'),
  paint('skyLight', 'M10 46L14 41L16 42L13 45L13 50.4L12 50ZM21 43.6L25 45L25 47L22.6 46Z'),
  // Cumulo di neve
  paint('void', 'M2 62L4 55L12 53L17 55L24 52L33 55L42 53L52 55L59 54L62 62Z'),
  paint('steelLight', 'M4.4 60L6 56.6L12 55L17 57L24 54L33 57L42 55L52 57L58 56L59.4 60Z'),
  paint('white', 'M6 56.6L12 55L17 57L24 54L30 56L20 58.4L8 58ZM36 56.4L42 55L48 56.2L42 57.6Z'),
  paint('skyMid', 'M17 60L30 58L44 59L54 58L59.4 60Z', 0.6),
]);

const HAMMER: Place = [30, 33, 1, 38];
const HEAD = 'M-17 -26L-13 -31L13 -31L17 -26L17 -12L13 -7L-13 -7L-17 -12Z';
/** Fulmine: il martello del temporale. Non va d'accordo con gli ascensori */
export const LIGHTNING_ITEM: Art = art([
  // Nuvola: il temporale gli sta dietro
  rim('void', 'M4 27Q1 20 8 17Q9 9 18 10Q24 3 32 8Q41 5 44 12Q52 13 50 21Q48 27 40 26L10 30Z', 3),
  paint('steelDark', 'M4 27Q1 20 8 17Q9 9 18 10Q24 3 32 8Q41 5 44 12Q52 13 50 21Q48 27 40 26L10 30Z'),
  paint('steelMid', 'M5 24Q3 19 9.4 18.4Q10 10.4 18.4 11.6Q24 5 31 9.6Q22 9 20 15Q12 14 11 21Q7 20 5 24Z'),
  paint('steel', 'M9.4 18.4Q10 10.4 18.4 11.6Q12.6 13 11.6 18ZM18.4 11.6Q24 5 31 9.6Q24 8.6 21 13Z'),
  // Saette
  rim('void', 'M56 24L49 36L54 36L47 50L60 33L54.6 33L61 24ZM13 34L6 44L11 44L5 57L17 41L12 41L18 34Z', 4),
  rim('mana', 'M56 24L49 36L54 36L47 50L60 33L54.6 33L61 24ZM13 34L6 44L11 44L5 57L17 41L12 41L18 34Z', 1.2),
  paint('gold', 'M56 24L49 36L54 36L47 50L60 33L54.6 33L61 24ZM13 34L6 44L11 44L5 57L17 41L12 41L18 34Z'),
  paint('goldLight', 'M56 24L49 36L51.6 35L58 24ZM13 34L6 44L8.6 43L15 34Z'),
  ...scatter([
    // Manico
    rim('void', 'M-3 -8L3 -8L3 29L-3 29Z', 4),
    paint('woodMid', 'M-3 -8L3 -8L3 29L-3 29Z'),
    paint('woodLight', 'M-3 -8L-1 -8L-1 29L-3 29Z'),
    paint('skyDark', 'M-3.2 2L3.2 5L3.2 8L-3.2 5ZM-3.2 8L3.2 11L3.2 14L-3.2 11ZM-3.2 14L3.2 17L3.2 20L-3.2 17ZM-3.2 20L3.2 23L3.2 26L-3.2 23Z'),
    trace('sky', 0.8, 'M-2.8 2.6L-0.6 3.6M-2.8 8.6L-0.6 9.6M-2.8 14.6L-0.6 15.6M-2.8 20.6L-0.6 21.6'),
    rim('void', 'M-4.6 27L4.6 27L4 32L0 35L-4 32Z', 3.6),
    paint('goldMid', 'M-4.6 27L4.6 27L4 32L0 35L-4 32Z'),
    paint('goldLight', 'M-4.6 27L0 27L-1 33.6L-4 32Z'),
    // Testa
    rim('void', HEAD, 4.4),
    paint('steelMid', HEAD),
    paint('steel', 'M-17 -26L-13 -31L13 -31L17 -26L13 -22L-13 -22Z'),
    paint('steelLight', 'M-17 -26L-13 -31L13 -31L11 -29L-12 -28.6L-15 -25Z'),
    paint('steelDark', 'M-17 -12L-13 -16L13 -16L17 -12L13 -7L-13 -7Z'),
    paint('steel', 'M-17 -26L-13 -22L-13 -16L-17 -12Z'),
    paint('night', 'M17 -26L13 -22L13 -16L17 -12Z'),
    // Fasce dorate
    paint('goldDark', 'M-11 -31L-7 -31L-7 -7L-11 -7ZM7 -31L11 -31L11 -7L7 -7Z'),
    paint('gold', 'M-11 -31L-7 -31L-7 -20L-11 -20ZM7 -31L11 -31L11 -20L7 -20Z'),
    paint('goldLight', 'M-11 -31L-9.6 -31L-9.6 -12L-11 -12ZM7 -31L8.4 -31L8.4 -12L7 -12Z'),
    paint('void', 'M-9.6 -26L-8.4 -26L-8.4 -24.6L-9.6 -24.6ZM8.4 -26L9.6 -26L9.6 -24.6L8.4 -24.6ZM-9.6 -12L-8.4 -12L-8.4 -10.6L-9.6 -10.6ZM8.4 -12L9.6 -12L9.6 -10.6L8.4 -10.6Z'),
    // Il cuore del temporale, incastonato
    rim('void', 'M0 -27L6 -19L0 -11L-6 -19Z', 2.4),
    paint('manaMid', 'M0 -27L6 -19L0 -11L-6 -19Z'),
    paint('mana', 'M0 -27L0 -11L-6 -19Z'),
    paint('manaLight', 'M0 -27L0 -19L-6 -19Z'),
    trace('goldLight', 1.2, 'M1.6 -24L-1.6 -19L1.6 -19L-1.4 -14'),
    // Crepe luminose e un'ammaccatura
    trace('mana', 1.4, 'M-16 -20L-13.4 -18L-14.6 -15M13.6 -24L15.6 -20L14 -17'),
    paint('steelDark', 'M-13 -31L-11.4 -31L-11.4 -28.4Z'),
  ], [HAMMER]),
  // La cordicella si e' un po' bruciata
  trace('void', 4, 'M8.6 60Q2 60 4 53'),
  trace('flameDark', 1.8, 'M8.6 60Q2 60 4 53'),
]);
