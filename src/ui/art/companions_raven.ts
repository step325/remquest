import type { Shape } from './art';
import { type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

/** Testa attorno all'origine, becco a destra; dietro, le piume arruffate della nuca */
const SKULL =
  'M-15 1Q-16 -13 -2 -14Q12 -14.4 14.6 -3Q16 6 11 11L6 14.6L2.6 12L-1.6 16L-5.4 12L-10.4 14.4L-11.4 9.4L-18.6 10L-15.6 5.4L-20.6 3Z';
const BEAK_UP = 'M2.6 1Q8 -5.4 15 -3.4Q24 -1.4 26.4 7.6L23.6 6.6Q14 6.6 5 6.6Z';
const BEAK_LOW = 'M5 6.4L22 6.6Q17 11 9.4 10.6Z';
const TUFT = 'M-9 -11L-14.4 -17.4L-6.6 -14.4L-6.4 -20L-1 -14.4L3.6 -18L4 -12Z';

const HEAD: readonly Shape[] = [
  outline(SKULL, TUFT),
  fill('steelMid', TUFT),
  fill('night', 'M-6.6 -14.4L-6.4 -20L-1 -14.4L-3 -12ZM3.6 -18L4 -12L0.6 -13Z'),
  fill('steelMid', SKULL),
  fill('steelDark', 'M9 -11Q13.6 -8.4 14.6 -3Q16 6 11 11L6 14.6L2.6 12L-1.6 16L-5.4 12L-10.4 14.4L-11.4 9.4L-18.6 10L-15.6 5.4Q-6 8.4 2 5Q11 0 9 -11Z'),
  fill('steel', 'M-14 -1Q-14 -11.6 -2.6 -12.8Q3 -13 6 -11.6Q-4 -11 -8.6 -5.4Q-12 -1.4 -12 4L-15.4 3Z'),
  fill('mana', 'M-10.6 -7.6Q-7.4 -11.4 -1.4 -11.8Q-6 -9.8 -8.8 -5.8Z'),
  line('night', 1.2, 'M-14.6 5.6L-9.6 5L-11 8.6M-9 11.6L-5.6 8.4L-5 11.4M-1.4 13L1 9.4L3 11.6'),
  line('steel', 0.9, 'M-13.6 8L-10.6 7.6M-8.4 12L-6.6 10.6M-1 14L0.6 12.2'),
];
const BILL: readonly Shape[] = [
  outline(BEAK_UP),
  fill('steelDark', BEAK_UP),
  fill('steel', 'M4 1Q8.6 -4 15 -2.2Q21.6 -0.4 24.4 4.4Q18 0.6 12 0.8Q8 0.8 4.6 3.4Z'),
  fill('steelLight', 'M8 -1.6Q11 -3 14.6 -2Q17.6 -1.2 19.6 0.4Q14 -1 8 -0.2Z'),
  line('void', 1.1, 'M10 2.4L12.4 2'),
  line('night', 1, 'M5.6 5.4Q14 4.6 23 5.6'),
];
const LOWER: readonly Shape[] = [
  outline(BEAK_LOW),
  fill('night', BEAK_LOW),
  line('steelMid', 1, 'M9.6 9.4Q15 9.4 18.6 7.8'),
];
/** Occhi chiari, o su un corvo resterebbero due buchi nel buio */
const EYES: readonly Shape[] = [
  fill('void', oval(-5, -2.6, 6.2, 6.8) + oval(9, -5.6, 4.4, 5.6)),
  fill('gold', oval(-5, -2.6, 5, 5.6) + oval(9, -5.6, 3.4, 4.6)),
  fill('goldLight', 'M-9.6 -0.6Q-5 2 -0.4 -0.6Q-1.6 3 -5 3Q-8.6 3 -9.6 -0.6Z'),
  ...openEye(-4, -2.4, 3.6, 4.4),
  ...openEye(9.8, -5.6, 2.5, 3.7),
];

const GEM = 'M0 -6L4.6 -1.6L0 6L-4.6 -1.6Z';
/** Il ciondolo: ha ancora il cartellino di chi lo cercava */
const PENDANT: readonly Shape[] = [
  outline(GEM, oval(0, -8, 1.8, 1.8)),
  fill('goldMid', 'M0 -7.4L6 -1.8L0 7.6L-6 -1.8Z'),
  line('goldLight', 1.1, 'M-5 -2L0 -6.8L1.4 -5.6'),
  fill('blood', GEM),
  fill('bloodLight', 'M0 -6L0 -1.6L-4.6 -1.6Z'),
  fill('bloodMid', 'M4.6 -1.6L0 6L0 -1.6Z'),
  fill('white', 'M-1.2 -4L-1.2 -2.6L-2.8 -2.6Z'),
  line('gold', 1.5, oval(0, -8.6, 1.5, 1.5)),
  outline('M-3.6 -8.6L-6 -10L-10.4 -7.6L-8.4 -3.8L-4.2 -6.2Z'),
  fill('boneLight', 'M-3.6 -8.6L-6 -10L-10.4 -7.6L-8.4 -3.8L-4.2 -6.2Z'),
  line('boneDark', 0.8, 'M-8.6 -6.8L-6 -8.2M-7.8 -5.4L-5.4 -6.8'),
];

const BODY = 'M22 33Q14 41 16 50Q19 57 32 57Q45 57 47.6 48Q49 40 44 33Z';
const FOLD = 'M21 35Q10 39 8 49L3.4 57L10.6 55.6L10 59L17 55.4L18.4 58L25 52Q32 45 30 37Z';
const TAIL = 'M15 46L3 54.6L6 57L4 59.4L15 59L22 55Z';
const CLAWS: readonly Shape[] = [
  ...limb('M28 55L27 58.6M39 55L40 58.6', 2.4, 'steelMid'),
  outline('M21.4 59.4Q22 57 25 57.6Q27 55.6 29 57.6Q32 57 32.4 59.4ZM34.4 59.4Q35 57 38 57.6Q40 55.6 42 57.6Q45 57 45.4 59.4Z'),
  fill('steel', 'M21.4 59.4Q22 57 25 57.6Q27 55.6 29 57.6Q32 57 32.4 59.4ZM34.4 59.4Q35 57 38 57.6Q40 55.6 42 57.6Q45 57 45.4 59.4Z'),
  line('void', 1, 'M25.4 58L25 59.4M29 58L29.2 59.4M38.4 58L38 59.4M42 58L42.2 59.4'),
];
const CHEST: readonly Shape[] = [
  outline(BODY),
  fill('steelDark', BODY),
  fill('night', 'M44 33Q49 40 47.6 48Q45 57 32 57Q25 57 20.6 54.6Q36 54 41 34Z'),
  fill('steelMid', 'M31 38L36 41L41 38L45 41Q45.6 46 43 49L39.6 46L36 50L32.6 46L29 48Z'),
  line('steel', 1, 'M31.4 42.6L33.6 45L36 42.6M38 43.4L40.4 45.6L42.6 43.4M34 48.6L36 50.6L38.4 48.6'),
];
const WING: readonly Shape[] = [
  outline(FOLD),
  fill('steelDark', FOLD),
  fill('steelMid', 'M21 35Q10 39 8 49L6 53L14 47L13 52L20 45.4L20.4 49Q28 43 29 37Z'),
  fill('steel', 'M20 36.8Q12 40 9.6 47Q15 41.6 24 39.4L26 37Z'),
  fill('manaMid', 'M10.6 49L6.6 54.8L10 54ZM16.6 50L12.6 55.4L16.6 53.6ZM23 47.6L19.4 54L24 50.8Z'),
  line('night', 1.1, 'M15.4 48.6L10.6 55M21.4 48.4L17.4 55M12 45.4Q16 42 21 41.6M14.6 47.4Q19 43.6 25 42.6'),
  line('sky', 0.9, 'M11 45Q14 40.4 19 38.6'),
];

/** Il becco si apre girando sul suo angolo, non attorno alla testa */
const hinged = (shapes: readonly Shape[], turn: number): Shape[] =>
  place(place(shapes, { x: -5, y: -6 }), { x: 5, y: 6, turn });

const CHAIN = 'M54.4 31Q51.4 36 53.4 39.4M58 31Q58.6 36 56 39.4';
const idle = pose([
  outline(TAIL),
  fill('night', TAIL),
  line('steelMid', 1.1, 'M5.6 56L14 51M7 58L16 54'),
  ...CLAWS,
  ...CHEST,
  ...WING,
  ...place([...LOWER, ...HEAD, ...EYES], { x: 34, y: 24, sx: 1.08 }),
  line('void', 3.6, CHAIN),
  line('goldMid', 1.6, CHAIN),
  ...place(BILL, { x: 34, y: 24, sx: 1.08 }),
  ...place(PENDANT, { x: 54.8, y: 47.4, turn: 6, sx: 1 }),
]);

const FAN_L = 'M22 42Q12 40 7 32L10 31.6L3.6 24L7.6 24.4L2.6 14L7.4 16L6 6L12 12.6L13.6 7L18 18L25 31Z';
const FAN_R = 'M45 42Q53 40 57 32L54 31.6L60 24L56.4 24.4L61.4 14L56.6 16L58 6L52 12.6L50.4 7L46.6 18L41 31Z';
const FAN_TAIL = 'M26 48L18 57L24 56.4L26 60L32 56L38 60L40 56.4L46 57L40 48Z';

const happy = pose([
  outline(FAN_TAIL),
  fill('steelDark', FAN_TAIL),
  line('steelMid', 1.2, 'M28 50L22 55.6M31 51L28 57M35 51L36.6 57M38 50L42.6 55.6'),
  outline(FAN_L, FAN_R),
  fill('steelMid', FAN_L + FAN_R),
  fill('steelDark', 'M22 40Q14 38 10 32.6L14 32L7 25L12 25.4L5.4 16.4L11 18.6L8 9L14 15.4L18 21L24 32Z'),
  fill('steel', 'M22 35Q17 32 15.4 27L18 27.4L14 20.6L17.4 21.6L24 31ZM45 35Q49 32 50.6 27L48 27.4L52 20.6L49 21.6L43 31Z'),
  fill('manaMid', 'M2.6 14L7.4 16L9.4 20ZM6 6L12 12.6L12.4 17ZM3.6 24L7.6 24.4L11 28ZM61.4 14L56.6 16L54.6 20ZM58 6L52 12.6L51.6 17ZM60 24L56.4 24.4L53 28Z'),
  line('night', 1.1, 'M8.4 26L16 32M7.4 17.6L16 27M9.6 11L17 23M55.6 26L48.6 32M56.6 17.6L49 27M54.4 11L48 23'),
  line('sky', 0.9, 'M14.4 10.4L18.6 20M49.6 10.4L46 19'),
  ...CLAWS,
  ...place(CHEST, { x: 2.6, y: -1.4, sx: 0.94 }),
  ...place(
    [
      ...HEAD,
      ...hinged(LOWER, 20),
      fill('bloodMid', 'M4 4L23 2L17 11L8 11Z'),
      fill('blood', 'M7 8Q13 4 18 7.4L15.6 11.4L9.6 11.4Z'),
      shutEye(-5, -2, 5, -9, 2.7),
      shutEye(7.6, -7.8, 3.2, -6, 2.4),
      ...hinged(BILL, -14),
    ],
    { x: 30, y: 24, sx: 0.88 },
  ),
  line('void', 3.8, 'M23 36Q28 44 34 44.6Q40 44 44 36'),
  line('gold', 1.7, 'M23 36Q28 44 34 44.6Q40 44 44 36'),
  ...place(PENDANT, { x: 34, y: 52, sx: 0.86 }),
]);

const NEST = 'M3 47L10 49L20 47.6L44 47.6L54 49L61 46.6L57 55L50 59L14 59L7 55Z';
const HUDDLE = 'M7 49Q6 35 22 30Q42 27 51 38Q55 44 54 51L10 53Z';
const TWIGS: readonly Shape[] = [
  outline(NEST),
  fill('woodDark', NEST),
  line('woodMid', 2, 'M4.4 48.4L24 53L40 50L57 54M9 56L28 50L52 57.4M14 58L36 54.4L58 49.6'),
  line('wood', 1.4, 'M6 51L20 56.6L38 57M22 50.4L44 55L56 51M30 57.6L46 52'),
  line('woodLight', 0.9, 'M8 50L17 53M26 51.6L36 54M44 51.4L52 50.2M20 57.6L27 56.4'),
];
/** Il resto del bottino, infilato fra i rametti */
const LOOT: readonly Shape[] = [
  ...limb('M12 45.6L17 54', 1.8, 'gold'),
  line('void', 4.4, oval(11, 43.4, 2.4, 2.4)),
  line('gold', 1.8, oval(11, 43.4, 2.4, 2.4)),
  line('gold', 1.6, 'M15 52.6L12.6 54'),
  outline(oval(26, 54.4, 3.2, 3.2)),
  fill('goldMid', oval(26, 54.4, 3.6, 3.6)),
  fill('goldLight', oval(25.4, 53.8, 2.4, 2.4)),
];

const asleep = pose([
  outline(HUDDLE),
  fill('steelMid', HUDDLE),
  fill('steelDark', 'M9 47Q14 39 24 38L50 40L54 51L10 53Z'),
  line('steel', 1.5, 'M10 42Q13 34.6 22 32.4'),
  ...place([...LOWER, ...HEAD, ...BILL, shutEye(-5, -1, 5, 5.4, 2.4)], { x: 39, y: 34, turn: 11, sx: 0.94 }),
  ...place(WING, { x: 3.4, y: 18.6, sx: 0.86, sy: 0.6 }),
  ...TWIGS,
  ...LOOT,
  line('void', 3.6, 'M40 49Q41 52 43.6 52.4M48.6 49Q48 52 45.6 52.4'),
  line('goldMid', 1.6, 'M40 49Q41 52 43.6 52.4M48.6 49Q48 52 45.6 52.4'),
  ...place(PENDANT, { x: 44.6, y: 56, turn: -10, sx: 0.62 }),
]);

export const RAVEN: Poses = { idle, asleep, happy };
