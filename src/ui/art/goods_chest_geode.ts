/** Il geode: un sasso qualunque da chiuso, una cattedrale viola da aperto. */

import { art, type Shape } from './art';
import type { ChestArt } from './goods_chests';
import { fill, line, outline } from './props_base';
import { dots } from './props_chest';

const ROCK = 'M4 40L7 26L15 15L27 9.6L41 10L52 17L59 29L60 42L55 53L44 60H18L8 53Z';

/** Un cristallo a punta: faccia in luce, faccia in ombra, filo bianco */
const shard = (x: number, y: number, tip: readonly [number, number], w: number): string =>
  `M${x - w} ${y}L${tip[0] - w * 0.7} ${tip[1] + w * 1.5}L${tip[0]} ${tip[1]}L${tip[0] + w * 0.8} ${tip[1] + w * 1.8}L${x + w} ${y}Z`
    .replace(/-?\d+\.\d+/g, (n) => `${Math.round(Number(n) * 10) / 10}`);

/** Le punte che escono di fianco alla crepa */
const SPURS =
  'M31 31L22 27L18 19L26.6 22L33 28ZM42 40L50 37.6L54 29L45.6 31.6L40 37ZM34 48L25.6 45L21 38L29.6 40.4L35 45ZM42 54L48.6 53L52 48L46 47.6L41 51.4Z';

const closed = art([
  outline(ROCK),
  fill(ROCK, 'steelMid'),
  // Sfaccettature, dalla piu' in luce alla piu' in ombra
  fill('M7 26L15 15L27 9.6L30 19L18 27L6 33Z', 'steelLight'),
  fill('M27 9.6L41 10L46 18L30 19Z', 'steel'),
  fill('M4 40L6 33L18 27L22 40L10 47Z', 'steel'),
  fill('M46 18L52 17L59 29L60 42L51 36Z', 'steelMid'),
  fill('M41 10L52 17L46 18Z', 'steelMid'),
  fill('M60 42L55 53L44 60H34L42 50L51 36Z', 'steelDark'),
  fill('M8 53L10 47L22 40L28 52L30 60H18Z', 'steelMid'),
  fill('M10 47L22 40L28 52L20 54Z', 'steelDark', 0.5),
  line('M15 16.4L26.6 11L39.6 11.4M6 34L8.4 27', 'white', 1.3),
  line('M30 19L18 27L22 40M46 18L51 36L42 50M18 27L6 33M22 40L10 47', 'steelDark', 1.2),
  // Strati, buchi, un fossile di chi c'era prima
  line('M10 24L15 20M12 28L17 24M54 32L57 36M53 41L56 45M46 55L51 51', 'steelDark', 1),
  dots([[22, 16], [34, 14], [13, 38], [49, 25], [54, 48], [15, 55], [24, 57]], 'steelDark', 2),
  dots([[22.5, 16.6], [34.5, 14.6], [13.5, 38.6], [49.5, 25.6]], 'steelLight', 0.9),
  line('M17.4 49Q13 49 13 45.4Q13.4 42 17 42.4Q19.8 43.4 18.8 46Q17 47.6 15.8 45.8', 'void', 2.6),
  line('M17.4 49Q13 49 13 45.4Q13.4 42 17 42.4Q19.8 43.4 18.8 46Q17 47.6 15.8 45.8', 'bone', 1.3),
  // La crepa, con la luce che filtra
  fill('M34 9.6L30 17L35 23L28.6 30L35.6 37L31 44L37 51L33 60H42L44 51L39.6 44.6L43.4 37L37.4 30.4L42 23L37 17L39 10Z', 'void'),
  fill('M35.6 10L32.4 17L37.4 23L31.4 30L38 37L33.6 44L39.4 51L36 60H40L42 51L37.6 44.4L41.4 37L35.2 30.2L39.8 23L35 17L37.4 10Z', 'manaMid'),
  fill('M36.4 12L34 17L38.6 23L33.4 30L39.6 37L35.6 44L40.6 51L38 60H39L41.2 51L36.4 44.2L40.4 37L34.4 30L39.2 23L34.6 17Z', 'manaLight'),
  // Crepe minori: le prossime
  line('M31 17.4L25 14.6M43.6 24L48 21.6L47.6 27M30.6 44.4L27 48L28.6 53M44.4 51L49 55', 'void', 1.3),
  line('M7.6 43L10 41.4M11 31L15.6 29.4M38 54L36.6 57M24.6 33L26 36.4M55.4 36.6L56 40', 'steelDark', 1.1),
  // Qualche punta non ha aspettato
  outline(SPURS, 2.8),
  fill(SPURS, 'manaMid'),
  fill('M18 19L26.6 22L33 28L31 28.6L24 24.4ZM54 29L45.6 31.6L40 37L42 37.6L49 33.4ZM21 38L29.6 40.4L35 45L33 45.6L26 42.4ZM52 48L46 47.6L41 51.4L43 52.4L47.6 49.4Z', 'manaLight'),
  line('M20.6 21L25 23M51.6 31L47 33', 'white', 1.1),
  // Muschio e una chiocciola che ci vive sopra
  fill('M42 10.4L52 17L53.6 20Q50 19 48.6 21.6Q46.6 18.4 44 19Q43.6 15 40 14Z', 'void', 0.6),
  fill('M41 10L52 17L53 18.8Q49.6 17.6 48 20Q46.6 16.8 44.4 17.4Q43.6 13.4 40 12.6Z', 'leafMid'),
  dots([[43, 12.8], [46, 14.8], [49, 16.6]], 'leaf', 1.5),
  outline('M46 13.4H56.4L58.4 9.4M50 13Q47 9 50.4 6.4Q55 5.4 55.6 9.6Q55.4 12.4 53 13Z', 2.8),
  line('M46.4 13.6H56L57.4 11M57.6 10.6L57 7.6M58 10.6L59.6 8.4', 'boneLight', 1.6),
  fill('M50 13Q47 9 50.4 6.4Q55 5.4 55.6 9.6Q55.4 12.4 53 13Z', 'flame'),
  line('M53.4 11.4Q54.4 8.6 52 8Q50 8.4 50.8 10.4', 'flameDark', 1.1),
]);

const BACK = 'M4 34L6 20L14 9L27 4L42 4.6L54 11L60 23L59.6 35L52 40H11Z';
const FRONT = 'M4 36L12 40L21 37.6L32 41L43 37.6L52 40L60 36L59 48L53 56L43 60H20L9 56L5 48Z';

/** L'agata: un anello per ogni milione di anni di pazienza */
const rings: readonly Shape[] = [
  fill('M8.4 33L10 21.4L17 12.4L28 8.2L41 8.6L51 14L55.8 24L55.4 34L50 38H13Z', 'bone'),
  fill('M11 33L12.4 22.6L18.6 14.8L28.6 10.8L40.4 11.2L49 16L53.2 25L52.6 34L48 38H15Z', 'flame'),
  fill('M12.8 33L14.2 23.4L19.8 16.4L29 12.6L40 13L47.8 17.4L51.4 25.6L50.8 34L47 38H16Z', 'boneLight'),
  fill('M14.8 33L16.2 24.2L21 18L29.6 14.6L39.4 15L46.4 18.8L49.4 26.2L48.8 34L46 38H18Z', 'manaMid'),
  fill('M16.8 33L18 25L22.4 19.6L30.2 16.4L38.8 16.8L45 20.2L47.6 26.8L47 34L45 38H19Z', 'manaDark'),
];

const TALL = [
  shard(21, 42, [17.6, 25], 3.4), shard(43, 42, [46.6, 24.6], 3.4), shard(27.6, 42, [26, 18], 3.6),
  shard(37.4, 42, [38.6, 16.6], 3.6), shard(32, 43, [32, 10.6], 4.2),
];

const open = art([
  outline(BACK + FRONT),
  fill(BACK, 'steelMid'),
  fill('M4 34L6 20L14 9L27 4L42 4.6L38 8L20 10L9 22L8 35Z', 'steelLight'),
  fill('M54 11L60 23L59.6 35L52 40L55.6 30L52 16L42 7L42 4.6Z', 'steelDark'),
  dots([[10, 18], [19, 8.6], [47, 9.6], [57, 25]], 'steelDark', 1.8),
  ...rings,
  line('M12 24L18 15.6L28.6 11.4', 'white', 1.1),
  // Il fondo della cavita', tappezzato di punte lontane
  fill('M19 36L20 28L22.6 32L23 22L26 28L29 18L32 25L35.6 17.6L38 26L42 21L43 31L46 27L46 38H19Z', 'manaMid'),
  line('M20.6 30L21.4 34M29.4 20L30.4 26M36 20L36.6 25M42.2 24L42.6 30', 'mana', 1.2),
  // I cristalli grandi
  ...TALL.flatMap((d) => [outline(d, 2.8), fill(d, 'mana')]),
  fill('M32 10.6L28.9 16.9L27.8 43H31ZM26 18L23.5 23.4L24 42H26.6ZM38.6 16.6L36 22L33.8 42H36.8ZM17.6 25L15.2 30.1L17.6 42H20ZM46.6 24.6L44.2 29.7L39.6 42H42.4Z', 'manaLight'),
  fill('M32 10.6L35.4 18.2L36.2 43H33.4ZM26 18L28.9 24.5L31.2 42H28.8ZM38.6 16.6L41.5 23.1L41 42H39ZM46.6 24.6L49.3 30.7L46.4 42H44.4Z', 'manaMid'),
  line('M30.4 18.6L29.6 32M24.8 24.6L25 34M37 23.4L35.8 32M16.8 30.8L18.4 37M45.4 30.6L43 37', 'white', 1.2),
  // Un moscerino chiuso nel cristallo di mezzo, dal giurassico
  line('M31.4 27L33 28.6M33.4 26.4L31 28.8M32.2 25.6V30', 'manaDark', 1.1),
  // Davanti: due azzurri e uno rosa, che non c'entrano ma stanno bene
  ...[shard(23.6, 44, [22, 32.6], 2.8), shard(40.6, 44, [42.6, 31.6], 2.8)].flatMap((d) => [outline(d, 2.6), fill(d, 'sky')]),
  outline(shard(32, 45, [31.4, 34], 2.8), 2.6),
  fill(shard(32, 45, [31.4, 34], 2.8), 'bloodLight'),
  line('M21.4 36.6L21.8 42M41.8 35.6L39.6 42M30.6 38V43', 'white', 1.2),
  fill('M22 32.6L24.2 37.6L26.4 44H24ZM42.6 31.6L44.8 36.6L43.4 44H41Z', 'skyMid'),
  // Il guscio davanti, spezzato di netto
  outline(FRONT, 2.6),
  fill(FRONT, 'steelMid'),
  fill('M4 36L12 40L21 37.6L32 41L43 37.6L52 40L60 36L59.4 41L52 44L43 41.6L32 45L21 41.6L12 44L4.6 41Z', 'bone'),
  fill('M4.4 39L12 42.6L21 40.2L32 43.6L43 40.2L52 42.6L59.8 39L59.4 41L52 44L43 41.6L32 45L21 41.6L12 44L4.6 41Z', 'flame'),
  line('M5 37.2L12 40.8L21 38.4L31.6 41.6', 'white', 1),
  fill('M4.6 41L12 44L21 41.6L25 50L20 60L9 56L5 48Z', 'steel'),
  fill('M4.6 41L12 44L16 43L12 50L6 50L5 48Z', 'steelLight'),
  fill('M59.4 41L52 44L43 41.6L45 51L43 60L53 56L59 48Z', 'steelDark'),
  line('M21 42.4L25 50L20 59M43 42.4L45 51L43 59M12 44.6L14 52M32 46L33 53', 'steelDark', 1.1),
  dots([[29, 52], [37, 49], [17, 53], [51, 50], [35, 57]], 'steelDark', 1.9),
  dots([[29.5, 52.5], [37.5, 49.5], [17.5, 53.5]], 'steelLight', 0.8),
  // La chiocciola si e' solo spostata un po' piu' giu'
  fill('M46 57.4L46 53L49.6 48.6L54.4 46.6L57.4 47.6L56 52L52.6 56Z', 'leafMid'),
  dots([[48, 54], [50.6, 50.6], [54, 52.6], [55.4, 48.8]], 'leaf', 1.4),
  outline('M46 52.6L55 47.6L55.4 43.6M47.6 50Q44.4 47.4 46.6 44.4Q50 42.4 52 46Q52 48 50.6 49.2Z', 2.6),
  line('M46.2 52.6L54.8 47.8L55 45M54.6 45L53.6 42.6M55.2 45L56.8 43', 'boneLight', 1.4),
  fill('M47.6 50.4Q44.4 47.4 46.6 44.4Q50 42.4 52 46Q52 48 50.6 49Z', 'flame'),
  line('M50 48Q50.4 45.4 48.4 45.6Q47 46.4 48 47.8', 'flameDark', 1),
  line('M8.6 46L13 47.4M9 51L12 52M27 47L31 49.4M36 53L40 55.6', 'steelDark', 1),
  // Schegge cadute
  outline('M3 60L6 53.6L10 60ZM50 60L53 55L57 57L58 60Z', 2.6),
  fill('M3 60L6 53.6L10 60Z', 'mana'),
  fill('M3 60L6 53.6L6.4 60Z', 'manaLight'),
  fill('M50 60L53 55L57 57L58 60Z', 'sky'),
  fill('M50 60L53 55L54 60Z', 'skyLight'),
]);

export const GEODE: ChestArt = { closed, open };
