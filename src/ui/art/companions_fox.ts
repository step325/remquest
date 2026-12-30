import type { Shape } from './art';
import { type Poses, fill, line, outline, oval, place, pose, shutEye } from './companions_kit';

/** Testa attorno all'origine, muso lungo a destra: e' il muso a dire volpe e non gatto */
const SKULL =
  'M-15 -7Q-9 -14 1 -14Q10 -13.6 13.6 -7L16 -1L22.6 2.4Q25.4 5 23 8L14 12Q8 15 1 14L-7 14.6L-9 11.4L-16.6 12.6L-15 8L-21 5.4L-17 0Z';
const EARS = 'M-16 -4L-18.4 -26L-2 -13ZM4.6 -13L13.4 -25L15.6 -5Z';

const HEAD: readonly Shape[] = [
  outline(SKULL, EARS),
  fill('flame', EARS),
  fill('flameDark', 'M-2 -13L-18.4 -26L-8.4 -9ZM15.6 -5L13.4 -25L12 -10Z'),
  fill('woodDark', 'M-17.2 -16L-18.4 -26L-10.4 -19.6L-14 -19ZM9.6 -19.8L13.4 -25L14.4 -16L12.4 -18.4Z'),
  fill('boneDark', 'M-14.6 -8L-15.4 -18L-6.4 -11.6ZM7.6 -12.6L12 -18.6L13.2 -9Z'),
  fill('boneLight', 'M-14.4 -8L-14.8 -14.6L-11.8 -11L-11 -14.4L-8.6 -10.6ZM8.8 -12L10.6 -14.6L12.4 -9.4Z'),
  fill('flame', SKULL),
  fill('flameDark', 'M10 -11Q13 -9.4 13.6 -7L16 -1L22.6 2.4L15 2Q12 -3 10 -11ZM-17 0L-13 1L-9 6L-15 8L-21 5.4Z'),
  fill('flameLight', 'M-14.6 -6.4Q-9 -12.8 0 -12.8Q-8 -9.6 -11.4 -3L-15.8 0.4Z'),
  fill('flameDark', 'M0.4 -14L3.4 -7L6 -13.4L4 -13.8L3.2 -11.4ZM-3.8 -13.6L-1.2 -8.8L-1 -14Z'),
  fill('boneLight', 'M-21 5.4L-16 3.6L-11.6 5.4Q-6 7.4 0 4.6Q3 2.4 6.4 4Q11 2 15 2.4L22.6 4.4Q25 6 23 8L14 12Q8 15 1 14L-7 14.6L-9 11.4L-16.6 12.6L-15 8Z'),
  fill('bone', 'M23.6 6.8L23 8L14 12Q8 15 1 14L-7 14.6L-9 11.4L-16.6 12.6L-15.6 9.6Q-9 9 -5 11Q3 12.6 11 9.4Z'),
  line('boneDark', 0.9, 'M-13.6 7.6L-10 8.4M-8 10.4L-5 10.4M9 8.6L9.2 8.6M11.6 7.4L11.8 7.4M12 9.4L12.2 9.4'),
  fill('void', oval(22.4, 3.4, 2.8, 2.3)),
  fill('steelLight', oval(21.6, 2.4, 1, 0.6)),
];
const SMIRK = line('void', 1.4, 'M21.6 6.4Q16 10.4 9.6 8Q7.6 7 7 5.6');

/** Occhio a mandorla, d'ambra, con la palpebra furba */
const EYES: readonly Shape[] = [
  fill('void', 'M-10.4 -4.4Q-4 -7.4 1 -0.4Q0.6 5 -4 5Q-9.4 4.4 -10.4 -4.4ZM6.6 -0.8Q9.6 -7 14.4 -4.8Q15.4 3.6 11 4Q7.4 4 6.6 -0.8Z'),
  fill('goldMid', 'M-8.2 -2.8Q-4 -4.4 -0.6 -0.2Q-1 3.4 -4 3.4Q-7.4 3 -8.2 -2.8ZM8 -0.8Q10 -4.4 13.2 -3.4Q13.8 2.4 11 2.6Q8.6 2.6 8 -0.8Z'),
  fill('gold', 'M-7.4 0.4Q-4 1.6 -1 1Q-1.8 3.4 -4 3.4Q-6.6 3.2 -7.4 0.4ZM8.4 1Q11 1.8 13.2 0.6Q12.8 2.6 11 2.6Q9.2 2.6 8.4 1Z'),
  fill('void', oval(-3.4, 0, 2, 3) + oval(11.4, -0.4, 1.6, 2.7)),
  fill('white', oval(-5, -1.6, 1.3, 1.2) + oval(10.2, -1.8, 1, 1)),
  line('flameLight', 1, 'M-9.6 -7.4Q-5 -9.6 -1.4 -6.6M8.6 -7.4Q10.8 -8.8 13 -7.6'),
];

/** Il bigliettino: due righe, e una sottolineata */
const NOTE: readonly Shape[] = [
  outline('M-5 -6L4 -6L6 -4L6 6L-5 6Z'),
  fill('ink', 'M-5 -6L4 -6L6 -4L6 6L-5 6Z'),
  fill('steelLight', 'M4 -6L6 -4L4 -4ZM-5 4L6 2L6 6L-5 6Z'),
  line('steelMid', 1, 'M-3 -3.4L2 -3.4M-3 -1L4 -1'),
  line('blood', 1.1, 'M-3 1.2L3 1.2'),
];

/** Coda: pelo dritto in alto, radice in basso a destra */
const TAIL = 'M26 57Q10 61 5 50Q1 40 6.4 30Q9.4 24 7.6 15Q20 20 21.4 32Q22 41 29 45Z';
const BRUSH: readonly Shape[] = [
  outline(TAIL),
  fill('flame', TAIL),
  fill('flameDark', 'M21.4 32Q22 41 29 45L26 57Q10 61 5 50Q12 55 18 51Q20 47 17 41L19.6 42L18 35Z'),
  fill('flameLight', 'M5.6 36Q3 44 7 50.4Q7 42 11 36.6Z'),
  fill('boneLight', 'M7.6 15Q20 20 21.4 32L17.6 29.6L16 35L12 30.6L9 35.4L5.4 32.2Q9.4 25 7.6 15Z'),
  fill('bone', 'M12 17.4Q20 22 21.4 32L17.6 29.6L16 35L14 32.4Q17.4 25 12 17.4Z'),
  line('flameDark', 1.2, 'M9 41Q8.6 45 10.4 48.6M13 39.6Q12 44 14.4 48'),
  line('boneDark', 0.9, 'M10.4 21Q12 24 11.4 27.4M14.4 23Q15.6 26 15.2 28.6'),
];

/** Il ciuffo che copre il fondo del bigliettino: e' nascosto, non appoggiato */
const POCKET: readonly Shape[] = [
  fill('flameDark', 'M5.2 42.6L8.6 45L11 42.4L13.6 45.4L16.6 41.4L19.4 44L21 50L14 54L6 50Z'),
  fill('flame', 'M5.2 44L8.4 46.8L11.2 44.2L13.8 47.2L16.6 43.4L19 46L20 52Q14 56.4 8.6 53.4Q5.2 50 5.2 44Z'),
  line('flameLight', 1.1, 'M7 48.4Q8 51 10.4 52.4M12.6 49.6L14 52'),
];

const TORSO = 'M28 35Q20 43 19.6 52L21 58L52.6 58L52 49Q50.6 41 46 35Z';
const SIT: readonly Shape[] = [
  outline(TORSO),
  fill('flame', TORSO),
  fill('flameDark', 'M46 35Q50.6 41 52 49L52.6 58L28 58Q35 53 33 46L36 41Z'),
  fill('flameLight', 'M27 39Q21.6 45 21.4 51.4Q24.6 45.6 30 43Z'),
  line('flameDark', 1.4, 'M23 52Q27 46 32.4 50Q34 54 31.4 57'),
  fill('boneLight', 'M30 37L48.6 37L48.4 43L45.4 42.4L44 48L41 45.4L38.6 51L36.4 45.6L33 47L33 42Z'),
  fill('bone', 'M30 37L48.6 37L48.4 40Q39 44 32 40.4Z'),
  outline('M34.6 47L39.6 50L39.4 58L33 58ZM43 50L48.4 46L50.6 58L43.4 58Z'),
  fill('flame', 'M34.6 47L39.6 50L39.4 58L33 58ZM43 50L48.4 46L50.6 58L43.4 58Z'),
  fill('boneLight', 'M35.6 44L38.6 51L40.4 46L44 49L46.6 43L40 41Z'),
  fill('woodDark', 'M33.6 52.6L36 51.6L37.4 53.4L39.5 52L39.4 58L32 58Q31.6 55.4 33.6 54.6ZM43.2 52.4L45.4 53.6L47 51.6L49.4 52.4L51.6 58L43 58Z'),
  fill('woodMid', 'M33.8 53.6L35.6 52.6L35 57L32.8 57ZM44 53.4L45.6 54.4L45.6 57L44 57Z'),
  line('void', 0.9, 'M35.4 56.4L35.4 58M37.4 56.4L37.4 58M46.4 56.4L46.6 58M48.6 56.4L48.9 58'),
];

const idle = pose([
  ...BRUSH,
  ...place(NOTE, { x: 12.4, y: 39.4, turn: -16, sx: 0.84 }),
  ...POCKET,
  ...SIT,
  ...place([...HEAD, ...EYES, SMIRK], { x: 38, y: 27.4, sx: 1.02 }),
]);

const LEAP = 'M12 41Q16 30 30 29L45 33Q48 41 42 46Q32 51 22 50Q12 49 12 41Z';
const HIND = 'M14 40L22 48L15 52L9 58L3.6 57.6L5 53.6L9 49Z';
const HIND_FAR = 'M22 46L29 49L23 53.4L18.6 58.4L14 58L15 54.4Z';
const FORE = 'M36 43L44 39.4L53 45L59.4 43.4Q62.4 45.4 60 48.4L51.6 51L40 49Z';
const FORE_FAR = 'M42 36L50 37L57 35.4Q60.4 36.4 59 39.6L50 43Z';

/** Il salto a due zampe tese con cui le volpi pescano sotto la neve */
const happy = pose([
  ...place(BRUSH, { x: -1.4, y: -5.6, sx: 0.9 }),
  outline(HIND_FAR, FORE_FAR),
  fill('flameDark', HIND_FAR + FORE_FAR),
  fill('woodDark', 'M18.4 52L22.6 53.6L18.6 58.4L14 58L15 54.4ZM52.4 36.4L57 35.4Q60.4 36.4 59 39.6L53.6 41.6Z'),
  outline(LEAP, HIND),
  fill('flame', LEAP + HIND),
  fill('flameLight', 'M14 40Q17.4 32 29 30.6L34 31Q20 34 15.6 43Z'),
  fill('flameDark', 'M20.6 48.6Q27 41 21 36Q30 40 27 48L42 43L42 46Q32 51 22 50Z'),
  fill('boneLight', 'M26 49.6L30 46L33 47.4L37 43.6L45 40Q45 45 40 47Q33 50.4 26 49.6Z'),
  fill('woodDark', 'M9 49L12 50L12.6 53.6L14 53L9 58L3.6 57.6L5 53.6Z'),
  fill('woodMid', 'M9 50.4L10.6 51L6.6 56.4L5 56.2L6 53.8Z'),
  outline(FORE),
  fill('flame', FORE),
  fill('flameLight', 'M40 43.2L44 41L52 46L48 46.4Z'),
  fill('woodDark', 'M53 45L59.4 43.4Q62.4 45.4 60 48.4L51.6 51L52.6 48.8L50.6 47.8Z'),
  line('woodMid', 1.2, 'M54.4 46.2L58.6 45.2'),
  ...place(NOTE, { x: 32, y: 54, turn: 24, sx: 0.66 }),
  ...place(
    [
      ...HEAD,
      shutEye(-4.6, 1.4, 4.4, -8, 2.4),
      shutEye(10.6, 0.8, 3.4, -8, 2.4),
      fill('void', 'M6.4 6.4Q14 9 21 6.6Q19 13.6 12.6 14Q7.4 13 6.4 6.4Z'),
      fill('blood', 'M9 10.6Q13 8.6 17.6 10.6Q15.6 13 12.6 13Q10.2 12.6 9 10.6Z'),
      fill('white', 'M17.4 7.8L19.6 7.2L18 9.8Z'),
    ],
    { x: 38, y: 26.6, sx: 0.93, turn: -7 },
  ),
]);

const CURL = 'M4 50Q4 34 23 31Q43 29 52 41L55 58L13 58Q5 57 4 50Z';
const WRAP = 'M5 45Q3 58 17 58.4L42 58.4Q52 58 58 51Q48 53 42 48.6Q32 45 22 49Q12 52 5 45Z';

const asleep = pose([
  outline(CURL),
  fill('flame', CURL),
  fill('flameLight', 'M6.4 45Q9 35.4 23 33Q31 32 36 33Q18 35.6 9.6 48Z'),
  fill('flameDark', 'M22 50Q36 46 34 35Q46 34 52 41L54 52L30 56Z'),
  line('flameDark', 1.3, 'M14 41L17 44M19 37.6L22 41M25 35.6L27.4 39.4M12 46L14 48'),
  ...place(
    [...HEAD, shutEye(-4.8, 0, 4.6, 5.4, 2.2), shutEye(10.8, 0, 3.4, 5.4, 2.2), SMIRK],
    { x: 35, y: 41, sx: 0.98, turn: 9 },
  ),
  ...place(NOTE, { x: 13.4, y: 46.4, turn: -18, sx: 0.8 }),
  outline(WRAP),
  fill('flame', WRAP),
  fill('flameLight', 'M6.4 49Q12 54 22 51.4Q32 47.6 40 50Q30 50 22 54Q11 57 6.4 49Z'),
  fill('flameDark', 'M8 54Q22 58 42 54.6L45 58L17 58.4Q11 58 8 54Z'),
  fill('boneLight', 'M42 48.6Q48 53 58 51Q52 58 42 58.4L39 58.4L41.6 55.6L38 54L41 51.6L38.4 47.8Z'),
  fill('bone', 'M58 51Q52 58 42 58.4L39 58.4L41 56.4Q50 57 58 51Z'),
  line('flameDark', 1, 'M17 55.4Q23 54.8 28 52.6M24 56.6Q30 56 34 54'),
  line('boneDark', 0.9, 'M44.4 53.6Q48 54.8 51 54'),
]);

export const FOX: Poses = { idle, asleep, happy };
