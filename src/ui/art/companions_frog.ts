import type { ColorName, Shape } from './art';
import { type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

/** Tondini fatti con la punta del tratto: pesano un decimo di un ovale */
const dots = (color: ColorName, width: number, ...at: readonly (readonly [number, number])[]): Shape =>
  line(color, width, at.map(([x, y]) => `M${x} ${y}L${x + 0.1} ${y}`).join(''));

/** I polpastrelli arancioni, tre per zampa */
function toes(...feet: readonly (readonly [number, number])[]): Shape[] {
  const tips = feet.flatMap(([x, y]) => [[x - 3.9, y], [x, y + 0.7], [x + 3.9, y]] as const);
  const shine = tips.map(([x, y]) => [Math.round((x - 0.6) * 10) / 10, Math.round((y - 0.6) * 10) / 10] as const);
  return [dots('void', 8, ...tips), dots('flameDark', 4.2, ...tips), dots('flame', 3.6, ...tips), dots('flameLight', 1.3, ...shine)];
}

/** Testa attorno all'origine: due cupole per gli occhi e una bocca larga quanto lei */
const DOMES = oval(-9, -9.4, 8.2, 8.4) + oval(11.4, -9.4, 7.6, 8.4);
const SKULL = 'M-20.6 1.6Q-20 -7 -11 -9.6Q1 -12.4 13 -9.6Q22 -6.6 22.4 1.6Q22 12 1.4 12Q-20.6 12 -20.6 1.6Z';

const HEAD: readonly Shape[] = [
  outline(DOMES, SKULL),
  fill('leaf', DOMES + SKULL),
  fill('leafMid', 'M20.4 -4Q22.4 -1.6 22.4 1.6Q22 12 1.4 12Q-18 12 -20.4 3Q-10 7 3 6Q18 4 20.4 -4ZM18.8 -11Q19.4 -5 15 -2L12 -1Q17.4 -5 18.8 -11Z'),
  fill('leafLight', 'M-16.8 -8.4Q-16.4 -16.8 -8.6 -17.4Q-13 -14.4 -14.4 -7Q-17.6 -4.6 -19 0Q-19 -5.6 -16.8 -8.4ZM4.6 -11Q5.6 -16.6 11 -17.4Q7.6 -14.6 6.8 -10.6Z'),
  fill('boneLight', 'M-19.4 5Q-10 9.4 2 9Q15 8.6 21.6 4.4Q19.4 12 1.4 12Q-16.6 12 -19.4 5Z'),
  fill('bone', 'M-14.6 9.6Q0 12 18.8 8.4Q13.6 12 1.4 12Q-10 12 -14.6 9.6Z'),
  fill('leafMid', oval(1.6, -7.6, 2.2, 1.3)),
  dots('leafMid', 2.2, [-1.6, -4.4], [5.2, -5], [-17, 0.6]),
  line('leafDark', 1.3, 'M3.6 0.2L4 0.8M8.2 0.2L7.8 0.8'),
];
const CHEEKS = fill('bloodLight', oval(-14, 3.2, 3, 1.8) + oval(17.8, 2.6, 2.2, 1.7));
const SMILE = line('void', 1.7, 'M-18 3Q-15.4 6.4 -8 7.2Q2 8.4 12 6.8Q18 5.8 20 2.6');
/** Iride d'oro attorno alla pupilla, come le raganelle */
const EYES: readonly Shape[] = [
  fill('void', oval(-8, -9.4, 6.8, 7) + oval(12, -9.4, 6, 7)),
  fill('gold', oval(-8, -9.4, 5.5, 5.7) + oval(12, -9.4, 4.8, 5.7)),
  fill('goldMid', 'M-13.4 -9.6Q-8 -12.6 -2.6 -9.6Q-3 -15 -8 -15.1Q-13 -15 -13.4 -9.6ZM7.3 -9.6Q12 -12.6 16.8 -9.6Q16.6 -15 12 -15.1Q7.6 -15 7.3 -9.6Z'),
  ...openEye(-7, -9.2, 4.1, 4.7),
  ...openEye(12.8, -9.2, 3.5, 4.7),
];

const LILY: readonly Shape[] = [
  outline('M4 54.6Q6 49 32 49Q58 49 60 54.6Q58 59 32 59Q6 59 4 54.6Z'),
  fill('leafDark', 'M4 54.6Q6 49 32 49Q58 49 60 54.6Q58 59 32 59Q6 59 4 54.6Z'),
  fill('leafMid', 'M4.6 53.8Q8 49.2 32 49.2Q56 49.2 59.4 53.8Q56 57 45 57L51 54.4L40 57.6Q8 57.6 4.6 53.8Z'),
  line('leaf', 0.9, 'M7 55Q12 53 20 53M44 53Q52 53 56 55'),
];
const PETALS = 'M0 0L-7.4 -3L-5 -7L-3 -5.4L0 -10L3 -5.4L5.4 -7L7.4 -3Z';
/** La ninfea sul bordo della foglia: di notte si richiude */
const FLOWER: readonly Shape[] = [
  outline(PETALS),
  fill('bloodLight', PETALS),
  fill('boneLight', 'M0 0L-3.4 -4.4L0 -9L3 -4.4ZM-2 -0.6L-6.6 -3L-4.8 -5.8Z'),
  line('blood', 0.8, 'M-3 -1.4L-4.6 -4.6M3 -1.4L4.8 -5M0 -2L0 -5'),
  fill('gold', 'M-2.4 0L-1.4 -2.6L0 -1.6L1.4 -2.6L2.4 0Z'),
];
/** La mosca: per lei la giornata e' appena cominciata, o sta finendo */
const FLY: readonly Shape[] = [
  outline('M-3.4 -3L-1 -3.4L1 -3.4L3.4 -3L2 0.6L0 1.6L-2 0.6Z'),
  fill('skyLight', oval(-1.8, -2.4, 1.9, 1.3) + oval(1.8, -2.4, 1.9, 1.3)),
  fill('steelMid', oval(0, 0.2, 2.2, 1.7)),
  dots('blood', 1.4, [1.4, -0.2]),
];

const TRUNK = 'M20 34Q14 44 17 54L47 54Q50 44 45 34Z';
const THIGH_L = 'M18 41Q8 41 7.4 49Q7.4 53 11 54.4L22 54.4Q25 46 18 41Z';
const THIGH_R = 'M47 41Q56 41 56.6 49Q56.6 53 53 54.4L43 54.4Q41 46 47 41Z';

const idle = pose([
  ...LILY,
  outline(THIGH_L, THIGH_R, TRUNK),
  fill('leafMid', THIGH_R),
  fill('leaf', THIGH_L),
  fill('leafLight', 'M9 47Q10.4 42.4 16 42.4Q12 44.6 10.6 49.6Z'),
  fill('leafMid', 'M8 51Q14 53.4 22 50L22 54.4L11 54.4Q8.6 53.4 8 51Z'),
  dots('leafMid', 2.6, [12.4, 47.6], [16.4, 45.4]),
  dots('leafDark', 2.4, [52, 46.4]),
  fill('leafDark', 'M44 51L56 51Q55.4 53.6 53 54.4L43 54.4Z'),
  fill('leaf', TRUNK),
  fill('leafMid', 'M45 34Q50 44 47 54L38 54Q44 46 41 36Z'),
  fill('boneLight', 'M23 38L43 38Q46 47 41 54L24 54Q19.6 46 23 38Z'),
  fill('bone', 'M23 38L43 38L43.8 42Q33 46 22 41.4ZM42 43Q44 49 41 54L34 54Q41 50 42 43Z'),
  line('boneDark', 0.9, 'M27 48Q33 49 39 47M28 51Q33 52 38 51'),
  ...limb('M20.6 41Q17.6 47 21.6 53', 4.4, 'leaf'),
  line('leafLight', 1.2, 'M19 42.6Q17.6 46.6 19.4 50'),
  ...limb('M45.6 41Q48.6 47 44.6 53', 4.4, 'leafMid'),
  ...toes([21, 54.4], [45, 54.4]),
  ...place([...HEAD, CHEEKS, ...EYES, SMILE], { x: 32, y: 27.4, sx: 1.12 }),
  ...place(FLOWER, { x: 8.4, y: 57, turn: -8, sx: 0.86 }),
  ...place(FLY, { x: 56, y: 42.4, turn: 10, sx: 0.95 }),
]);

const BUD: readonly Shape[] = [
  outline('M0 0Q-5 -3 0 -11Q5 -3 0 0Z'),
  fill('bloodLight', 'M0 0Q-5 -3 0 -11Q5 -3 0 0Z'),
  fill('boneLight', 'M-0.6 -1Q-3.4 -4 -0.4 -9Z'),
  fill('leafMid', 'M0 0.6Q-5 -1 -3.4 -4.6L0 -2L3.4 -4.6Q5 -1 0 0.6Z'),
];
const HEAP = 'M8 49Q8 36 26 34Q48 32 55 43L56 55L10 55Q7.4 53 8 49Z';
/** La copertina: una foglia piegata sulla schiena */
const QUILT = 'M4 52Q3 41 13 38.6Q23 38 30 46.4L38 51L30 51.6L31 55L22 53.6L18 57L13 55Q5 56 4 52Z';

const asleep = pose([
  ...LILY,
  outline(HEAP),
  fill('leafMid', HEAP),
  ...toes([51, 54.4]),
  ...place(
    [
      ...HEAD,
      CHEEKS,
      line('leafMid', 1.4, 'M-14.4 -11.6Q-8 -15.6 -2.4 -11.6M7 -11.6Q12 -15.6 17 -11.6'),
      shutEye(-8, -8.4, 5.2, 5.4, 2.1),
      shutEye(12.2, -8.4, 4.6, 5.4, 2.1),
      SMILE,
    ],
    { x: 35, y: 41.6, sx: 1.02, sy: 0.92, turn: 3 },
  ),
  outline(QUILT),
  fill('leafDark', QUILT),
  fill('leafMid', 'M5.4 50Q5.4 42 13.4 40Q22 39.6 29 47L36 50.6Q22 48 8 53Z'),
  line('leafLight', 1.1, 'M7 52Q20 46.4 34 50.4M13 49.6L10.4 44M19.4 48.4L17 42M26 48.6L24 44.4M17 48.8L20 51.6M24 48.6L27 51.4'),
  ...toes([38, 54.8]),
  ...place(BUD, { x: 59, y: 57, turn: 10, sx: 0.86 }),
  outline(oval(57, 40.6, 3.4, 3.4)),
  fill('sky', oval(57, 40.6, 3.6, 3.6)),
  fill('skyLight', oval(56.4, 40, 2.6, 2.6)),
  fill('white', oval(55.8, 39.2, 1, 1)),
]);

const LEG_L = 'M22 43Q11 40 12 47Q13 51 9.4 54';
const LEG_R = 'M40 44Q51 42 49 48.4Q47.4 52 51 56';
const ARM_L = 'M20 38Q11 38 8.4 30';
const ARM_R = 'M45 38Q53 40 56.6 35';

const happy = pose([
  outline(oval(30, 57.4, 13, 0.8)),
  fill('skyMid', oval(30, 57.4, 14, 1.6)),
  line('skyLight', 1, 'M20 57Q30 55.6 40 57'),
  line('void', 2.6, 'M21 51Q19 54 21.4 54.6Q23.6 54 21 51ZM37 50Q35 53.4 37.4 54Q39.6 53.4 37 50Z'),
  fill('skyLight', 'M21 51Q19 54 21.4 54.6Q23.6 54 21 51ZM37 50Q35 53.4 37.4 54Q39.6 53.4 37 50Z'),
  ...limb(LEG_R, 5, 'leafMid'),
  ...limb(LEG_L, 5, 'leaf'),
  ...limb(ARM_R, 4.6, 'leafMid'),
  ...limb(ARM_L, 4.6, 'leaf'),
  line('leafLight', 1.2, 'M18 36.8Q12 35.6 10 31.4M20 41.4Q12.6 39.4 11 44'),
  ...toes([9, 54.4], [52, 55]),
  outline('M19 32Q16 42 22 47Q31 51 41 47Q48 42 45 32Z'),
  fill('leaf', 'M19 32Q16 42 22 47Q31 51 41 47Q48 42 45 32Z'),
  fill('leafMid', 'M45 32Q48 42 41 47Q36 49.4 31 49Q42 45 41 34Z'),
  fill('boneLight', 'M22 34L43 34Q44 43 38 46Q31 48 25 45.6Q20.6 42 22 34Z'),
  fill('bone', 'M22 34L43 34L43 37Q33 41.6 22 38ZM42.4 40Q41.4 44.6 38 46Q34 47 31 47Q39 45 42.4 40Z'),
  ...place(
    [
      ...HEAD,
      CHEEKS,
      shutEye(-8, -8, 5, -10, 2.4),
      shutEye(12.2, -8, 4.4, -10, 2.4),
      fill('void', 'M-10 3.6Q3 6.4 16 3.2Q15.6 14 4 14Q-8 14 -10 3.6Z'),
      fill('bloodMid', 'M-6 9.6Q3 5.8 12.4 9.4Q10 12.6 4 12.6Q-3 12.6 -6 9.6Z'),
    ],
    { x: 31, y: 22.6, sx: 1, turn: -5 },
  ),
  ...toes([7.4, 29.6], [57.4, 36]),
  // La lingua parte dalla bocca e arriva alla mosca: tutto il salto e' per lei
  ...limb('M36 31.4Q53 34.6 55 25Q55.6 19 57.4 16', 2.8, 'blood'),
  line('bloodLight', 1, 'M38 31Q52 33 54.2 25Q54.8 19 56.6 16'),
  ...place(FLY, { x: 57.6, y: 13.4, turn: -20, sx: 1.1 }),
]);

export const FROG: Poses = { idle, asleep, happy };
