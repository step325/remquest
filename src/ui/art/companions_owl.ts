import type { Shape } from './art';
import { type Poses, fill, line, openEye, outline, oval, place, pose, shutEye } from './companions_kit';

const EGG =
  'M13 7L21 12Q32 9 43 12L52 6L51.5 21Q55 31 53 42Q50 57 32 57Q14 57 11 42Q9 31 13 21Z';
const FEET = 'M20 56L18 59L29 59L27 56ZM36 56L35 59L46 59L44 56Z';
const WING_L = 'M12 29Q6 36 7 46L10 53L13 50L16 54L19 48Q22 38 12 29Z';
const WING_R = 'M52.5 30Q58 38 56 48L53 53L50.5 50L48 53Q45 42 52.5 30Z';

const FEATHERS: readonly Shape[] = [
  fill('goldMid', EGG),
  fill('goldDark', 'M51.5 21Q55 31 53 42Q50 57 32 57Q14 57 11 42Q18 52 32 51Q48 49 49 30L46 13L52 6Z'),
  fill('gold', 'M14.5 10L21 14L28 12.5Q17 17 13.5 27Q12.5 23 14.5 20Z'),
  fill('woodMid', 'M13 7L21 12L25 17L17 16ZM52 6L43 12L40 17L48 15Z'),
  fill('bone', 'M20 37Q33 32 47 37Q48 52 33 54Q19 53 20 37Z'),
  fill('boneLight', 'M20 38Q26 35 33 35.5Q24 42 23 49Q19 45 20 38Z'),
  line('goldDark', 1.5, 'M25 42L27.5 44.5L30 42M34 42L36.5 44.5L39 42M29.5 47L32 49.5L34.5 47M38.5 47L41 49L43 46.5'),
];

const DISCS: readonly Shape[] = [
  fill('goldDark', oval(24.5, 26, 11, 11) + oval(43, 26, 10, 11)),
  fill('boneLight', oval(24.5, 25.6, 9.6, 9.8) + oval(43, 25.6, 8.6, 9.8)),
  fill('bone', 'M33 30Q30 35.4 24.5 35.4Q18 35 15.5 29Q24 35 33 30ZM51 29Q48 35.4 43 35.4Q38 35 35.5 30Q43 34 51 29Z'),
];
const BEAK: readonly Shape[] = [
  outline('M31 29L37.5 29L35 36.5Z'),
  fill('flame', 'M31 29L37.5 29L35 36.5Z'),
  fill('flameLight', 'M31 29L34 29L34 34Z'),
];

const wings = (left: string, right: string): Shape[] => [
  outline(left, right),
  fill('wood', left),
  fill('woodMid', right),
];

const FOOT: readonly Shape[] = [outline(FEET), fill('flame', FEET)];

const idle = pose([
  ...FOOT,
  outline(EGG, WING_L, WING_R),
  ...FEATHERS,
  ...wings(WING_L, WING_R),
  fill('woodLight', 'M12 31Q8 37 8.5 44Q12 38 12 31Z'),
  line('woodDark', 1.4, 'M10.5 48L14 41M15.5 50L17 43M53 49L52 42'),
  ...DISCS,
  fill('gold', oval(25.5, 25.5, 7.8, 8) + oval(43.6, 25.5, 7, 8)),
  ...openEye(27.4, 25.5, 5.6, 6),
  ...openEye(45.2, 25.5, 5, 6),
  ...BEAK,
]);

const CAP = 'M14 20Q20 6 36 6Q48 9 50 19Q32 13 14 20Z';
const TASSEL = 'M20 13Q10 8 6 18L5 27L10 27Q10 20 18 19Z';

const asleep = pose([
  ...place([outline(EGG, WING_L, WING_R), ...FEATHERS], { x: -2.5, y: 9, sx: 1.08, sy: 0.86 }),
  ...place(
    [
      ...wings('M12 31Q7 40 10 50L18 55L25 52L28 46Q22 36 12 31Z', 'M52.5 32Q57 40 54 50L47 55L40 51L38 46Q44 38 52.5 32Z'),
      fill('woodLight', 'M12 33Q9 40 11 47Q17 42 12 33Z'),
      line('woodDark', 1.4, 'M17 51L16 45M22 50L20 44M47 51L48 45M42 48L44 44'),
      ...DISCS,
      ...BEAK,
    ],
    { x: -2.5, y: 9, sx: 1.08, sy: 0.86 },
  ),
  shutEye(24.5, 31, 6, 7, 2.4),
  shutEye(44, 31, 5.4, 7, 2.4),
  outline(TASSEL, CAP),
  fill('skyMid', TASSEL),
  fill('sky', CAP),
  fill('skyDark', 'M36 6Q48 9 50 19Q45 16.5 40 16Q41 10 36 6Z'),
  fill('skyLight', 'M18 15Q22 8 32 7.4Q24 10 21 16Z'),
  line('ink', 3.6, 'M14.5 20Q32 13 49.5 19'),
  outline(oval(7.5, 29, 3, 3)),
  fill('ink', oval(7.5, 29, 3.4, 3.4)),
]);

const UP_L = 'M15 40Q4 34 2 14L7 17L8 9L12.5 15L15 10Q20 24 19 34Z';
const UP_R = 'M49 40Q60 34 62 14L57 17L56 9L51.5 15L49 10Q45 24 46 34Z';

const happy = pose([
  ...wings(UP_L, UP_R),
  fill('woodLight', 'M3.5 18Q6 30 13 36Q8 26 7.5 19Z'),
  line('woodDark', 1.4, 'M9 17L13 28M13.5 17L16 27M55 17L52 27M59 21L54 32'),
  ...FOOT,
  outline(place([{ d: EGG }], { x: 4.4, sx: 0.87, sy: 1 })[0].d),
  ...place([...FEATHERS, ...DISCS], { x: 4.4, sx: 0.87, sy: 1 }),
  shutEye(26, 28, 5.4, -10, 2.8),
  shutEye(42, 28, 4.8, -10, 2.8),
  outline('M30.5 29L37.5 29L34.5 39Z'),
  fill('flame', 'M30.5 29L37.5 29L34 33Z'),
  fill('bloodMid', 'M31.5 32L34 34L36.5 32L34.5 38Z'),
]);

export const OWL: Poses = { idle, asleep, happy };
