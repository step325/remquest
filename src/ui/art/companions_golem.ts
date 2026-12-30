import type { Shape } from './art';
import { type Poses, fill, line, outline, oval, place, pose } from './companions_kit';

const BLOCK = 'M12 16L18 9L43 8L51 14L53 33L47 40L18 40L11 33Z';
const MOSS = 'M15 15L18 8L24 5L30 6.5L35 4L42 6L48 11L46 16L42 13L39 19L34 14L29 16L25 21L21 15L17 19Z';

const HEAD: readonly Shape[] = [
  outline(BLOCK, MOSS),
  fill('steel', BLOCK),
  fill('steelLight', 'M12 16L18 9L43 8L38 13L20 14L16 20L15.5 34L11 33Z'),
  fill('steelMid', 'M51 14L53 33L47 40L18 40L14.5 36L43 34.5L46 16Z'),
  line('steelDark', 1.4, 'M16 28L20 31L19 35M50.5 33L47.5 35L48 38'),
  fill('leafMid', MOSS),
  fill('leaf', 'M15 15L18 8L24 5L30 6.5L35 4L42 6L38 9L33 8.6L29 12L24 10L20 12Z'),
  line('leafLight', 1.8, 'M22 7.8L24 7.2M34 6.4L36 6.6'),
];
const SOCKETS = fill('void', 'M19 21L31 22L31 32L20 32ZM37 22L48 21L47.4 32L37 32Z');
const GLOW: readonly Shape[] = [
  fill('sky', 'M22.6 23.6L30 24L30 30.4L22.8 30.4ZM39.6 24L46.6 23.6L46 30.4L39.6 30.4Z'),
  fill('white', 'M23.6 24.6L26.4 24.6L26.4 27.4L23.6 27.4ZM40.6 24.6L43 24.6L43 27.4L40.6 27.4Z'),
];

const CHEST = 'M20 39L45 39L47 51L18 51Z';
const TRUNK: readonly Shape[] = [
  fill('steelMid', CHEST),
  fill('steel', 'M20 39L36 39L34 50L18 51Z'),
  fill('sky', 'M32.5 42L36 45L32.5 48.6L29 45Z'),
  fill('white', 'M32.5 43.4L34 45L32.5 45.4L31 45Z'),
];
const LEGS = 'M17 51L29 51L30 58L16 58ZM36 51L48 51L49 58L35 58Z';
const LEG_ART: readonly Shape[] = [
  fill('steel', LEGS),
  fill('steelMid', 'M26 51L29 51L30 58L18 58L26 56ZM45 51L48 51L49 58L37 58L45 56Z'),
];

/** Pugno: un sasso squadrato, centrato sull'origine */
const ROCK = 'M-6 -4L-2 -7L5 -6L7 0L5 6L-4 6L-7 2Z';
const FIST: readonly Shape[] = [
  outline(ROCK),
  fill('steel', ROCK),
  fill('steelLight', 'M-6 -4L-2 -7L5 -6L0 -3L-4 2L-7 2Z'),
  fill('steelMid', 'M7 0L5 6L-4 6L-5 4L3 2L5 -5Z'),
];

const arm = (d: string): Shape[] => [line('void', 10, d), line('steelMid', 6, d)];

const idle = pose([
  ...arm('M46 43L54 48'),
  ...arm('M19 43L7 38L8 28'),
  outline(CHEST, LEGS),
  ...LEG_ART,
  ...TRUNK,
  ...HEAD,
  SOCKETS,
  ...GLOW,
  line('void', 1.8, 'M31 36L38 35.4'),
  ...place(FIST, { x: 9, y: 23, turn: 20, sx: 0.9 }),
  ...place(FIST, { x: 54, y: 50 }),
]);

const FLAT = 'M15 50L28 49L30 58L12 58ZM37 49L50 50L53 58L35 58Z';

const asleep = pose([
  outline(CHEST, FLAT),
  ...TRUNK.slice(0, 2),
  fill('steel', FLAT),
  fill('steelMid', 'M14 56L30 54L30 58L12 58ZM36 55L52 54L53 58L35 58Z'),
  ...place([...HEAD, SOCKETS, line('skyMid', 2, 'M22 29.6L29.4 29.8M39.4 29.8L45.6 29.6')], { x: 2, y: 9, turn: 4 }),
  ...place(FIST, { x: 10, y: 52 }),
  ...place(FIST, { x: 54, y: 52 }),
]);

const PETALS = oval(-3.6, 0, 2.4, 2.4) + oval(3.6, 0, 2.4, 2.4) + oval(0, -3.6, 2.4, 2.4) + oval(0, 3.6, 2.4, 2.4);
const BLOOM: readonly Shape[] = [outline(PETALS), fill('bloodLight', PETALS), fill('gold', oval(0, 0, 2.2, 2.2))];

const happy = pose([
  ...arm('M46 44L55.5 37L55.5 24'),
  ...arm('M19 44L9 37L9 24'),
  outline(CHEST, LEGS),
  ...LEG_ART,
  ...TRUNK,
  ...place(
    [
      ...HEAD,
      SOCKETS,
      line('sky', 2.6, 'M22.4 29.4L26 25L29.4 29.4M39.4 29.4L43 25L46 29.4'),
      fill('void', 'M28 34L41 33.6L39 38.4L30 38.4Z'),
    ],
    { x: 4, y: 2, sx: 0.88, sy: 0.96 },
  ),
  ...place(FIST, { x: 9, y: 17, sx: 0.9 }),
  ...place(FIST, { x: 55.5, y: 17, sx: 0.9 }),
  ...place(BLOOM, { x: 26, y: 10, turn: 20 }),
]);
export const GOLEM: Poses = { idle, asleep, happy };
