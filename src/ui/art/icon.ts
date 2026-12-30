import { type Art, art, type Shape } from './art';
import { fill, line, outline } from './props_base';

/*
 * L'icona: una flashcard tagliata in due da un fendente. Da una parte resta la
 * domanda, dall'altra la risposta giusta: ripassare e' vincere un duello.
 */

const TILE =
  'M14 0H50A14 14 0 0 1 64 14V50A14 14 0 0 1 50 64H14A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z';
const TILE_FACE =
  'M14 1.5H50A12.5 12.5 0 0 1 62.5 14V48A12.5 12.5 0 0 1 50 60.5H14A12.5 12.5 0 0 1 1.5 48V14A12.5 12.5 0 0 1 14 1.5Z';

const QUESTION_HALF = 'M12 8.5H36L7 37.5V13.5Q7 8.5 12 8.5Z';
const ANSWER_HALF = 'M52 55.5H28L57 26.5V50.5Q57 55.5 52 55.5Z';
const QUESTION_MARK = 'M12.4 16.2Q12.8 12.6 16.4 12.6Q20.4 12.6 20.4 16Q20.4 18.6 16.4 20V21.2M16.4 25.8V25.9';

const BLADE = 'M42 14L55 9L50 22L27 45L19 37Z';
const GUARD = 'M14 32L22.7 41.3L32 50L28 54L19.3 44.7L10 36Z';
const GRIP = 'M15.4 43.4L20.6 48.6L14.6 54.6L9.4 49.4Z';
const POMMEL = 'M8.4 50.2L11.6 50.2L13.8 52.4V55.6L11.6 57.8H8.4L6.2 55.6V52.4Z';

const sword: readonly Shape[] = [
  outline(BLADE + GUARD + GRIP + POMMEL),
  fill(BLADE, 'steelLight'),
  fill('M55 9L50 22L27 45L23 41Z', 'steel'),
  line('M20.8 36.6L43 14.6L52 11', 'white', 1.4),
  line('M27.6 43L49 21.6', 'steelMid', 1),
  line('M25.5 38.5L43 21', 'steelDark', 1.8),
  fill(GRIP, 'bloodMid'),
  fill('M15.4 43.4L17.6 45.6L11.6 51.6L9.4 49.4Z', 'blood'),
  line('M13.2 45.6L18.4 50.8M11.3 47.5L16.5 52.7', 'bloodDark', 1.1),
  fill(GUARD, 'gold'),
  fill('M10 36L19.3 44.7L28 54L32 50L30.4 48.5L27.6 50.4L20.8 43.4L11.6 34.4Z', 'goldMid'),
  line('M14 33.4L21 40.6', 'goldLight', 1.2),
  fill('M21 40L24 43L21 46L18 43Z', 'bloodDark'),
  fill('M21 41L23 43L21 45L19 43Z', 'bloodLight'),
  fill(POMMEL, 'gold'),
  fill('M13.8 52.4V55.6L11.6 57.8H8.4L6.8 56.2H10.6L12.2 54.6V50.8Z', 'goldMid'),
  line('M7.6 53.4L9.2 51.7', 'goldLight', 1.2),
];

/** Per il marketplace: ha il suo fondo, quindi regge su ogni pagina */
export const LOGO_ART: Art = art([
  fill(TILE, 'manaDark'),
  fill(TILE_FACE, 'manaMid'),
  line('M4 15A11 11 0 0 1 14 4H40', 'mana', 1.4),
  // La scia di luce: riempie la fessura fra le due meta' e stacca la lama
  fill('M58.5 5.5L53 28L30 52L12 34L36 11Z', 'mana'),
  fill('M58.5 5.5L51 25.5L29 48L16 35L38.5 13Z', 'boneLight'),
  outline(QUESTION_HALF),
  fill(QUESTION_HALF, 'boneLight'),
  line('M7.9 35V13.5Q7.9 9.4 12 9.4H33.5', 'white', 1.6),
  line(QUESTION_MARK, 'manaMid', 3.6),
  outline(ANSWER_HALF),
  fill(ANSWER_HALF, 'boneLight'),
  fill('M52 55.5H28L30.6 52.9H50.4Q54.4 52.9 54.4 48.9V29.1L57 26.5V50.5Q57 55.5 52 55.5Z', 'boneDark'),
  line('M41.4 45.4L45.2 49.2L51.2 40.4', 'leafDark', 4),
  line('M41.4 44.8L45.2 48.6L51.2 39.8', 'leafMid', 2.8),
  ...sword,
]);

const SIDE_SWORD =
  'M45 9L60 4L55 19L27 47L17 37ZM12 29L34 51L29 56L7 34ZM14 43L21 50L14 57L7 50ZM5 51H9L13 55V59L10 61H5L3 59V53Z';

/**
 * Per la barra laterale: sta a 16-20 px, quindi solo carta e spada. La carta e'
 * viola perche' l'avorio sparirebbe sulla barra chiara e il nero su quella scura.
 */
export const SIDEBAR_ART: Art = art([
  fill('M11 2H42L2 42V11Q2 2 11 2ZM53 62H22L62 22V53Q62 62 53 62Z', 'mana'),
  outline(SIDE_SWORD, 5),
  fill('M45 9L60 4L55 19L27 47L17 37Z', 'ink'),
  fill('M60 4L55 19L27 47L22 42Z', 'steel'),
  fill('M14 43L21 50L14 57L7 50Z', 'blood'),
  fill('M12 29L34 51L29 56L7 34ZM5 51H9L13 55V59L10 61H5L3 59V53Z', 'gold'),
]);
