import { type Art, art } from './art';
import { fill, line, outline } from './props_base';
import { SLASH_ART } from './props';

/*
 * Il colpo. Ogni effetto e' una sequenza di disegni diversi, non un disegno
 * solo che si allarga: a scatti e' il cambio di forma a dare la velocita'.
 * Niente contorno void su luce e tagli: devono sembrare luce, non oggetti.
 */

/** Il fendente: parte, passa, si spezza */
export const SLASH_FRAMES: readonly Art[] = [
  art([
    fill('M54 1Q73 34 41 50Q55 26 54 1Z', 'skyMid'),
    fill('M54.6 6Q69 33 46 45.6Q57 26 54.6 6Z', 'skyLight'),
    fill('M55.4 12Q63.6 31 50.6 41Q57.8 27 55.4 12Z', 'white'),
  ]),
  SLASH_ART,
  art([
    fill('M61 12Q67 26 59 38Q62.4 25 61 12Z', 'skyLight'),
    fill('M57.6 41Q50 51 38 55Q50 47.4 57.6 41Z', 'white'),
    fill('M31 56.4Q20 61.6 7 62Q20 59 31 56.4Z', 'skyLight'),
    fill('M43 12Q43 27 31 35Q41 25 43 12Z', 'sky', 0.8),
    fill('M59 47L60.6 52.4L64 54L60.6 55.6L59 61L57.4 55.6L54 54L57.4 52.4Z', 'white'),
  ]),
];

/** Il critico: due tagli incrociati, con i colori del metallo rovente */
export const CROSS_FRAMES: readonly Art[] = [
  art([
    fill('M1 3Q38 22 63 61Q24 42 1 3Z', 'flame'),
    fill('M5 7Q38 25 59 57Q27 40 5 7Z', 'gold'),
    fill('M10 12Q38 28 54 52Q30 38 10 12Z', 'white'),
  ]),
  art([
    fill('M1 3Q38 22 63 61Q24 42 1 3ZM63 3Q26 22 1 61Q40 42 63 3Z', 'bloodMid'),
    fill('M3 5Q38 24 61 59Q25 41 3 5ZM61 5Q26 24 3 59Q39 41 61 5Z', 'flame'),
    fill('M7 9Q38 26 57 55Q27 39 7 9ZM57 9Q26 26 7 55Q37 39 57 9Z', 'gold'),
    fill('M12 14Q37 28 52 50Q29 37 12 14ZM52 14Q27 28 12 50Q35 37 52 14Z', 'white'),
    fill('M32 14L35.4 28.6L50 32L35.4 35.4L32 50L28.6 35.4L14 32L28.6 28.6Z', 'white'),
  ]),
  art([
    fill('M2 4Q12 9 20 17Q9 12 2 4ZM62 4Q52 9 44 17Q55 12 62 4ZM62 60Q52 55 44 45Q55 50 62 60ZM2 60Q12 55 20 45Q9 50 2 60Z', 'flame'),
    fill('M8 9Q15 13 21 19Q13 16 8 9ZM56 9Q49 13 43 19Q51 16 56 9ZM56 55Q49 50 43 43Q51 47 56 55ZM8 55Q15 50 21 43Q13 47 8 55Z', 'goldLight'),
  ]),
];

/** Il punto di contatto, piccolo: si vede per un paio di scatti */
export const HIT_ART: Art = art([
  fill('M33 2L38 20L55 10L46 26L62 34L45 38L51 56L36 46L25 62L23 44L4 49L17 35L3 22L21 23L18 9L29 19Z', 'flame'),
  fill('M33 12L36.6 25L48 18L41 29L53 34L40 36L45 48L34 41L27 52L27 40L14 43L23 33.6L12 26L25 27.4L23.6 16L31 24Z', 'gold'),
  fill('M33 20L35 28.4L42 25L37 31L46 34L37 35L39 42L33 37L28.6 44L29 36L21 37.6L27 33L20 28.6L28.4 29.4L27.6 21L31.6 27Z', 'white'),
]);

/** Le schegge che saltano: una per materiale */
export const SHARD_ARTS: readonly Art[] = [
  art([outline('M14 50L26 8L52 24L40 58Z', 6), fill('M14 50L26 8L52 24L40 58Z', 'sky'), fill('M14 50L26 8L34 32Z', 'skyLight'), fill('M40 58L52 24L34 32Z', 'skyMid')]),
  art([outline('M32 4L46 32L32 60L18 32Z', 6), fill('M32 4L46 32L32 60L18 32Z', 'gold'), fill('M32 4L32 32L18 32Z', 'goldLight'), fill('M32 60L46 32L32 32Z', 'goldMid')]),
  art([outline('M10 22L42 10L56 44L28 52Z', 6), fill('M10 22L42 10L56 44L28 52Z', 'ink'), fill('M10 22L42 10L32 32Z', 'white'), fill('M28 52L56 44L32 32Z', 'steel')]),
];

const GUARD = 'M32 4L55 12V31Q53 50 32 61Q11 50 9 31V12Z';

/** Lo scudo del mostro, per la card dimenticata: si para, non infierisce */
export const GUARD_ART: Art = art([
  outline(GUARD),
  fill(GUARD, 'steelMid'),
  fill('M32 4L9 12V31Q11 50 32 61Z', 'steel'),
  line('M31 6.6L11.4 13.6V31Q12.4 42 20 50', 'steelLight', 2.4),
  fill('M32 13L46 18V31Q45 43 32 51Q19 43 18 31V18Z', 'steelDark'),
  fill('M32 13L18 18V31Q19 43 32 51Z', 'skyDark'),
  fill('M32 21L41 32L32 44L23 32Z', 'skyMid'),
  fill('M32 21V32H23Z', 'skyLight'),
  fill('M32 21L41 32H32Z', 'sky'),
  fill('M13.4 17.4L16.4 16.4V19.4L13.4 20.4ZM47.6 16.4L50.6 17.4V20.4L47.6 19.4Z', 'white'),
]);

const SPIKES =
  'M32 1L37 14L48 5L48 18L62 15L53 27L63 35L50 38L57 52L43 48L40 62L31 51L20 62L19 48L5 51L13 38L1 32L13 26L5 13L19 17L20 4L28 14Z';

/** L'ira a meta' vita: sta dietro al mostro e ne ingrandisce la sagoma */
export const RAGE_ART: Art = art([
  fill(SPIKES, 'bloodMid'),
  fill('M32 8L36 19L45 12L44.6 22L55 20L48 29L55 35L46 37L50 46L40 43L38 53L31 45L23 53L23 43L12 46L18 37L9 32L18 28L12 19L22 22L23 12L29 19Z', 'flame'),
]);
