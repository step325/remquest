/** In vetrina: gli stili di colpo comuni, ognuno col suo attrezzo del mestiere. */

import { type Art, art } from './art';
import { paint, rim, scatter, trace } from './strikes_kit';

const BRUSH = [
  rim('void', 'M-2.4 -34L2.4 -34L3 8L4 12L4 18Q5 26 0 34Q-5 26 -4 18L-4 12L-3 8Z', 4),
  paint('bloodMid', 'M-2.4 -34L2.4 -34L3 8L-3 8Z'),
  paint('blood', 'M-2.4 -34L0 -34L-0.4 8L-3 8Z'),
  paint('bloodLight', 'M-1.8 -30L-1 -30L-1.4 4L-2.4 4Z'),
  paint('goldMid', 'M-2.5 -34L2.5 -34L2.6 -29L-2.6 -29ZM-3 6L3 6L4 12L-4 12Z'),
  paint('goldLight', 'M-2.5 -34L-0.6 -34L-0.6 -29L-2.6 -29ZM-3 6L-1 6L-1.4 12L-4 12Z'),
  paint('bone', 'M-4 12L4 12L4 18L4.2 22L-4.2 22L-4 18Z'),
  paint('boneLight', 'M-4 12L-1 12L-1.6 22L-4.2 22Z'),
  paint('night', 'M-4.2 20L-2 22L0 19.4L2 22L4.2 20Q4.6 27 0 34Q-4.6 27 -4.2 20Z'),
  trace('sky', 0.9, 'M-2.4 24Q-2 28 -0.6 30.6'),
  trace('boneDark', 0.6, 'M0.6 13L0.6 18M2.4 13L2.2 18.6M-1 13L-1.2 18'),
];

/** Inchiostro: il gatto ha gia' firmato il foglio */
export const INK_ITEM: Art = art(scatter([
  paint('void', 'M2 14L40 5L46 9L51 43L47 49L10 56L5 51L1 20Z'),
  paint('boneDark', 'M4 16L41 7.4L48.8 44L11 53.6L7 50Z'),
  paint('bone', 'M4 16L39 8L46.6 42.4L10 51Z'),
  paint('boneLight', 'M4 16L39 8L40 12.4L9 19.6L14.4 50L10 51Z'),
  trace('boneDark', 0.7, 'M10 24L20 21.6M10.8 28L16 26.8M12 34L17 33M13 39L20 37.4M34 13L38 12'),
  // La pennellata
  paint('night', 'M39 11Q43 32 13 43Q18 40 17 38.6Q23 36 22 34.6Q35 27 39 11Z'),
  paint('skyDark', 'M38.4 16Q39 29 22 37.6Q34 29 38.4 16Z'),
  paint('night', 'M29 42L31 41L32 43L30 44ZM14 30.6L16 30L16.4 32L14.6 32.6ZM10 46L12 45L12 47Z'),
  // Le impronte del gatto
  paint('skyDark', 'M21 14.6Q24 13 25 15.6Q24.6 17.8 22.4 17.4Q20.6 16.6 21 14.6ZM19.6 13.4L21 12.6L21 14ZM22 11.8L23.4 11.6L23 13ZM24.8 12L26 12.8L25 13.8ZM29 18.6Q32 17 33 19.6Q32.6 21.8 30.4 21.4Q28.6 20.6 29 18.6ZM27.6 17.4L29 16.6L29 18ZM30 15.8L31.4 15.6L31 17ZM32.8 16L34 16.8L33 17.8Z'),
  ...scatter(BRUSH, [[41.6, 27, 0.8, 32]]),
  // Il calamaio
  paint('void', 'M17 34L36 34L38 39L35 43L42 47L45 55L41 62L12 62L8 55L11 47L18 43L15 39Z'),
  paint('skyDark', 'M20 42L33 42L40 48L42.6 55L39.6 60L13.4 60L10.4 55L13 48Z'),
  paint('night', 'M13 50L40 50L42.6 55L39.6 60L13.4 60L10.4 55Z'),
  paint('skyMid', 'M20 42L25 42L17 50L16 60L13.4 60L10.4 55L13 48Z'),
  paint('skyLight', 'M18.6 44L21 44L14.6 50L13.4 55L12.4 55L13.8 49Z'),
  paint('steelDark', 'M17.4 36.4L35.6 36.4L36 39L34 41.6L19 41.6L17 39Z'),
  paint('steel', 'M17.4 36.4L35.6 36.4L36 39L17 39Z'),
  paint('steelLight', 'M17.4 36.4L25 36.4L24 39L17 39Z'),
  paint('void', 'M20.6 36.8L32.6 36.8L31.6 38.2L21.6 38.2Z'),
  // Etichetta: un calamaro, il fornitore
  paint('boneDark', 'M20 47L35 47L36 58L19 58Z'),
  paint('bone', 'M20 47L34 47L35 57L19 57Z'),
  paint('night', 'M27.4 48L30 51L29.4 53.6L31.6 56L29.6 55.4L28.8 56.6L27.4 55L26 56.6L25.2 55.4L23.2 56L25.4 53.6L24.8 51Z'),
  paint('bone', 'M26 51.4L27 51.4L27 52.6L26 52.6ZM28 51.4L29 51.4L29 52.6L28 52.6Z'),
  // Cola dal bordo
  paint('night', 'M31 40L34.6 40L34.4 45Q35.6 48 33.6 49.6Q31.6 48.6 32.4 45Z'),
  trace('sky', 0.8, 'M33 42L33.2 46.6'),
  paint('skyLight', 'M38 50L39.4 50.4L41 54.6L39.6 54Z'),
  // La pozza
  paint('void', 'M44 55Q53 52 60 57Q62 61 54 62L42 62Z'),
  paint('night', 'M45 57Q53 54.4 58 58Q58.6 60 53 60.4L43 60.4Z'),
  trace('sky', 1, 'M48 57.4Q52 56.4 55 57.8'),
], [[2.6, 3.4, 0.94]]));

const VANE = 'M0 -45Q6 -46 9.4 -43.4L4.4 -13L0 -14Z';
const RIBS = [-48, -34.3, -20.6, -6.9, 6.8, 20.5, 34.2];
/** Una stecca del ventaglio con la sua piega di carta, girata attorno al perno */
const fold = (deg: number) => [32, 57, 1, deg] as const;
const FLOWER = 'M0 -5Q3 -6 3 -2.4Q6.4 -3 5.4 0.6Q4 2.6 2.4 1.6Q3.4 5 0 5Q-3.4 5 -2.4 1.6Q-4 2.6 -5.4 0.6Q-6.4 -3 -3 -2.4Q-3 -6 0 -5Z';

/** Petali: un ventaglio da guerra. Il filo delle stecche e' affilato */
export const PETALS_ITEM: Art = art(scatter([
  ...scatter([rim('void', VANE, 5)], RIBS.map(fold)),
  ...scatter([rim('void', 'M-1.4 4L1.4 4L2 -45L-1 -45Z', 4)], [...RIBS, 47.9].map(fold)),
  ...scatter([paint('bloodMid', VANE), paint('blood', 'M0 -45Q3 -46 5 -45.2L2.4 -13.6L0 -14Z')], RIBS.map(fold)),
  // Tramonto dipinto: fascia chiara in alto, onde in basso
  ...scatter([paint('bloodLight', 'M0 -45Q6 -46 9.4 -43.4L8.4 -38Q5 -40 0 -39.6Z'), paint('boneLight', 'M0 -45Q3 -46 5 -45.2L4.6 -42.4Q2 -43 0 -42.6Z')], RIBS.map(fold)),
  ...scatter([paint('goldMid', 'M0 -20L5.6 -20L4.8 -15L0 -16Z'), trace('goldLight', 0.8, 'M0.4 -19.6L5 -19.4')], RIBS.map(fold)),
  // Stecche
  ...scatter([paint('woodDark', 'M-1.2 3L1.2 3L1.4 -44L-0.6 -44Z'), paint('woodLight', 'M-1.2 2L-0.2 2L0.2 -44L-0.6 -44Z')], [...RIBS, 47.9].map(fold)),
  ...scatter([paint('steel', 'M-1 -44L1.8 -44L0.6 -50Z'), paint('white', 'M-1 -44L0.2 -44L0.6 -50Z')], [...RIBS, 47.9].map(fold)),
  // Il ramo di ciliegio
  trace('void', 4, 'M11 38Q22 36 30 27Q37 20 51 19M24 33Q24 26 19 22M37 23Q41 27 47 28'),
  trace('woodMid', 2.2, 'M11 38Q22 36 30 27Q37 20 51 19M24 33Q24 26 19 22M37 23Q41 27 47 28'),
  trace('woodLight', 0.7, 'M12 37.2Q21 35.4 29 26.6Q36 20 48 18.6'),
  ...scatter([rim('bloodDark', FLOWER, 1.6), paint('bloodLight', FLOWER), paint('boneLight', 'M0 -4.6Q-2.4 -5 -2.4 -2Q-5.4 -2.4 -4.8 0.4L0 0Z'), paint('gold', 'M0 -1.6L1.6 0L0 1.6L-1.6 0Z')], [[30, 26, 1.1, 0], [19, 21, 0.9, 30], [46, 28, 0.9, 70], [44, 18.6, 0.7, 20], [18, 36, 0.7, 50]]),
  paint('leafMid', 'M37 21Q38 16 42 14Q42 19 37 21ZM13 38Q10 34 11 30Q15 33 13 38Z'),
  paint('leafLight', 'M37 21Q38 16 42 14ZM13 38Q10 34 11 30Z'),
  // Perno e nappa
  trace('void', 4.4, 'M32 57Q40 58 43 54Q46 50 50 52'),
  trace('gold', 1.8, 'M32 57Q40 58 43 54Q46 50 50 52'),
  paint('void', 'M48 49.6L54 49.6L57 61L46 61.6Z'),
  paint('blood', 'M49.4 53.6L53 53.6L55.2 59.6L47.8 60Z'),
  paint('goldMid', 'M49.2 51L53.2 51L53.4 53.8L49 53.8Z'),
  trace('bloodLight', 0.7, 'M50 54.6L49 59M51.4 54.6L51.4 59'),
  paint('void', 'M32 52L37 57L32 62L27 57Z'),
  paint('gold', 'M32 54L35 57L32 60L29 57Z'),
  paint('goldLight', 'M32 54L32 57L29 57Z'),
  // Due petali che se ne vanno
  ...scatter([rim('bloodDark', 'M0 3Q-3 0 -2 -3L0 -2.4L2 -3Q3 0 0 3Z', 1.8), paint('bloodLight', 'M0 3Q-3 0 -2 -3L0 -2.4L2 -3Q3 0 0 3Z'), paint('boneLight', 'M0 3Q-3 0 -2 -3L0 -2.4Z')], [[10, 52, 1.1, 40], [19, 58, 0.9, 110], [58, 41, 1, -30]]),
], [[4, 6.2, 0.87]]));

/** Sala giochi: il cabinato. Il record e' di qualcun altro */
export const PIXEL_ITEM: Art = art([
  paint('void', 'M14 1L46 1L52 6L52 21L48 27L55 37L55 42L51 44L51 62L11 62L11 44L8 42L8 37L13 27L11 21L11 5Z'),
  // Fianco
  paint('manaDark', 'M44 3L46 3L50 7L50 20.4L46 27L53 37.6L53 41L49 43L49 60L43 60Z'),
  paint('manaMid', 'M44 3L46 3L50 7L50 11L44 8ZM45 47L49 45L49 50L45 53Z'),
  paint('gold', 'M45 13L49 11L49 14L45 17ZM45 55L49 52L49 55L45 58Z'),
  paint('flame', 'M45 17L49 14L49 17L45 20.6ZM45 58L49 55L49 58L45 60Z'),
  // Insegna accesa
  paint('goldMid', 'M13 5L15 3L44 3L44 13L13 13Z'),
  paint('gold', 'M14.6 4.6L42.6 4.6L42.6 11.6L14.6 11.6Z'),
  paint('goldLight', 'M14.6 4.6L42.6 4.6L42.6 6L16 6L16 11.6L14.6 11.6Z'),
  paint('bloodMid', 'M19.6 5.6L22.9 5.6L22.9 6.7L19.6 6.7ZM19.6 6.7L20.7 6.7L20.7 7.8L19.6 7.8ZM21.8 6.7L22.9 6.7L22.9 7.8L21.8 7.8ZM19.6 7.8L22.9 7.8L22.9 8.9L19.6 8.9ZM19.6 8.9L20.7 8.9L20.7 10L19.6 10ZM19.6 10L20.7 10L20.7 11.1L19.6 11.1ZM24.7 5.6L25.8 5.6L25.8 6.7L24.7 6.7ZM24.7 6.7L25.8 6.7L25.8 7.8L24.7 7.8ZM24.7 7.8L25.8 7.8L25.8 8.9L24.7 8.9ZM24.7 8.9L25.8 8.9L25.8 10L24.7 10ZM24.7 10L28 10L28 11.1L24.7 11.1ZM29.7 5.6L33 5.6L33 6.7L29.7 6.7ZM29.7 6.7L30.8 6.7L30.8 7.8L29.7 7.8ZM31.9 6.7L33 6.7L33 7.8L31.9 7.8ZM29.7 7.8L33 7.8L33 8.9L29.7 8.9ZM29.7 8.9L30.8 8.9L30.8 10L29.7 10ZM31.9 8.9L33 8.9L33 10L31.9 10ZM29.7 10L30.8 10L30.8 11.1L29.7 11.1ZM31.9 10L33 10L33 11.1L31.9 11.1ZM34.8 5.6L35.9 5.6L35.9 6.7L34.8 6.7ZM37 5.6L38.1 5.6L38.1 6.7L37 6.7ZM34.8 6.7L35.9 6.7L35.9 7.8L34.8 7.8ZM37 6.7L38.1 6.7L38.1 7.8L37 7.8ZM35.9 7.8L37 7.8L37 8.9L35.9 8.9ZM35.9 8.9L37 8.9L37 10L35.9 10ZM35.9 10L37 10L37 11.1L35.9 11.1Z'),
  // Schermo
  paint('steelDark', 'M13 13L44 13L44 32L13 32Z'),
  paint('steelMid', 'M13 13L16 13L16 32L13 32ZM13 13L44 13L42 15L15 15Z'),
  paint('void', 'M16.6 15.4L41 15.4L41 30.6L16.6 30.6Z'),
  paint('night', 'M18 16.6L39.6 16.6L39.6 29.4L18 29.4Z'),
  paint('skyLight', 'M35 17L37 17L37 19L35 19ZM33 19L35 19L35 21L33 21ZM31 21L33 21L33 23L31 23ZM29 23L31 23L31 25L29 25Z'),
  paint('sky', 'M37 19L39 19L39 21L37 21ZM35 21L37 21L37 23L35 23ZM33 23L35 23L35 25L33 25ZM31 25L33 25L33 27L31 27Z'),
  paint('goldMid', 'M27 24L29 24L29 26L31 26L31 28L29 28L29 26L27 26ZM25 27L27 27L27 29L25 29Z'),
  paint('leaf', 'M20 20L21 20L21 21L23 21L23 20L24 20L24 21L25 21L25 23L24 23L24 24L23 24L23 23L21 23L21 24L20 24L20 23L19 23L19 21L20 21Z'),
  paint('void', 'M20.6 21.6L21.4 21.6L21.4 22.4L20.6 22.4ZM22.6 21.6L23.4 21.6L23.4 22.4L22.6 22.4Z'),
  paint('blood', 'M19 17.4L20 17.4L20 18.4L19 18.4ZM21 17.4L22 17.4L22 18.4L21 18.4ZM23 17.4L24 17.4L24 18.4L23 18.4Z'),
  paint('steel', 'M37 25L39.6 22L39.6 25L36 29.4L33.6 29.4Z', 0.4),
  // Plancia
  paint('steelMid', 'M13 32L44 32L51 38.6L10 38.6Z'),
  paint('steel', 'M13 32L44 32L45 33L12.4 33.4Z'),
  paint('manaMid', 'M10 38.6L51 38.6L51 40.6L48 42L12 42L10 40.6Z'),
  paint('mana', 'M10 38.6L51 38.6L51 39.6L10 39.6Z'),
  trace('void', 4.6, 'M21 36L18.6 28'),
  trace('steelLight', 2, 'M21 36L19 29'),
  rim('void', 'M18.4 24.6L21.4 27L20.4 30.6L16.6 30.6L15.4 27Z', 3),
  paint('blood', 'M18.4 24.6L21.4 27L20.4 30.6L16.6 30.6L15.4 27Z'),
  paint('bloodLight', 'M18.4 24.6L19 27.4L15.8 28L15.4 27Z'),
  paint('void', 'M29 34L33 34L33.6 36.8L29 36.8ZM35 34L39 34L40 36.8L35.6 36.8ZM41 34L44 34L46 36.8L42 36.8Z'),
  paint('sky', 'M29.6 33.2L32.4 33.2L32.8 35.4L29.6 35.4Z'),
  paint('gold', 'M35.4 33.2L38.4 33.2L39 35.4L36 35.4Z'),
  paint('leaf', 'M41.4 33.2L43.6 33.2L45 35.4L42.4 35.4Z'),
  // Sportello delle monete
  paint('mana', 'M13 44L44 44L43 60L13 60Z'),
  paint('manaLight', 'M13 44L15.4 44L15.4 60L13 60Z'),
  paint('manaMid', 'M31 44L44 44L43 60L36 60Z'),
  paint('void', 'M20 46.4L36 46.4L36 58L20 58Z'),
  paint('steelDark', 'M21.4 47.8L34.6 47.8L34.6 56.6L21.4 56.6Z'),
  paint('steel', 'M21.4 47.8L34.6 47.8L34.6 48.8L22.4 48.8L22.4 56.6L21.4 56.6Z'),
  paint('flame', 'M24 50L27 50L27 53L24 53ZM29 50L32 50L32 53L29 53Z'),
  paint('goldLight', 'M25.2 50.4L25.8 50.4L25.8 52.6L25.2 52.6ZM30.2 50.4L30.8 50.4L30.8 52.6L30.2 52.6Z'),
  // La gomma da masticare di qualcuno, e la moneta caduta
  paint('bloodLight', 'M40 51Q42.4 50.4 42 53Q40.4 54.6 39 53Q38.6 51.6 40 51Z'),
  paint('void', 'M52 53L58 53L61 56L61 60L58 62L52 62L49 60L49 56Z'),
  paint('goldMid', 'M52.8 54.6L57.2 54.6L59.4 56.6L59.4 59.4L57.2 60.6L52.8 60.6L50.6 59.4L50.6 56.6Z'),
  paint('gold', 'M52.8 54.6L57.2 54.6L59.4 56.6L52 60L50.6 59.4L50.6 56.6Z'),
  paint('goldLight', 'M54.4 56L55.8 56L55.8 59.4L54.4 59.4Z'),
]);
