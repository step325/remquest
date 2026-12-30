/** Scaffali: libreria, pozioni, reliquie. Tre ripiani, tre caratteri. */

import { type Art, type Shape, art } from './art';
import { both, box, fill, gon, line, outline, type Box } from './decor_kit';
import { POTIONS } from './decor_shelf_potions';
import { AMBER, BLUE, BONE, GREEN, PURPLE, RED, type Tones } from './decor_tones';

/** Dorsi in piedi, raccolti per tinta: un tracciato per tono, non per libro */
function spines(books: readonly (readonly [x: number, floor: number, w: number, h: number, tones: Tones])[]): Shape[] {
  return [...new Set(books.map((b) => b[4]))].flatMap((tones) => {
    const mine = books.filter((b) => b[4] === tones);
    const pick = (cut: (x: number, y: number, w: number, h: number) => Box) =>
      box(...mine.map(([x, floor, w, h]) => cut(x, floor - h, w, h)));
    return [
      fill(tones[1], pick((x, y, w, h) => [x, y, w - 0.5, h])),
      fill(tones[2], pick((x, y, _, h) => [x, y, 0.8, h])),
      fill(tones[0], pick((x, y, w, h) => [x + w - 1.3, y, 0.8, h])),
    ];
  });
}

/** Libreria: un topo abbonato, e uno sguardo in mezzo ai classici */
const BOOKCASE: Art = art([
  outline(box([7, 8, 50, 52], [4, 4, 56, 5], [5, 56, 54, 4])),
  fill('woodMid', box([7, 8, 50, 52])),
  fill('void', box([11, 11, 42, 12.6], [11, 26.4, 42, 12.6], [11, 41.8, 42, 13])),
  fill('woodDark', box([11, 13, 42, 10.6], [11, 28.4, 42, 10.6], [11, 43.8, 42, 11])),
  // Primo ripiano
  ...spines([
    [11.6, 23.6, 4, 10, RED], [15.6, 23.6, 3, 8.6, BLUE], [18.6, 23.6, 4.4, 10.6, GREEN], [23, 23.6, 2.8, 9, BONE],
    [25.8, 23.6, 3.6, 10, PURPLE], [38, 23.6, 3.4, 9.6, AMBER], [41.4, 23.6, 4.2, 10.6, BLUE],
    [45.6, 23.6, 3, 8.4, RED], [48.6, 23.6, 4, 10, GREEN],
    // Secondo
    [11.6, 39, 3.4, 9, PURPLE], [15, 39, 4.4, 10.6, AMBER], [19.4, 39, 3, 9.6, BLUE], [34.4, 39, 4, 10.4, RED],
    [38.4, 39, 3, 9, GREEN], [41.4, 39, 3.6, 10, BONE],
    // Terzo
    [24, 54.8, 4.4, 10.8, BLUE], [28.4, 54.8, 3.4, 9.4, RED], [31.8, 54.8, 4, 10.6, BONE], [35.8, 54.8, 3, 9.8, GREEN],
    [44.6, 54.8, 4, 10, PURPLE], [48.6, 54.8, 4, 11, AMBER],
  ]),
  line('goldLight', 0.8, 'M12.6 16H14.4M12.6 21H14.4M19.8 15.4H21.6M19.8 21.4H21.6M26.8 16.6H28.4M42.6 15.6H44.4M42.6 20.6H44.4M49.8 16.4H51.4M16.2 31H18.2M16.2 36.4H18.2M35.6 31.4H37.4M35.6 36H37.4M25.2 46.6H27.2M25.2 52H27.2M45.8 47.6H47.4M49.8 46.6H51.4M49.8 52H51.4'),
  line('void', 0.8, 'M24 17.4V21M42.6 31.6V36M33.2 47V52'),
  // Il buco fra i classici: qualcuno guarda
  fill('void', box([29.4, 12.6, 8.4, 11])),
  fill('goldLight', 'M30.4 17.4L33 18.4L31.4 19.8ZM36.8 17.4L34.2 18.4L35.8 19.8Z'),
  // Libro pendente
  fill('void', 'M22.4 39L26.6 28.6L31.4 30.4L28.4 39Z'),
  fill('leafMid', 'M23.8 38.4L27.4 29.8L30.4 31L27.4 38.4Z'),
  fill('leafLight', 'M23.8 38.4L27.4 29.8L28.2 30.2L24.8 38.4Z'),
  // Clessidra
  fill('goldMid', box([46, 28.6, 6.4, 1.4], [46, 37.6, 6.4, 1.4])),
  fill('skyLight', 'M47 30H51.4L49.8 33.8L51.4 37.6H47L48.6 33.8Z'),
  fill('flame', 'M47.8 31.6H50.6L49.2 33.8ZM47 37.6L49.2 35.4L51.4 37.6Z'),
  // Pila coricata, col topo che ci legge sopra
  fill('skyMid', box([12, 52, 11, 2.8])),
  fill('blood', box([12.6, 49.4, 9.6, 2.6])),
  fill('skyLight', box([12, 52, 11, 0.7])),
  fill('bloodLight', box([12.6, 49.4, 9.6, 0.7])),
  fill('boneLight', box([20, 52.7, 3, 1.5], [19.6, 50, 2.6, 1.4])),
  line('flameLight', 0.8, 'M13.6 49C11.6 48 12.4 46 14 46.6'),
  fill('steelLight', 'M14 49.4L14.6 46.4L17 45L18 43.6L19.4 45L21.6 47.4L20 49.4Z'),
  fill('steel', 'M14 49.4L14.6 46.4L16.4 48.6L20 49.4Z'),
  fill('bloodLight', gon(18.4, 44.8, 0.8) + gon(21.6, 47.4, 0.6)),
  fill('void', gon(19.6, 46.4, 0.6)),
  // Teschietto fermalibri
  fill('boneLight', 'M39.6 50L40.8 48H43L44 50L43.6 52.6L43 54.8H40.6L40 52.6Z'),
  fill('void', box([40.4, 50.4, 1.2, 1.4], [42.2, 50.4, 1.2, 1.4], [41.4, 53.4, 0.8, 1.4])),
  // Ripiani e fianchi
  fill('wood', box([9, 23.6, 46, 2.8], [9, 39, 46, 2.8], [9, 54.8, 46, 2])),
  fill('woodLight', box([9, 23.6, 46, 0.9], [9, 39, 46, 0.9], [9, 54.8, 46, 0.7])),
  fill('wood', box([7, 9, 4, 47], [53, 9, 4, 47])),
  fill('woodLight', box([7, 9, 1.2, 47], [53, 9, 1.2, 47])),
  fill('woodDark', box([10.2, 9, 0.8, 47], [56.2, 9, 0.8, 47])),
  line('woodMid', 0.8, 'M9.2 18V24M9.2 34V37M55 14V18M55 42V49M9 47V50'),
  // Cimasa e zoccolo
  fill('woodMid', box([4, 4, 56, 5.4], [5, 56.4, 54, 3.6])),
  fill('woodLight', box([4, 4, 56, 1.3], [5, 56.4, 54, 1])),
  fill('woodDark', box([4, 8.4, 56, 1])),
  fill('goldMid', 'M26 9L28 5.4H36L38 9L32 11.4Z'),
  fill('goldLight', 'M28 5.4H36L35.6 6.4H28.4L27 9H26Z'),
  // Edera che scende dalla cimasa
  line('leafDark', 1.2, 'M50 8L52 14L50.6 20L52.6 27L51.4 32'),
  fill('leaf', 'M52 14L55.6 12.6L54.6 16.4ZM50.8 19L47.4 17.6L48.4 21.4ZM52.4 26L56 25L54.6 28.6ZM51.6 31L48.6 32L51.4 34.6ZM49.6 9L46.4 10.6L49.4 12.6Z'),
  fill('leafMid', 'M52 14L55.6 12.6L54 14.6L54.6 16.4ZM50.8 19L48.6 19.4L48.4 21.4ZM52.4 26L56 25L54.6 28.6L54 26.6Z'),
]);

const CASE = 'M8 56L8 18L14 11L22 7L42 7L50 11L56 18L56 56Z';

/** Reliquie: teca d'oro, e un posto vuoto col cartellino. Nessuno sa niente */
const RELICS: Art = art([
  outline(CASE, box([4, 54, 56, 6], [5, 16, 5, 40], [54, 16, 5, 40]), 'M24 8L27 3.4L32 2L37 3.4L40 8Z', both(gon(7.4, 13, 2.6))),
  fill('manaDark', CASE),
  fill('night', 'M12 53V19L17 14L24 11H40L47 14L52 19V53Z'),
  // Raggi di luce dietro la corona
  fill('manaMid', 'M32 24L20 12.6L26 11ZM32 24L30 11H35ZM32 24L40 11L45.6 13ZM32 24L12 23V18.6ZM32 24L52 18.6V23Z', 0.75),
  // Corona sul cuscino
  fill('void', 'M20 29L22 24L22 14.6L26.6 18L32 12.4L37.4 18L42 14.6L42 24L44 29Z'),
  fill('goldMid', 'M23.4 24L23.4 16.4L27.2 19.4L32 15L36.8 19.4L40.6 16.4V24Z'),
  fill('gold', 'M23.4 24L23.4 16.4L27.2 19.4L32 15L32 24Z'),
  fill('goldLight', 'M23.4 24L23.4 16.4L24.6 17.4V24ZM32 15L29.4 17.8L29.8 20L32 17ZM23.4 21.4H40.6V22.4H23.4Z'),
  fill('goldDark', box([23.4, 23.2, 17.2, 1])),
  fill('blood', gon(32, 19.4, 1.7)),
  fill('sky', gon(26.8, 21.8, 1.1) + gon(37.2, 21.8, 1.1)),
  fill('white', gon(31.5, 18.9, 0.6) + gon(23.4, 15.8, 1) + gon(32, 14.6, 1.1) + gon(40.6, 15.8, 1)),
  fill('bloodMid', 'M20.6 29L22.4 25L41.6 25L43.4 29Z'),
  fill('blood', 'M20.6 29L22.4 25L36 25L30 27Z'),
  fill('gold', gon(21, 28.4, 1) + gon(43, 28.4, 1)),
  // Ripiano di cristallo, sopra
  fill('goldMid', box([11, 29.4, 42, 2.4])),
  fill('goldLight', box([11, 29.4, 42, 0.8])),
  // Uovo di drago, nel suo nido d'oro
  fill('void', 'M20 33L24.4 36L26 41L25.4 46H14.6L14 41L15.6 36Z'),
  fill('leafMid', 'M20 34.4L23.4 37L24.6 41L23.6 45H16.4L15.4 41L16.6 37Z'),
  fill('leaf', 'M20 34.4L16.6 37L15.4 41L16.4 45H18L19.6 40L22 37Z'),
  line('leafDark', 0.7, 'M17 40L18.4 41.2L19.8 40M20.4 40L21.8 41.2L23.2 40M18.6 37.4L20 38.6L21.4 37.4M18.4 43L19.8 44.2L21.2 43'),
  line('goldLight', 0.8, 'M21.6 35.6L20.8 37.2L22.4 38.2L21.6 39.6'),
  fill('goldMid', 'M14.6 45L16 43.6L24 43.6L25.4 45L23.6 47.6H16.4Z'),
  // Calice
  fill('void', 'M28 33.4H38L37.4 38.6L34.6 41.4V44L37.4 48H28.6L31.4 44V41.4L28.6 38.6Z'),
  fill('goldMid', 'M29.2 34.6H36.8L36.2 38L33.6 40.6V44.4L35.8 47H30.2L32.4 44.4V40.6L29.8 38Z'),
  fill('goldLight', 'M29.2 34.6H32L31.6 38.4L32.4 40.6L29.8 38Z'),
  fill('mana', 'M30 34.6H36V35.6H30Z'),
  fill('blood', gon(33, 37.8, 1)),
  // Il posto vuoto: supporto, polvere, cartellino
  fill('void', 'M40 47.6L42 43.4H48.4L50.4 47.6Z'),
  fill('bloodMid', 'M41.4 47L42.8 44.4H47.6L49 47Z'),
  line('steel', 0.7, 'M43 42.6V41M43 39.4V37.6M43.6 36L45.2 34.4M46.8 36L47.4 37.6M47.4 39.4V41'),
  // Spada distesa sul fondo
  fill('goldMid', box([11, 47.6, 42, 1.6])),
  fill('goldLight', box([11, 47.6, 42, 0.6])),
  fill('steel', 'M22 50.4H46L49.4 51.6L46 52.8H22Z'),
  fill('white', 'M22 50.4H46L49.4 51.6H22Z'),
  fill('gold', 'M20.4 49.4H22.4V53.6H20.4ZM15 50.8H20.4V52.4H15Z'),
  fill('blood', gon(14.8, 51.6, 1.2)),
  // Cartellino pendente
  fill('white', 'M43 49.4L48.6 49L48.8 51.6L43.2 52Z'),
  line('void', 0.6, 'M44.2 50.4L47.6 50.2M44.4 51.2L46.2 51'),
  // Vetro
  fill('white', 'M12.6 38L30 11.4H34L12.6 45ZM40 47L51.6 28V33L43 47Z', 0.14),
  // Montanti d'oro
  fill('goldMid', both('M5.4 16L10 16L10 54L5.4 54Z')),
  fill('goldLight', box([5.4, 16, 1.3, 38], [54, 16, 1.3, 38])),
  fill('goldDark', box([9, 16, 1, 38], [57.6, 16, 1, 38])),
  line('goldDark', 0.8, both('M5.8 26L9.6 23M5.8 32L9.6 29M5.8 38L9.6 35M5.8 44L9.6 41M5.8 50L9.6 47')),
  // Arco e fregio
  line('void', 5, 'M9.4 17L15 11.6L23 8.6L41 8.6L49 11.6L54.6 17'),
  line('goldMid', 3, 'M9.4 17L15 11.6L23 8.6L41 8.6L49 11.6L54.6 17'),
  line('goldLight', 1, 'M9 16.4L14.8 10.8L23 7.8H40'),
  fill('gold', both(gon(7.4, 13.4, 2.4))),
  fill('goldLight', gon(6.7, 12.7, 1) + gon(55.9, 12.7, 1)),
  fill('void', 'M23 9.6L26 3.4L32 1.8L38 3.4L41 9.6L32 13Z'),
  fill('goldMid', 'M24.8 8.8L27 4.6L32 3.2L37 4.6L39.2 8.8L32 11.4Z'),
  fill('goldLight', 'M24.8 8.8L27 4.6L32 3.2V4.6L28 5.8L26 9.2Z'),
  fill('skyMid', 'M32 4.6L34.8 7.2L32 10L29.2 7.2Z'),
  fill('skyLight', 'M32 4.6L29.2 7.2L32 7.6Z'),
  // Base col cassetto e la serratura forzata
  fill('goldMid', box([4, 54, 56, 6])),
  fill('goldLight', box([4, 54, 56, 1.2])),
  fill('goldDark', box([4, 58.8, 56, 1.2], [12, 56, 14, 2.2], [38, 56, 14, 2.2])),
  fill('void', gon(32, 57, 2.2)),
  fill('goldLight', gon(32, 56.8, 1.5)),
  line('void', 0.8, 'M32 56.4V57.8M34.6 55.6L36.4 56.8L35.6 58.2'),
]);

export const SHELF_ART = { 'decor:bookcase': BOOKCASE, 'decor:potions': POTIONS, 'decor:relics': RELICS };
