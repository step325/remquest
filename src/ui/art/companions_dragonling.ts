import type { Shape } from './art';
import { type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

/** Testa attorno all'origine, muso a destra */
const SKULL = 'M-15 -3Q-14 -13 -3 -14Q7 -14.5 11 -8L19 -4Q22.5 -1 21 5Q17 11 8 11L-6 11Q-15 9 -15 -3Z';
const HORNS = 'M-11 -9L-19 -21L-4 -13ZM1 -13L3 -23L9 -10Z';
const FRILL = 'M-12 -4L-20 -7L-17.5 0L-19 5L-12 6Z';

const HEAD: readonly Shape[] = [
  outline(SKULL, HORNS, FRILL),
  fill('leafMid', FRILL),
  fill('bone', HORNS),
  fill('boneDark', 'M-4 -13L-19 -21L-10 -11ZM9 -10L3 -23L5 -12Z'),
  fill('leaf', SKULL),
  fill('leafMid', 'M20.6 -2Q22 1 21 5Q17 11 8 11L-6 11Q-13 10 -14.6 2Q-8 8 3 7Q16 7 20.6 -2Z'),
  fill('leafLight', 'M-13.5 -4Q-12 -12 -3 -12.6L5 -12Q-6 -10 -10 -1Z'),
  fill('leafDark', 'M-4 -14L-1 -9L2 -14ZM16.4 -1.6L17.6 -2.4L18.8 -1L17.4 0Z'),
];
const GRIN: readonly Shape[] = [
  line('void', 1.6, 'M4 4.5Q12 7.5 20 3.5'),
  fill('white', 'M15 5.6L18.4 4.6L17.4 8Z'),
];

const WING = 'M0 2L-9 -21L-14 -14L-21 -13Q-16 -8 -19 -1Q-13 -2 -12 5Q-6 1 0 7Z';
const wing = (shade: 'leafMid' | 'leafDark'): Shape[] => [
  outline(WING),
  fill(shade, WING),
  line('leaf', 1.8, 'M0 3L-9 -21M-20 -13L-9 -21M-7 -15L-18 -2M-4 -7L-12 4'),
];

const TORSO = 'M24 36Q17 44 18 52L22 58L46 58L49 52Q49 42 43 36Z';
const SIT: readonly Shape[] = [
  outline(TORSO),
  fill('leaf', TORSO),
  fill('leafMid', 'M43 36Q49 42 49 52L46 58L22 58L19 54Q36 56 38 36Z'),
  fill('leafLight', 'M24 39Q19 45 20 51Q23 45 28 42Z'),
  fill('bone', 'M31 38L44 38Q47 47 43 56L31 56Q28 47 31 38Z'),
  line('boneDark', 1.3, 'M30 44L45 44M30 49L45 49'),
];
const TOES: readonly Shape[] = [
  outline('M19 58Q19 52 25 52Q31 52 32 58ZM39 58Q39 53 44 53Q50 53 51 58Z'),
  fill('leaf', 'M19 58Q19 52 25 52Q31 52 32 58Z'),
  fill('leafMid', 'M39 58Q39 53 44 53Q50 53 51 58Z'),
  fill('boneLight', 'M26 58L27.5 55L29 58ZM45 58L46.4 55.4L48 58Z'),
];
const tail = (d: string, tip: string): Shape[] => [
  outline(tip),
  ...limb(d, 5, 'leaf'),
  fill('leafMid', tip),
];

const NOTES: readonly Shape[] = [
  outline('M47 41L60 38L62 50L49 53Z'),
  fill('boneLight', 'M47 41L60 38L62 50L49 53Z'),
  line('steelMid', 1.2, 'M54 44L58 43M52.4 48L59 46.6'),
];
const QUILL: readonly Shape[] = [
  outline('M43 47Q43 40 53 34Q54 43 46 48L41 53Z'),
  fill('white', 'M43 47Q43 40 53 34Q54 43 46 48Z'),
  line('steel', 1.2, 'M41 53L51 37'),
];

const idle = pose([
  ...place(wing('leafDark'), { x: 24, y: 40, turn: 4, sx: 0.92 }),
  ...tail('M22 54Q11 58 9 48', 'M9 41L4 50L15 49Z'),
  ...SIT,
  ...TOES,
  ...place([...HEAD, ...openEye(-1, -3, 4.8, 5.8).slice(0, 2), ...openEye(11.6, -3.4, 3.2, 5).slice(0, 2), ...GRIN], { x: 33, y: 26.5, sx: 0.96 }),
  ...NOTES,
  ...limb('M29 44Q34 49 40 48', 4.6, 'leaf'),
  ...QUILL,
]);

const CURL = 'M6 50Q8 37 24 35Q44 33 54 42L58 52L54 58L12 58Q5 57 6 50Z';

const asleep = pose([
  ...place(wing('leafDark'), { x: 27, y: 42, turn: -6, sx: 0.95 }),
  outline(CURL),
  fill('leaf', CURL),
  fill('leafLight', 'M9 47Q12 39 24 37L30 37Q18 40 12 49Z'),
  fill('leafDark', 'M12 41L10 35L17 38ZM19 37L18 31L25 35Z'),
  fill('leafMid', 'M6 50Q14 56 30 54L58 52L54 58L12 58Q5 57 6 50Z'),
  outline('M34 54L60 53L60 58L32 58Z'),
  fill('boneLight', 'M34 54L60 53L60 58L32 58Z'),
  ...place([...HEAD, shutEye(-1.5, -2, 4.6, 5, 2.2), shutEye(11.4, -3, 3, 4, 2.2), GRIN[0]], { x: 38, y: 44, turn: 5 }),
  ...limb('M10 51Q14 55.5 26 55.5', 5, 'leaf'),
]);

const happy = pose([
  ...place(wing('leafDark'), { x: 23, y: 40, sx: 0.92, sy: 1.4 }),
  ...place(wing('leafDark'), { x: 43, y: 40, sx: -0.86, sy: 1.4 }),
  ...tail('M22 54Q12 58 8 50', 'M6 42L4 52L14 49Z'),
  ...limb('M44 43L54 36', 4.6, 'leafMid'),
  ...SIT,
  ...TOES,
  ...limb('M26 44L17 41', 4.6, 'leaf'),
  ...place(
    [
      ...HEAD,
      shutEye(-1, -1, 4.8, -8, 2.6),
      shutEye(11.6, -2, 3.2, -7, 2.6),
      fill('void', 'M3 3.5Q12 6 20.5 2.5Q19 11 11 11Q5 11 3 3.5Z'),
      fill('blood', oval(11.5, 8.6, 4, 1.8)),
      fill('white', 'M15 5L18.6 4L17.4 7.4Z'),
    ],
    { x: 31.5, y: 27, turn: -7, sx: 0.92 },
  ),
]);

export const DRAGONLING: Poses = { idle, asleep, happy };
