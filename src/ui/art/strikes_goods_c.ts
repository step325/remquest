/** In vetrina: artigli d'ombra e costellazioni, i due pezzi piu' rari. */

import { type Art, art } from './art';
import { paint, rim, scatter, trace } from './strikes_kit';

const RING = 'M32 41Q59 41 60 51Q59 61.4 32 61.4Q5 61.4 4 51Q5 41 32 41Z';
/** Dito: dal palmo in su, tre falangi e l'unghia */
const FINGER = 'M-4 6L-5 -6L-3 -8L-4.4 -16L-2 -18L-1 -30L2 -18L4 -15L3 -8L5 -5L4 6Z';
const DIGIT = [
  rim('void', FINGER, 3.6),
  paint('manaDark', FINGER),
  paint('manaMid', 'M-4 6L-5 -6L-3 -8L-4.4 -16L-2 -18L0 -17L-1 -8L-1.6 -5L-1 6Z'),
  paint('mana', 'M-4 4L-5 -6L-3.4 -7.4L-3 -2ZM-3.6 -9.6L-4.4 -16L-2.6 -17.4L-2.6 -11Z'),
  paint('bone', 'M-2.6 -17.4L-1 -30L2 -18L0 -15.6Z'),
  paint('boneLight', 'M-2.6 -17.4L-1 -30L-0.8 -17Z'),
  trace('night', 1, 'M-3 -7.6L3 -7.2M-3.4 -4L2 -3.6M-3 -11L2 -10.6'),
];
const EYE = 'M-5 0Q0 -4.6 5 0Q0 4.6 -5 0Z';

/** Ombra: la mano che esce dal pavimento. Porta un anello: era qualcuno */
export const SHADOW_ITEM: Art = art(scatter([
  // Il varco
  rim('void', RING, 3),
  paint('manaDark', RING),
  paint('manaMid', 'M32 41Q59 41 60 51L57 52Q54 44 32 43.6Q10 44 7 52L4 51Q5 41 32 41Z'),
  paint('void', 'M32 44Q55 44.4 56 51Q55 58.6 32 58.6Q9 58.6 8 51Q9 44.4 32 44Z'),
  trace('mana', 1.2, 'M8 55Q16 60 32 60Q48 60 56 55'),
  trace('manaLight', 0.9, 'M12 45.6Q18 43 26 42.6M44 43.2Q50 44 54 46.6'),
  trace('manaMid', 1, 'M14 51Q20 47 30 47M50 53Q44 56.6 34 56.6'),
  // Occhi che guardano da sotto
  ...scatter([paint('blood', EYE), paint('void', 'M0 -2.4L0.9 0L0 2.4L-0.9 0Z'), paint('bloodLight', 'M-5 0Q-3 -2.4 -1 -2.4L-1.6 0Z')], [[15, 52, 0.66, -6], [49, 51, 0.7, 6], [42, 56, 0.44, 0]]),
  // Dita, dal fondo al davanti
  ...scatter(DIGIT, [[14.6, 32, 0.74, -46], [47.6, 28, 0.78, 34], [41, 24, 0.86, 14], [32, 23, 0.9, -2], [23, 25, 0.86, -19]]),
  // Palmo e polso
  rim('void', 'M20 26L27 22L38 22L46 27L45 36L41 42L42 53L36 56L28 56L22 53L23 43L17 36Z', 3.6),
  paint('manaDark', 'M20 26L27 22L38 22L46 27L45 36L41 42L42 53L36 56L28 56L22 53L23 43L17 36Z'),
  paint('manaMid', 'M20 26L27 22L36 22L34 30L28 36L28 44L27 56L22 53L23 43L17 36Z'),
  paint('mana', 'M20 26L27 22L30 22L23 28L20.6 35L24 42L23.4 50L22 53L23 43L17 36Z'),
  paint('night', 'M46 27L45 36L41 42L42 53L36 56L38 44L41 36L42 28Z'),
  trace('night', 1.2, 'M24 32Q31 35 38 31M27 38Q33 39 39 36M31 44L30.4 52M35 45L35 53'),
  trace('manaLight', 0.9, 'M21 27.4L27 24M20 35L23 40M24.6 45L24 50'),
  // L'occhio nel palmo
  ...scatter([rim('void', EYE, 1.6), paint('blood', EYE), paint('bloodLight', 'M-5 0Q-3 -3 0 -2.4L-1 0Z'), paint('void', 'M0 -2.4L1 0L0 2.4L-1 0Z')], [[32, 30, 1.05]]),
  paint('white', 'M30 28.6L31 28.6L31 29.6L30 29.6Z'),
  // Bracciale spezzato, e l'anello
  rim('void', 'M21 46L42.6 46L42.6 51L33 50.4L31 52L29 50.6L21 51Z', 2),
  paint('goldMid', 'M21 46L42.6 46L42.6 51L33 50.4L31 52L29 50.6L21 51Z'),
  paint('gold', 'M21 46L34 46L33 48L21 48.4Z'),
  paint('goldLight', 'M21 46L28 46L27 47.2L21 47.4Z'),
  paint('blood', 'M25 47.6L27 49L25 50.4L23.4 49ZM38 47L40 48.6L38 50L36.4 48.6Z'),
  trace('void', 4, 'M28.6 14.4L35.4 14.2'),
  trace('gold', 2, 'M28.6 14.4L35.4 14.2'),
  // Fumo ai lati
  ...scatter([rim('void', 'M0 6Q-5 3 -2 -1Q1 -4 -2 -9Q5 -5 3 0Q6 1 4 5Q2 7 0 6Z', 2.4), paint('night', 'M0 6Q-5 3 -2 -1Q1 -4 -2 -9Q5 -5 3 0Q6 1 4 5Q2 7 0 6Z'), paint('manaMid', 'M-1.6 3Q-2 1 0 -1Q2 -4 0.6 -6.6Q4 -4 2 0Q0 2 -1.6 3Z')], [[7, 41, 0.9, 0], [57, 40, 1, 14], [51, 44, 0.6, -10]]),
], [[3.4, 5.8, 0.89]]));

const STAR_D = 'M0 -9L1.9 -1.9L9 0L1.9 1.9L0 9L-1.9 1.9L-9 0L-1.9 -1.9Z';
const STAR = [rim('void', STAR_D, 1.6), paint('gold', STAR_D), paint('goldLight', 'M0 -9L1.9 -1.9L0 0L-9 0L-1.9 -1.9Z'), paint('white', 'M0 -2.4L2.4 0L0 2.4L-2.4 0Z')];
const DISC = 'M32 3C46 3 57 14 57 27C57 41 46 51 32 51C18 51 7 41 7 27C7 14 18 3 32 3Z';
const SKY = 'M32 8C43 8 52 17 52 27C52 38 43 46 32 46C21 46 12 38 12 27C12 17 21 8 32 8Z';
const NOTCHES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/** Costellazioni: un astrolabio con dentro il cielo. La spada non e' sulle carte */
export const STARS_ITEM: Art = art([
  // Piede: due draghi che si danno le spalle
  rim('void', 'M24 48L40 48L41 53L49 55L52 60L12 60L15 55L23 53Z', 3.4),
  paint('goldDark', 'M24 48L40 48L41 53L49 55L52 60L12 60L15 55L23 53Z'),
  paint('goldMid', 'M24 48L36 48L35 54L42 60L12 60L15 55L23 53Z'),
  paint('gold', 'M15 55L23 53L31 53.6L24 56L14 57.4Z'),
  trace('goldLight', 0.9, 'M15.6 55.6L23 53.8M13.6 58.6L36 58.6'),
  paint('skyMid', 'M32 53L35 56L32 59L29 56Z'),
  paint('skyLight', 'M32 53L32 56L29 56Z'),
  // Anello d'ottone graduato
  rim('void', DISC, 3.6),
  paint('goldMid', DISC),
  paint('goldDark', 'M57 27C57 41 46 51 32 51C24 51 18 48 14 44L18 41C22 45 27 47.4 32 47.4C44 47.4 53.4 38 53.4 27C53.4 20 50 14 45 11L47 7.6C53 12 57 19 57 27Z'),
  paint('goldLight', 'M32 3C18 3 7 14 7 27C7 30 7.6 33 8.6 35.6L10 35C9 32.6 8.6 30 8.6 27C8.6 15 19 4.6 32 4.6C35 4.6 38 5 40 6L40.6 4.4C38 3.6 35 3 32 3Z'),
  ...scatter([trace('goldDark', 1.1, 'M0 -23.4L0 -21')], NOTCHES.map((deg) => [32, 27, 1, deg] as const)),
  ...scatter([trace('goldLight', 0.6, 'M0.9 -23.2L0.9 -21.4')], NOTCHES.map((deg) => [32, 27, 1, deg + 15] as const)),
  // Il cielo
  rim('void', SKY, 1.4),
  paint('night', SKY),
  paint('skyDark', 'M32 8C43 8 52 17 52 27C46 26 42 18 34 17C26 16 18 20 13 32C12 30 12 28.6 12 27C12 17 21 8 32 8Z', 0.8),
  paint('manaDark', 'M13 33C20 23 28 22 35 26C42 30 47 30 51.6 30C50 39 42 46 32 46C23 46 16 41 13 33Z'),
  paint('manaMid', 'M15 36C22 28 29 28 35 32C41 35 45 35 50 34C47 41 40 46 32 46C25 46 18 42 15 36Z', 0.6),
  paint('skyLight', 'M19 17L20 18L19 19L18 18ZM27 12L27.8 12.8L27 13.6L26.2 12.8ZM44 40L45 41L44 42L43 41ZM17 26L17.8 26.8L17 27.6L16.2 26.8ZM38 41.6L38.8 42.4L38 43.2L37.2 42.4ZM48 24L48.8 24.8L48 25.6L47.2 24.8ZM24 41.4L25 42.4L24 43.4L23 42.4ZM35 11L36 12L35 13L34 12Z'),
  // Luna piccola
  paint('boneLight', 'M22 33Q18 33.6 18.4 37Q19.4 40 23 39.4Q20.6 38 20.6 36Q20.6 34 22 33Z'),
  // Reticolo
  trace('steelMid', 0.6, 'M32 8Q24 27 32 46M32 8Q40 27 32 46M13 21Q32 27 51 21M13 34Q32 40 51 34'),
  // La spada: lama, guardia, elsa
  trace('void', 3, 'M21 38L37 21M31 16L43 27M37 21L43.6 14'),
  trace('goldLight', 1.3, 'M21 38L37 21M31 16L43 27M37 21L43.6 14'),
  ...scatter(STAR, [[21, 38, 0.6], [27, 31.6, 0.36], [37, 21, 0.62], [31, 16, 0.42], [43, 27, 0.42], [44, 13.6, 0.5]]),
  // La lancetta, ferma sull'ora in cui dovevi essere a letto
  ...scatter([
    rim('void', 'M-1 5L-1.8 -13L0 -18L1.8 -13L1 5L0 8Z', 1.4),
    paint('steel', 'M-1 5L-1.8 -13L0 -18L1.8 -13L1 5L0 8Z'),
    paint('steelLight', 'M-1 5L-1.8 -13L0 -18L0 8Z'),
  ], [[32, 27, 0.9, -52]]),
  rim('void', 'M32 24L35 27L32 30L29 27Z', 1.4),
  paint('blood', 'M32 24L35 27L32 30L29 27Z'),
  paint('bloodLight', 'M32 24L32 27L29 27Z'),
  // Stelle scappate dal quadrante
  ...scatter(STAR, [[57, 9, 0.6, 0], [6, 47, 0.5, 0], [59, 47, 0.42, 0]]),
]);
