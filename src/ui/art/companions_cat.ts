import type { Shape } from './art';
import { type Poses, fill, limb, line, outline, oval, place, pose, shutEye } from './companions_kit';

/** La testa sta attorno all'origine, col muso spostato a destra */
const SKULL =
  'M-17 1L-16 -8L-15 -21L-4 -12.5Q1 -13.5 6 -12.5L14 -20L16.5 -7L18 2L14 9Q8 13 2 13Q-7 13 -13 9Z';

const HEAD: readonly Shape[] = [
  outline(SKULL),
  fill('flame', SKULL),
  fill('flameDark', 'M16.5 -7L18 2L14 9Q8 13 2 13Q-7 13 -13 9L-15.5 5Q-6 10.5 4 9.5Q14 7 16.5 -7Z'),
  fill('flameLight', 'M-15 -8L-14.4 -18.5L-5 -11.5L-1 -12Q-9 -8 -12.5 1L-16 1Z'),
  fill('bloodMid', 'M-12.8 -15.5L-6.2 -10.8L-12 -6.5Z'),
  fill('bloodMid', 'M12.8 -16L14.6 -7.5L8 -11Z'),
  fill('flameDark', 'M1.5 -13L4 -6L6.5 -12.5ZM-4.5 -12.5L-1 -7.5L-0.5 -13'),
  fill('flameDark', 'M-16.8 1L-10.5 2.5L-15.5 4.5ZM17.8 1L14.5 2.5L17 4.5Z'),
  fill('boneLight', 'M5 3Q-2 3 -1.5 7.5Q0 11.5 5 10.8Q10.5 11.5 12 7.5Q12 3 5 3Z'),
  fill('blood', 'M2.5 2.5L8 2.5L5.2 5.5Z'),
];

const MOUTH = line('void', 1.2, 'M5.2 5.5L5.2 7Q3.2 9.4 1 7.8M5.2 7Q7.2 9.4 9.4 7.8');

/** Palpebra a mezz'asta e pupilla altrove: i tuoi progressi non lo riguardano */
const BORED: readonly Shape[] = [
  fill('void', 'M-10 -3L0.5 -3.5Q0.5 4 -4.5 4Q-9.5 4 -10 -3ZM8 -3.5L16 -3Q16 4 12 4Q8 4 8 -3.5Z'),
  fill('gold', 'M-8.2 -1.2L-1 -1.5Q-1.2 2.6 -4.5 2.6Q-8 2.6 -8.2 -1.2ZM9.4 -1.5L14.6 -1.2Q14.5 2.6 12 2.6Q9.5 2.6 9.4 -1.5Z'),
  fill('void', 'M-4.2 -2L-1.6 -2L-2 1.8L-3.8 1.8ZM12.2 -2L14.4 -2L14 1.8L12.6 1.8Z'),
  fill('white', 'M-6.8 -1.2L-5 -1.2L-5 0.4L-6.8 0.4ZM10.2 -1.2L11.6 -1.2L11.6 0.4L10.2 0.4Z'),
];

const TORSO = 'M25 36Q15 43 14 52L16 58L50 58L50 50Q49 42 46 36Z';
const TAIL = 'M19 54Q7 55 6.5 45Q6.5 38 11 36';

const idle = pose([
  ...limb(TAIL, 6, 'flame'),
  line('flameDark', 2, 'M18 56Q9 56 7.5 49'),
  line('boneLight', 5, 'M7 41Q7.5 37.5 11 36'),
  outline(TORSO),
  fill('flame', TORSO),
  fill('flameDark', 'M46 36Q49 42 50 50L50 58L24 58Q30 54 29 47L33 42Z'),
  fill('flameLight', 'M25 39Q17 44 16 52Q19 46 26 44Z'),
  line('flameDark', 1.6, 'M17 50Q21 46 26 49M20 44L24 45'),
  fill('boneLight', 'M31 38L46 38L44 46L39 51L34 46Z'),
  fill('flame', 'M31 46L38 50L38 58L30 58ZM41 50L47 45L48 58L41 58Z'),
  fill('boneLight', 'M29.5 58Q29 53.5 34 53.5Q38.5 53.5 38.5 58ZM40.5 58Q40.5 53.5 44.5 53.5Q49.5 53.5 49.5 58Z'),
  line('boneDark', 1, 'M33 56L33 58M35.5 56L35.5 58M43.8 56L43.8 58M46.3 56L46.3 58'),
  ...place([...HEAD, ...BORED, MOUTH], { x: 36, y: 26, sx: 1.1 }),
]);

const CURL = 'M5 50Q6 35 24 32Q42 30 51 42L52 58L13 58Q5 57 5 50Z';

const asleep = pose([
  outline(CURL),
  fill('flame', CURL),
  fill('flameLight', 'M7 46Q10 36 24 34L34 34Q18 36 10 48Z'),
  fill('flameDark', 'M14 38L20 45L18 36ZM22 34L26 42L27 33ZM8 44L13 50L10 41Z'),
  fill('flameDark', 'M5 50Q10 56 24 54L52 50L52 58L13 58Q5 57 5 50Z'),
  ...place(
    [...HEAD, shutEye(-4.5, 0, 4.2, 5), shutEye(11.8, 0, 3.4, 5), MOUTH],
    { x: 38, y: 43, sx: 1.05, turn: 7 },
  ),
  ...limb('M10 51Q14 56 26 55.5L38 55.5', 5, 'flame'),
  line('flameLight', 1.2, 'M10 49.5Q14 54 24 54'),
  line('boneLight', 4.4, 'M32 55.6L38.5 55.5'),
]);

const STAND = 'M9 46Q10 37 20 36L46 36L50 46L50 58L41 58L39 51L24 52L22 58L10 58Z';

const happy = pose([
  ...limb('M13 42Q4 32 8 20Q10 13 15 15', 6, 'flame'),
  line('flameLight', 1.4, 'M8.5 34Q5 27 7.4 20'),
  line('boneLight', 5, 'M9.3 17Q11 14 15 15'),
  ...limb('M46 45L56 39', 6, 'flame'),
  outline(STAND),
  fill('flame', STAND),
  fill('flameLight', 'M11 46Q12 39 20 38L26 38Q16 40 13 50Z'),
  fill('flameDark', 'M24 47L39 46L50 40L50 58L45 58L43 49L24 52L22 58L17 58Z'),
  line('flameDark', 1.8, 'M17 38L19 44M23 37L24 42'),
  line('flame', 6, 'M45 45.5L56 39'),
  line('boneLight', 5.6, 'M55 39.6L56.4 38.8'),
  fill('boneLight', 'M9.5 58Q9.5 54 15 54Q21 54 22 58ZM40.5 58Q40.5 54 45 54Q50.5 54 50.5 58ZM32 38L46 38L43 46L38 47Z'),
  ...place(
    [
      ...HEAD,
      shutEye(-4.5, 1, 4.4, -6.5, 2.2),
      shutEye(11.8, 1, 3.6, -6.5, 2.2),
      fill('void', 'M1 6.5L9.5 6.5Q9 11.5 5.2 11.5Q1.5 11.5 1 6.5Z'),
      fill('blood', oval(5.3, 9.6, 2.2, 1.3)),
    ],
    { x: 36, y: 26.4, sx: 1.06, turn: -5 },
  ),
]);

export const CAT: Poses = { idle, asleep, happy };
