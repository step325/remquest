/** L'uovo di drago: da chiuso qualcuno bussa da dentro, da aperto e' affamato. */

import { art, type Shape } from './art';
import type { ChestArt } from './goods_chests';
import { disc, fill, line, outline } from './props_base';
import { coins, dots } from './props_chest';

const NEST = 'M3 50L8 45L14 47L22 44H42L50 47L56 45L61 50L58 60H6Z';
const EGG = 'M32 4Q42 5 48 19Q53 31 50 42Q46 53 32 54Q18 53 14 42Q11 31 16 19Q22 5 32 4Z';

/** Il nido: rami, brace e la dote */
const nest: readonly Shape[] = [
  outline(NEST, 3.4),
  fill(NEST, 'woodMid'),
  fill('M3 50L8 45L14 47L22 46L20 52L8 58H6Z', 'wood'),
  fill('M61 50L56 45L50 47L46 52L48 60H58Z', 'woodDark'),
  line('M5 52L24 49.6M7 57.6L29 53M20 58.6L45 51M36 58L59 51.6M40 49.4L56 47.6', 'void', 3),
  line('M5 52L24 49.6M7 57.6L29 53M20 58.6L45 51', 'woodLight', 1.7),
  line('M36 58L59 51.6M40 49.4L56 47.6', 'wood', 1.7),
  line('M4 49L1.8 45.6M59 49L62.4 46.4M9 46L8 42M55 46.4L57 42.6', 'void', 3.4),
  line('M4 49L1.8 45.6M59 49L62.4 46.4M9 46L8 42M55 46.4L57 42.6', 'wood', 1.5),
  line('M12 55L15 54.2M30 56.2L34 55M46 55.6L49 54.6', 'woodDark', 1),
  ...coins([[11, 56.4], [18, 57.4], [53, 56.4]]),
  // Un osso: la mamma cucina
  line('M37 57.4L46 58', 'void', 5.4),
  line('M37 57.4L46 58', 'bone', 2.2),
  dots([[36.6, 56.2], [36.4, 58.6], [46.6, 56.8], [46.4, 59.2]], 'boneLight', 2.4),
  outline('M25 57L28 53.4L31 57L28 60.4Z', 2),
  fill('M25 57L28 53.4L31 57L28 60.4Z', 'sky'),
  fill('M25 57L28 53.4V60.4Z', 'skyLight'),
];

/** Una fila di squame a scudo; l'ultima riga copre quella sopra */
const scales = (points: readonly (readonly [number, number])[], s: number): string =>
  points.map(([x, y]) => `M${x - s} ${y}Q${x} ${y - 2} ${x + s} ${y}Q${x + s} ${y + s} ${x} ${y + s * 1.6}Q${x - s} ${y + s} ${x - s} ${y}Z`)
    .join('').replace(/-?\d+\.\d+/g, (n) => `${Math.round(Number(n) * 10) / 10}`);

const LIT = [[24, 14], [20, 22], [28, 22], [17.6, 30.6], [24.6, 30.6], [20, 39.4]] as const;
const MID = [[32, 13], [36, 21.6], [32, 30.6], [28, 39.4], [36, 39.4]] as const;
const DIM = [[40, 14.6], [43.6, 22.4], [39.6, 30.6], [46.4, 30.6], [43.6, 39.4]] as const;

const shell: readonly Shape[] = [
  fill(EGG, 'bloodMid'),
  fill('M32 4Q42 5 48 19Q53 31 50 42Q46 53 32 54Q44 44 44 28Q43 11 32 4Z', 'bloodDark'),
  fill('M32 4Q24 11 22 24Q20 40 28 53.4Q17 50 14 42Q11 31 16 19Q22 5 32 4Z', 'blood'),
  line(scales([...LIT, ...MID, ...DIM], 3.6), 'void', 1.6),
  fill(scales(LIT, 3.2), 'bloodLight'),
  fill(scales(MID, 3.2), 'blood'),
  fill(scales(DIM, 3.2), 'bloodMid'),
  line('M21.6 14.4L25.6 13.6M17.6 22.4L21.6 21.6M25.6 22.4L29.6 21.6M15.4 31L18.6 30M22.4 31L26 30', 'white', 1),
  line('M34 21L37.4 21.4M30 30L33.6 30.4M30 12.4L33.4 12.8M34 39L37.4 39.2', 'bloodLight', 1),
];

const closed = art([
  outline(EGG + NEST),
  ...shell,
  // Punta e fascia d'oro: chi l'ha rubato l'aveva gia' montato
  fill('M32 4Q38 4.8 42 10.4Q32 7 22 10.4Q26 4.8 32 4Z', 'goldMid'),
  fill('M32 4Q28 6 26.4 8.8L22 10.4Q26 4.8 32 4Z', 'goldLight'),
  line('M22.4 10.6Q32 7.4 41.6 10.6', 'goldDark', 1.2),
  line('M16 19Q22 6.4 31 5.2', 'white', 1.3),
  outline('M32 5.4L34.8 8.4L32 11.8L29.2 8.4Z', 1.8),
  fill('M32 5.4L34.8 8.4L32 11.8L29.2 8.4Z', 'leaf'),
  fill('M32 5.4V11.8L29.2 8.4Z', 'leafLight'),
  // Crepa, luce, e l'occhio che controlla se e' gia' domani
  fill('M12.6 34L18 31L22 35L26 28.6L31 33L35.6 26L40 32.6L45 28L51 33L50.6 38L45 35L41 41L36 37L31 43.6L26 38L21.6 42.6L17 38L13 40Z', 'void'),
  fill('M13.4 35.6L18 33L22.2 37L26.4 31L31 35.4L35.6 28.8L40 35L45 30.6L50.4 34.6L50 36L45 33L40.6 38.6L36 34.4L31 41L26 35.6L21.6 40.4L17.4 35.8L13.4 38Z', 'flame'),
  line('M14 36.8L18 34.4L22 38.6L26.4 33.4L31 38L35.8 31.6L40.4 36.6L45 32L49.8 35.2', 'goldLight', 1.2),
  outline(disc(31, 35.6, 5.4), 1.6),
  fill(disc(31, 35.6, 5), 'leafDark'),
  fill(disc(31, 35.6, 4), 'gold'),
  fill('M31 31.4L32.8 35.6L31 39.8L29.2 35.6Z', 'void'),
  fill(disc(29.4, 34, 1.2), 'white'),
  line('M26 32.6Q31 28.8 36 32.6', 'leafMid', 2),
  // Un'unghia dal lato
  outline('M44 34Q48 35 48.4 40Q44.6 39 43 36.6Z', 2),
  fill('M44 34Q48 35 48.4 40Q44.6 39 43 36.6Z', 'boneLight'),
  ...nest,
  // Scaglie saltate via
  outline('M8 38L12 36.6L11.4 41ZM54 34L58.4 35L55 38.4Z', 2.2),
  fill('M8 38L12 36.6L11.4 41ZM54 34L58.4 35L55 38.4Z', 'blood'),
]);

const HEAD = 'M20 19Q21 9.6 31 9Q41 9 43.6 18L49 22Q51.4 26 48 29L38 31.6H27Q19 28 20 19Z';
const HORNS = 'M23 13L17 4L28 9.6ZM38 10L45 3L43 14Z';
const WINGS = 'M20 34L4 20L6 28L2 31L7 34L6 40L18 42ZM44 34L59 19L58 27L62 30L57 33.6L58.6 39.6L46 42Z';
const CAP = 'M21 12Q24 1.6 33 2Q41 3 42.6 11.4L38.6 9L35.4 12.6L31.4 9L27.6 13L24.4 9.8Z';
const LOWER = 'M12 36L17 39.6L21 34.6L26 40L31 35L36 40.4L41 34.6L46 39.6L52 35Q51 48 45 53H19Q12 47 12 36Z';

const dragon: readonly Shape[] = [
  outline(`${WINGS}${HORNS}${HEAD}M24 28H42V46H22Z`, 3.6),
  // Ali ancora spiegazzate
  fill(WINGS, 'leafDark'),
  fill('M20 34L4 20L6 28L2 31L7 34L12 32ZM44 34L59 19L58 27L62 30L57 33.6L52 32Z', 'flame'),
  fill('M20 34L7 34L6 40L18 42ZM44 34L57 33.6L58.6 39.6L46 42Z', 'flameDark'),
  line('M20 35L4.6 21M19 36L3 31M19 38.6L6.8 39.4M44 35L58.4 20.4M45 36L61 30M45 38.6L58 39', 'leafMid', 1.6),
  fill('M24 28H42V46H22Z', 'leafMid'),
  fill('M24 28H29L26 46H22Z', 'leaf'),
  fill('M29 30H39L38 46H28Z', 'boneLight'),
  line('M29 34H38.6M28.6 38H38.4', 'boneDark', 1.1),
  fill(HORNS, 'bone'),
  fill('M23 13L17 4L25.6 11ZM38 10L45 3L41 11Z', 'boneLight'),
  // Testa: sproporzionata, come si conviene
  fill(HEAD, 'leaf'),
  fill('M20 19Q21 9.6 31 9Q26 12 24 19Q23 26 28 31.4L27 31.6Q19 28 20 19Z', 'leafLight'),
  fill('M27 31.6H38L48 29Q51.4 26 49 22Q48 27 38 28.4Q30 29 24.6 27.6Q25 30 27 31.6Z', 'leafMid'),
  line('M28 27.6Q36 30 46.4 26.6', 'leafDark', 1.4),
  fill('M31 28.4L32.4 31L33.8 28.6ZM41 28.2L42.2 30.4L43.4 27.4Z', 'white'),
  line('M46.6 21.8V21.9M43.6 21V21.1', 'leafDark', 1.6),
  dots([[23, 23], [24.4, 25.4], [22.6, 20]], 'leafMid', 1.5),
  fill(`${disc(29, 19.4, 4.2)}${disc(39, 19, 3.4)}`, 'void'),
  fill(`${disc(29.2, 19.8, 3.2)}${disc(39, 19.4, 2.5)}`, 'gold'),
  fill(`${disc(29.8, 19.8, 2.1)}${disc(39.4, 19.4, 1.7)}`, 'void'),
  dots([[28.6, 18], [38.4, 17.8]], 'white', 2),
  dots([[30.8, 21], [40, 20.4]], 'white', 0.9),
];

const open = art([
  outline(LOWER + NEST),
  ...dragon,
  // Mezzo guscio per cappello
  outline(CAP, 3),
  fill(CAP, 'blood'),
  fill('M21 12Q24 1.6 33 2Q27.6 4.6 26.4 11.6L24.4 9.8Z', 'bloodLight'),
  fill('M36 2.8Q41 4 42.6 11.4L38.6 9L37 10.8Q38 6 36 2.8Z', 'bloodDark'),
  line('M28 6.6Q30 8.4 32 6.6M33 5.6Q35 7.4 37 5.6', 'bloodMid', 1.1),
  // Meta' sotto, col bordo spesso del guscio
  outline(LOWER, 3),
  fill(LOWER, 'bloodMid'),
  fill('M12 36L17 39.6L21 34.6L24 38Q20 44 24 53H19Q12 47 12 36Z', 'blood'),
  fill('M52 35Q51 48 45 53H37Q44 46 43.4 36.8L46 39.6Z', 'bloodDark'),
  line('M12.6 36.6L17 40L21 35.2L26 40.6L31 35.6L36 41L41 35.2L46 40.2L51.4 35.8', 'boneLight', 1.7),
  line(scales([[17.6, 43.6], [24.6, 45], [32, 45.4], [39.4, 45], [46, 43.6]], 3.2), 'void', 1.4),
  fill(scales([[17.6, 43.6], [24.6, 45]], 2.8), 'bloodLight'),
  fill(scales([[32, 45.4], [39.4, 45]], 2.8), 'blood'),
  // Le zampine stringono la prima moneta della vita
  ...coins([[31.6, 37]]),
  outline('M24.4 36L28.6 38.4M38.8 36L34.8 38.4', 4.6),
  line('M24.4 36L28.6 38.4', 'leaf', 2.6),
  line('M38.8 36L34.8 38.4', 'leafMid', 2.6),
  dots([[29.6, 37.4], [29.8, 39.4], [33.8, 37.4], [33.6, 39.4]], 'boneLight', 1.1),
  ...nest,
  // Il primo sbuffo: piu' fumo che fuoco
  outline('M54 21L58 14.6L59 18L62.4 17.6L60 23.4L56 24.4Z', 2.2),
  fill('M54 21L58 14.6L59 18L62.4 17.6L60 23.4L56 24.4Z', 'flame'),
  fill('M55.6 21.4L58 18.4L59 21L57.4 23Z', 'goldLight'),
  dots([[52.6, 15], [55, 11.4]], 'steelLight', 2.6),
  dots([[52.2, 14.6], [54.6, 11]], 'white', 1),
]);

export const DRAGON_EGG: ChestArt = { closed, open };
