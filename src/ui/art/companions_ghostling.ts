import type { Shape } from './art';
import { type Poses, fill, limb, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

const SHEET =
  'M12 27Q13 5 33 5Q52 6 53 27L53 45L58 55L50 53L45 59L38 52L31 59L25 53L16 58L15 54L5 57Q12 47 12 27Z';

const GHOST: readonly Shape[] = [
  outline(SHEET),
  fill('ink', SHEET),
  fill('steelLight', 'M45 9Q52 15 53 27L53 45L58 55L50 53L45 59L38 52L31 59L25 53L16 58L15 54L5 57L8 52Q18 52 30 50Q46 46 45 9Z'),
  fill('steel', 'M53 40L53 45L58 55L50 53L45 59L38 52L31 59L25 53L16 58L15.6 56Q24 50 36 49.6Q48 49 53 40Z'),
  fill('white', 'M14.5 28Q15 9 31 7.5Q20 13 18.6 28Q18 40 13.5 45Q15 38 14.5 28Z'),
  line('steel', 1.4, 'M25 53Q25.4 49 24.4 45M38 52Q38.4 48 37.6 45M50 53Q48.4 49 48.6 44'),
];
const CHEEKS = fill('bloodLight', oval(22, 34, 3.6, 2.2) + oval(49, 34, 2.8, 2.2));

/** Il libro preso in prestito, chiuso, centrato sull'origine */
const LOAN: readonly Shape[] = [
  outline('M-8 -6L8 -6L8 6L-8 6Z'),
  fill('manaMid', 'M-8 -6L8 -6L8 6L-8 6Z'),
  fill('mana', 'M-8 -6L8 -6L6 -3L-5 -3L-5 6L-8 6Z'),
  fill('boneLight', 'M-5 3.4L8 3.4L8 5.4L-5 5.4Z'),
  fill('gold', 'M-1 -1.6L4 -1.6L4 0.8L-1 0.8Z'),
];

/** Occhialini da bibliotecario */
const GLASSES: readonly Shape[] = [
  fill('white', oval(26, 24, 8, 8.6) + oval(44.4, 24, 7, 8.6)),
  line('goldMid', 2, oval(26, 24, 8, 8.6) + oval(44.4, 24, 7, 8.6) + 'M34 23Q35.8 21.4 37.4 23M18 22L14 20.6'),
  line('goldLight', 1, 'M19.6 19Q22 15.6 26 15.4M38.8 19Q41 15.6 44.4 15.4'),
];

/** Il braccio che fa «sst»: a punta unica, perche' un pugno col dito alzato si legge male */
const HUSH = 'M50 51L44 51Q37 48 34.8 38Q36 35 38.6 37Q40.4 42 45 43L50 42.4Q55.6 47 50 51Z';

const idle = pose([
  ...GHOST,
  CHEEKS,
  ...GLASSES,
  ...openEye(27.4, 24.4, 4.4, 6),
  ...openEye(45.4, 24.4, 3.8, 6),
  line('void', 1.8, 'M31 38.4Q33 39.6 36 39.4Q40 39.4 42 38'),
  outline(HUSH),
  fill('ink', HUSH),
  fill('steelLight', 'M52.6 46.6Q52.4 49.4 50 51L44 51Q39.6 49 37.4 44Q42 47.4 48 47Z'),
  ...place(LOAN, { x: 19, y: 45, turn: -12 }),
  ...limb('M11 42Q12 49 20 48', 4.6, 'ink'),
]);

const ROOF_L = 'M34 8L10 19L8 27L34 16Z';
const ROOF_R = 'M34 8L56 18L59 26L34 16Z';

const asleep = pose([
  ...place(GHOST, { x: -1.6, y: 14.3, sx: 1.04, sy: 0.75 }),
  shutEye(26, 34, 4.8, 5, 2.4),
  shutEye(44, 34, 4.4, 5, 2.4),
  // Gli occhiali gli sono scivolati sulla punta del naso
  ...place(GLASSES, { x: 1.4, y: 29, sx: 0.95, sy: 0.55, turn: 3 }).slice(1),
  fill('void', oval(34.4, 50, 1.8, 1.4)),
  outline(ROOF_L, ROOF_R),
  fill('mana', ROOF_L),
  fill('manaMid', ROOF_R),
  fill('boneLight', 'M9 23.4L34 12.6L34 16L8 27Z'),
  fill('bone', 'M34 12.6L58 22.8L59 26L34 16Z'),
  line('manaLight', 1.4, 'M11.6 19.4L33 9.8'),
  fill('gold', 'M43 12L49 14.6L49.4 17L43.6 14.6Z'),
]);

const happy = pose([
  ...limb('M16 36Q7 31 6 20', 6, 'ink'),
  ...place(LOAN, { x: 53, y: 11, turn: 14, sx: 0.95 }),
  ...limb('M50 36Q57 31 56 20', 6, 'steelLight'),
  ...place(GHOST, { x: 3.6, sx: 0.86, sy: 1 }),
  ...place(GLASSES, { x: 4.4, y: 3, sx: 0.86, sy: 0.9 }),
  shutEye(27, 26.6, 4, -8, 2.6),
  shutEye(42.6, 26.6, 3.6, -8, 2.6),
  ...place([CHEEKS], { x: 5, sx: 0.84, sy: 1 }),
  line('void', 2, 'M29.5 34.5Q35 40.5 40 34.5'),
]);

export const GHOSTLING: Poses = { idle, asleep, happy };
