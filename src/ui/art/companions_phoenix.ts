import type { ColorName, Shape } from './art';
import { type Poses, fill, line, outline, oval, place, placePath, pose, shutEye } from './companions_kit';

/** Testa attorno all'origine; il ciuffo di fiamme parte dalla fronte e va all'indietro */
const SKULL = 'M-15 1Q-15.4 -12.6 -1 -13.4Q13.4 -13.4 15 -1Q15.4 7 9 11.4L4.6 10.6L1 14L-3 11L-7.6 13.4L-9 9.6L-16.4 9.4L-13.4 5.4L-19 2.4Z';
const CREST = 'M7 -11Q7 -21 -3 -28Q-1.6 -22 -4 -18.4Q-9 -25.4 -19 -25Q-13.4 -21 -12 -15.6Q-18 -18.6 -25 -14.6Q-16.6 -13 -12.6 -4Z';

const HEAD: readonly Shape[] = [
  outline(SKULL, CREST),
  fill('flame', CREST),
  fill('flameDark', 'M7 -11Q7 -21 -3 -28Q3.4 -20 1.6 -12ZM-4 -18.4Q-9 -25.4 -19 -25Q-9.6 -22 -5.6 -13ZM-12 -15.6Q-18 -18.6 -25 -14.6Q-16 -15.6 -11 -8Z'),
  fill('gold', 'M-3.6 -13L-2.6 -18L0 -13ZM-9.6 -10L-11 -17L-6 -13ZM-13 -6L-17.6 -12.8L-11.6 -9Z'),
  fill('sky', 'M-3 -28Q0.6 -24.6 2 -21L-2.2 -22.6ZM-19 -25Q-14 -24.4 -11 -22.4L-14.8 -21.8ZM-25 -14.6Q-21 -15.4 -18 -14.8L-20.6 -13.2Z'),
  fill('blood', SKULL),
  fill('bloodMid', 'M9 -10.8Q14.2 -7.4 15 -1Q15.4 7 9 11.4L4.6 10.6L1 14L-3 11L-7.6 13.4L-9 9.6L-16.4 9.4L-13.4 5.4Q-3 9 5 5Q12 0 9 -10.8Z'),
  fill('gold', 'M-12 1Q-12 -8.6 -4.6 -8.4Q0.6 -8 3 -3Q6 -8.4 10.4 -7.4Q14.6 -5.6 13.6 2Q12.6 7 6 8Q0 11 -5 8.6Q-11.6 7 -12 1Z'),
  fill('goldMid', 'M-11.6 3.4Q-5 8 3 6.4Q10 6 13.8 0Q13.4 7 6 8Q0 11 -5 8.6Q-10.6 7.4 -11.6 3.4Z'),
  fill('bloodLight', 'M-13.6 -1Q-13 -10.8 -1.6 -12Q4 -12 7 -10.4Q-4 -10.4 -8.6 -5Q-11.4 -1.4 -12 3L-16 2.6Z'),
  line('bloodDark', 1, 'M-3.4 10.6L-1.6 8L0 11.4M3.4 10L4.6 7.6'),
];
const EYES: readonly Shape[] = [
  fill('void', oval(-5, 0, 5.4, 6.2) + oval(9.8, -0.6, 3.9, 5.7)),
  fill('skyMid', oval(-5, 0.2, 4.1, 4.8) + oval(9.8, -0.4, 2.8, 4.4)),
  fill('skyLight', 'M-8.4 2.4Q-5 4 -1.6 2.4Q-2.6 5 -5 5Q-7.6 5 -8.4 2.4ZM7.6 2Q10 3.4 12.2 1.8Q11.6 4 9.8 4Q8.2 4 7.6 2Z'),
  fill('void', oval(-4.4, 0, 2.6, 3.4) + oval(10.2, -0.6, 1.8, 3)),
  fill('white', oval(-6, -2, 1.6, 1.6) + oval(9.2, -2.4, 1.2, 1.4)),
];
const BEAK: readonly Shape[] = [
  outline('M2 4.4Q5 0.8 9.4 2Q13.6 3.6 13 8.6Q10.4 7 7.6 8.4Q3.8 8.2 2 4.4Z'),
  fill('flameDark', 'M2 4.4Q5 0.8 9.4 2Q13.6 3.6 13 8.6Q10.4 7 7.6 8.4Q3.8 8.2 2 4.4Z'),
  fill('flame', 'M2 4.4Q5 0.8 9.4 2Q13 3.4 13 6.8Q8 4.8 2 4.4Z'),
  line('flameLight', 1, 'M4.6 3.4Q7 2.2 9.4 3.2'),
];

/** Le piume in tre file: sangue, brace, oro sulle punte */
const wing = (rows: readonly string[], ribs: string): Shape[] => [
  outline(rows[0]),
  ...rows.map((d, i) => fill((['gold', 'flame', 'blood'] as const)[i], d)),
  line('goldLight', 0.9, ribs),
];
const HALF = [
  'M25 36Q16 27 4 27L7.4 31L1.6 34.4L6.6 36.6L3 42L9 42L8 48L14 45.6L16 50L20 46L27 47Z',
  'M25 36Q16 28.6 8 28.6L11 32L5.4 34.6L10.4 37L7 40.6L12.4 40.8L11.6 45.6L16 43.4L17.6 47L21 44L27 46Z',
  'M25 36Q18 30.6 12 30.4L14.6 33.6L10.4 35.4L14.6 37.6L12 40L17 40L17 43L21.4 41.4L27 44Z',
];
const HALF_RIBS = 'M13 31.6Q18 32.4 22 35.8M8 30Q5.6 29 6 28.4M6.4 41L9 39.6M10.6 46L12.6 43M4.6 34.6L7.6 34.6';
const FULL = [
  'M28 41Q12 39 6 28L10.6 28.4L2.6 19.4L8 20L3 8.6L9.4 12.4L9 3.6L15 10.4L18.4 5L22 18L31 33Z',
  'M28 41Q14 37.6 9.6 29.6L14 30L6 21L11.4 21.6L6 12L12 15.4L11.4 7.6L16 13.4L18 9.6L21 21L31 34Z',
  'M28 40Q17 36 14 30L18 30L11 22.4L15.6 23L11 16L16 18.6L16 14L19.4 20L23 27L31 35Z',
];
const FULL_RIBS = 'M9 26L14.6 28.4M6 17L12 20.4M6 11L12 15M11 7L14 12.6M18 8L18.6 13';
/** Destra e sinistra nello stesso tracciato: meta' dei pezzi da disegnare */
const both = (shapes: readonly Shape[]): Shape[] =>
  shapes.map((s) => ({ ...s, d: s.d + placePath(s.d, { x: 66, sx: -1, sy: 1 }) }));

/** Una penna della coda, che pende dall'origine, con l'occhio di pavone in fondo */
const PLUME = 'M-2 0Q-1 8 -3.4 13Q-7 19 -4 23Q-1.6 26 1 27.6Q6.6 23 5.6 18Q4.6 14.6 3 11Q2 6 2 0Z';
const plume = (base: ColorName): Shape[] => [
  outline(PLUME),
  fill(base, PLUME),
  fill('flame', 'M0.4 9Q-1 13 -3 17Q-4.6 21 -1.6 23.6L1 26Q5 22 4.4 18Q3 13 0.4 9Z'),
  fill('gold', 'M0.6 13Q-2.6 17 -2 20Q-1 22.4 1 23.6Q3.6 21 3.2 18Q2.4 15 0.6 13Z'),
  line('skyMid', 3.8, 'M0.7 18.6L0.7 19.8'),
  line('skyLight', 1.4, 'M0.3 18.4L0.4 18.6'),
  line('goldLight', 0.9, 'M0 1L0.2 8'),
];

const TORSO = 'M22 33Q18 43 24 49L33 53L42 49Q48 43 44 33Z';
const BELLY: readonly Shape[] = [
  outline(TORSO),
  fill('blood', TORSO),
  fill('bloodMid', 'M44 33Q48 43 42 49L33 53L28 50.6Q40 48 40 34Z'),
  fill('flame', 'M25 36L42 36Q44 43 39.6 47L33 50.6L27 47Q22.6 43 25 36Z'),
  fill('gold', 'M27 38L41 38L40 42L37 40.8L35.4 45L33 42L30 45.6L28.4 41L26 42Z'),
  fill('goldLight', 'M28 37.6L36 37.6L35 40L33 39L31 41.4L29.6 39Z'),
  line('goldLight', 1, 'M29 46L31 48M34.4 47L36.4 45.6'),
];
/** Scintille ferme: a brillare ci pensa la festa, non la figura */
const sparks = (...at: readonly (readonly [number, number, number])[]): Shape[] => {
  const d = at.map(([x, y, s]) => placePath('M0 -4L1.8 -0.6L1.4 2.4L0 3.4L-1.4 2.4L-1.8 -0.6Z', { x, y, sx: s })).join('');
  return [line('void', 2.6, d), fill('gold', d), line('goldLight', 0.8, at.map(([x, y]) => `M${x} ${y}L${x} ${y + 1}`).join(''))];
};

const idle = pose([
  ...both(place(plume('bloodMid'), { x: 28, y: 37, turn: 38, sx: 0.84 })),
  ...place(plume('blood'), { x: 33, y: 37, sx: 0.84 }),
  ...place(both(wing(HALF, HALF_RIBS)), { x: 1.7, y: -2.6, sx: 0.95 }),
  ...place(BELLY, { x: 4, y: -0.6, sx: 0.88 }),
  ...place([...HEAD, ...EYES, ...BEAK], { x: 34, y: 24.8, sx: 0.88 }),
  ...sparks([8, 53, 0.9], [59, 51, 0.8]),
]);

const happy = pose([
  ...both(place(plume('bloodMid'), { x: 27, y: 39, turn: 62, sx: 0.84 })),
  ...both(place(plume('blood'), { x: 30, y: 38, turn: 22, sx: 0.8 })),
  ...both(wing(FULL, FULL_RIBS)),
  ...place(BELLY, { x: 4, y: -2, sx: 0.88 }),
  ...place(
    [
      ...HEAD,
      shutEye(-5, 0, 4.4, -9, 2.4),
      shutEye(9.6, -1.4, 3.2, -8, 2.2),
      outline('M2.6 5L11 7L6 12.6Z'),
      fill('flameDark', 'M2.6 5L11 7L6 12.6Z'),
      fill('bloodMid', 'M4 5L10 6.8L6.2 10.8Z'),
      ...place(BEAK, { y: -1.4, turn: -8 }),
    ],
    { x: 33.4, y: 27, sx: 0.82, turn: -4 },
  ),
]);

const ASH = 'M2.6 59Q3 54.6 9 54L14 50.6L22 52L46 52L53 50.4L57 54Q61.4 55 61.6 59Z';
const SHELL = 'M10 41L15.4 45L20 40.4L26 45.4L32 41L38 45.6L44 41L49.6 45.4L56 41Q57.6 57 33 57.4Q8.6 57 10 41Z';
const BACK = 'M12 46Q8 33 24 29L46 34L51 48L12 48Z';
const CUDDLE = 'M11 46Q9 35 19 34Q27 35 28 46L20 48Z';

/** Dorme nel guscio da cui e' uscita: ci sta ancora, e lo sa */
const asleep = pose([
  outline(ASH),
  fill('steelMid', ASH),
  fill('steel', 'M4.4 57Q5.6 55.4 10 55L14.6 52L20 53L12 56.6ZM50 54L53.4 51.8L56 55L60 57L54 57Z'),
  outline(BACK),
  fill('bloodMid', BACK),
  ...place([...HEAD, shutEye(-5.4, 1, 4.8, 5.4, 2.3), shutEye(10.2, 0, 3.4, 5, 2.1), ...BEAK], { x: 39, y: 32, turn: 10, sx: 0.88 }),
  outline(CUDDLE),
  fill('blood', CUDDLE),
  fill('flame', 'M12.4 45Q11 37 18 35.6L17 39L20.4 38L20 42L23.6 41.4L23 46L13 46Z'),
  fill('gold', 'M13.6 45Q13 41 15.4 38.6L15.6 42L18.4 41.6L18.4 46L14 46Z'),
  line('bloodLight', 1.1, 'M20.6 35.4Q25 36.6 26.4 42'),
  outline(SHELL),
  fill('boneLight', SHELL),
  fill('bone', 'M49.6 45.4L56 41Q57.6 57 33 57.4Q17 57 12 50Q24 55 38 52.6Q48 50.6 49.6 45.4Z'),
  fill('boneDark', 'M56 47Q54.6 57 33 57.4Q24 57.2 18.6 55.4Q36 56.8 46 53.4Q53 51 56 47Z'),
  line('boneDark', 1.1, 'M26 45.4L28 49L25.4 51.6M44 41.6L42.6 47L45.6 49.4'),
  line('gold', 1.8, 'M34 49L34.4 49M38.4 48L38.6 48M31 53L31.4 53M48.4 51L48.6 51M40 53L40.2 53'),
  ...place(plume('blood'), { x: 15, y: 40, turn: 12, sx: 0.72 }),
  fill('flame', 'M5 58.6L7.4 56.4L9.6 58.6ZM54 58.6L56.4 56L59 58.6ZM24 59L26 57.8L28.4 59Z'),
  line('gold', 1.1, 'M7.2 58.4L7.6 58.2M56.2 58.2L56.8 58'),
]);

export const PHOENIX: Poses = { idle, asleep, happy };
