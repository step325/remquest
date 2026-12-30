import type { Shape } from './art';
import { type Placement, type Poses, fill, limb, line, openEye, outline, oval, place, placePath, pose, shutEye } from './companions_kit';
import { blush, dots, twin } from './companions_bits';

/** Una branchia: attaccata all'origine, la punta in alto */
const FROND = 'M-2.4 1L-6 -4L-4 -5L-6.8 -10L-4 -10.6L-0.6 -20L3.8 -12L6.2 -10.6L4 -6L5.8 -4.6L2.4 1Z';
const FROND_SHADE = 'M0 1L-0.6 -20L3.8 -12L6.2 -10.6L4 -6L5.8 -4.6L2.4 1Z';

/** Le branchie si aprono a ventaglio, dipinte tutte insieme: un tracciato per colore */
const gills = (spots: readonly Placement[]): Shape[] => {
  const all = (d: string) => spots.map((at) => placePath(d, at)).join('');
  return [
    outline(all(FROND)),
    fill('blood', all(FROND)),
    fill('bloodMid', all(FROND_SHADE)),
    line('bloodLight', 1, all('M0 -2L-0.4 -16M0 -5L-3.8 -8.4M0 -4L3 -7.4')),
  ];
};

const SKULL = 'M-17.4 2Q-18.4 -6 -12 -10.8Q-5 -14 2 -13.6Q12 -13.2 17 -7.5Q20.4 -2 18.4 4Q15 10.8 4 11.6Q-6 12 -12 9.4Q-17 7 -17.4 2Z';

/** Testa larga e piatta attorno all'origine, il muso un po' a destra */
const HEAD: readonly Shape[] = [
  outline(SKULL),
  fill('bloodLight', SKULL),
  fill('blood', 'M17 -7.5Q20.4 -2 18.4 4Q15 10.8 4 11.6Q-6 12 -12 9.4Q-17 7 -17.4 2Q-13 7.4 -3 8Q14 8.6 17 -7.5Z', 0.3),
  fill('blood', 'M18.4 4Q15 10.8 4 11.6Q-6 12 -12 9.4Q-4 10.4 4 9.8Q14 9 18.4 4Z', 0.45),
  fill('white', 'M-16.2 0Q-16.4 -5.6 -11 -9.4Q-4 -12.6 4 -12Q-6 -9.8 -10.4 -5Q-13.6 -1.4 -16.2 0Z', 0.6),
  fill('boneLight', 'M-4 3Q6 0.4 16 3Q14 8.6 5 8.8Q-3 8.8 -4 3Z', 0.55),
  line('white', 1.6, 'M7 -11.2Q11 -10.4 13.4 -7.8'),
  line('blood', 2, dots([[-5, -9.4], [-1.4, -7.6], [2.6, -9.8], [-12.4, -3.4], [-10, -6.6]])),
  line('bloodMid', 1, dots([[5, 2.2], [8, 2.2]])),
];
const BLUSH = blush('blood', [[-10.4, 4, 3.1, 2], [16, 3.4, 1.9, 1.9]], 0.6);
const SMILE: readonly Shape[] = [
  line('void', 1.6, 'M-4 3.8Q6.4 10 15.6 3.2'),
];

const FIN = 'M28 57Q13 61 5.4 54Q-0.6 46 4 33Q7 27 11.6 30Q13.4 34 12 39.6Q15 44 23 41Z';
const TAIL: readonly Shape[] = [
  outline(FIN),
  fill('blood', FIN),
  fill('bloodLight', 'M28 55Q15 57.6 9 51.6Q4.6 45 7.6 34Q8.6 40 11 43.4Q16 48 26 44Z'),
  fill('white', 'M9.6 47Q6.8 42 7.6 35.6Q9 41.4 12 44.6Z', 0.55),
  line('bloodMid', 1, 'M4 46L7 46M6.6 53L9 51M13 57.4L14.4 54.8'),
  // Il cerotto: ricresce tutto, ma intanto
  ...place(
    [
      fill('woodDark', 'M-5 -2.6L5 -2.6L5 2.6L-5 2.6Z'),
      fill('boneLight', 'M-4.6 -2.2L4.6 -2.2L4.6 1.6L-4.6 1.6Z'),
      fill('bone', 'M-1.6 -2.2L1.6 -2.2L1.6 1.6L-1.6 1.6Z'),
      line('boneDark', 0.8, dots([[-3.2, -0.3], [3.2, -0.3]])),
    ],
    { x: 13, y: 49.4, turn: 48, sx: 0.95 },
  ),
];

const TORSO = 'M24 35Q17.6 43 18 51L21 58L47 58L50 51Q50 43 44 35Z';
const SIT: readonly Shape[] = [
  outline(TORSO),
  fill('bloodLight', TORSO),
  fill('blood', 'M44 35Q50 43 50 51L47 58L21 58L19 54Q38 57 40 35Z', 0.35),
  fill('boneLight', 'M28 38L43 38Q48 47 44 58L28 58Q23 48 28 38Z', 0.75),
  fill('blood', 'M26 37Q35 43.6 45 37L46 40Q36 47 25 40Z', 0.4),
  line('blood', 1, 'M29 51Q35 52 41 51'),
  fill('white', 'M24 40Q20 45 20 50.4Q22 45 25.4 42Z', 0.6),
];
const FOOT = 'M-7 0Q-8 -5 -3 -6.4Q3.4 -6.8 6 -4Q9.6 -3.4 9.2 0Z';
const TOES: readonly Shape[] = [
  outline(FOOT),
  fill('bloodLight', FOOT),
  fill('blood', 'M-7 0Q-7.4 -1.6 -6.4 -2.4Q0 -1 9.2 -1.6L9.2 0Z', 0.6),
  line('bloodMid', 0.9, 'M3 -2.6L3.2 -0.8M6 -2.4L6.2 -0.8'),
  line('white', 1.1, 'M-5 -3.6Q-3 -5.4 0.6 -5.2'),
];
const bubble = (cx: number, cy: number, r: number): Shape[] => [
  { d: oval(cx, cy, r + 0.4, r + 0.4), fill: 'sky', stroke: 'void', width: 2.4 },
  fill('skyLight', oval(cx - r * 0.12, cy - r * 0.14, r * 0.78, r * 0.78)),
  line('white', r * 0.26, `M${cx - r * 0.5} ${cy}Q${cx - r * 0.5} ${cy - r * 0.5} ${cx} ${cy - r * 0.55}`),
];
const HAND = 'M3 -2.4L0 0L4 0.6M0 0L2.4 3';
const FINGERS: readonly Shape[] = [line('void', 4.6, HAND), line('bloodLight', 2.2, HAND)];

const FAN: readonly Placement[] = [
  { x: 21, y: 31, turn: -104, sx: 0.8 },
  { x: 20, y: 25.4, turn: -70, sx: 0.95 },
  { x: 23, y: 19, turn: -38, sx: 0.95 },
  { x: 51, y: 31, turn: 98, sx: 0.55 },
  { x: 51.6, y: 25, turn: 66, sx: 0.66 },
  { x: 48, y: 19, turn: 34, sx: 0.8 },
];

const idle = pose([
  ...TAIL,
  ...gills(FAN),
  ...SIT,
  ...twin(TOES, { x: 26, y: 58 }, { x: 43, y: 58, sx: 0.92 }),
  ...place([...HEAD, ...openEye(-5, -1.6, 4.2, 5), ...openEye(12.4, -2, 3.5, 4.8), BLUSH, ...SMILE], { x: 35, y: 26.4, sx: 1.04 }),
  ...bubble(38, 47.4, 5.4),
  ...limb('M24 42.6Q25 48 30 48.6M48 42.6Q49 47 46 48.6', 4, 'bloodLight'),
  ...twin(FINGERS, { x: 31, y: 48.6 }, { x: 45.6, y: 48.8, turn: 180, sx: 0.9 }),
]);

const CURL = 'M4 51Q4 39 18 36Q36 33 50 39Q58 43 57 50L52 57L10 58Q4 57 4 51Z';
const BLANKET = 'M4.6 48Q3 56 8 58.4L46 58.8Q56 58.4 60 53Q56 51.8 52 54L47.4 52.4L43 55L38 53L34 54.4L29 50.8L25.4 52L20.4 47.8L17 49.4Q10 46 4.6 48Z';

const asleep = pose([
  outline(CURL),
  fill('bloodLight', CURL),
  fill('blood', 'M12 40L15 32.6L19 37L23 31.6L27 36L32 32.4L34 38Q22 36 12 40Z'),
  fill('white', 'M6 49Q7 41 19 38.4L30 37.6Q14 41 9 50Z', 0.6),
  fill('blood', 'M4 51Q14 55 30 53L57 50L52 57L10 58Q4 57 4 51Z', 0.5),
  line('blood', 2, dots([[14, 43.4], [18.4, 41], [10.4, 46]])),
  ...gills([
    { x: 24, y: 47, turn: -112, sx: 0.8 },
    { x: 24.6, y: 41, turn: -78, sx: 0.85 },
    { x: 28.6, y: 35.6, turn: -48, sx: 0.8 },
    { x: 54, y: 47, turn: 128, sx: 0.4 },
    { x: 54, y: 39, turn: 72, sx: 0.46 },
    { x: 49, y: 35, turn: 42, sx: 0.66 },
  ]),
  ...place([...HEAD, shutEye(-5, -1.4, 4, 5, 2.2), shutEye(12, -1.8, 3.2, 5, 2.2), BLUSH, line('void', 1.5, 'M1 4.6Q5.6 7.6 10.4 4.4')], { x: 38, y: 41.6, turn: 5, sx: 0.94 }),
  outline(BLANKET),
  fill('blood', BLANKET),
  fill('bloodLight', 'M5.6 52Q6 57 10 57.4L46 57.8Q53 57.4 56.6 54.4Q44 58 32 55.8Q18 50.4 5.6 52Z'),
  line('white', 1.2, 'M8.4 53.8Q12 53 16 53.6M27 56L30 56.4'),
  line('bloodMid', 1, 'M29.4 52.4L28.8 54.2M38.4 54.4L38 56M47.6 54L47.4 56M20.4 49.6L19.8 51.6'),
  ...place(TAIL.slice(6), { x: 48.6, y: 25.6, turn: 34 }),
]);

const happy = pose([
  ...place(TAIL, { x: -1.6, y: -5 }),
  ...gills([
    { x: 20, y: 29, turn: -88, sx: 0.9 },
    { x: 20, y: 22, turn: -54, sx: 1.05 },
    { x: 25, y: 15.6, turn: -20, sx: 0.8 },
    { x: 52, y: 27, turn: 82, sx: 0.55 },
    { x: 51, y: 20.6, turn: 50, sx: 0.78 },
    { x: 45, y: 15, turn: 18, sx: 0.74 },
  ]),
  ...place(SIT, { x: 1, y: -3.4, sx: 0.98 }),
  ...twin(TOES, { x: 25, y: 57.4, turn: 16 }, { x: 43.6, y: 57, turn: -20, sx: 0.92 }),
  ...limb('M25 40Q17 41 13 36.4M46 40Q53 41 57 36', 4, 'bloodLight'),
  ...twin(FINGERS, { x: 12.6, y: 36, turn: 220 }, { x: 57, y: 35.6, turn: -44 }),
  ...place(
    [
      ...HEAD,
      shutEye(-5, 0, 4.4, -8, 2.5),
      shutEye(12.2, -0.4, 3.5, -8, 2.5),
      BLUSH,
      fill('void', 'M-2.4 2.8Q6 5.4 14.4 2.6Q13.6 10.6 6 10.8Q-1.6 10.6 -2.4 2.8Z'),
      fill('blood', oval(6.2, 8.4, 4.2, 1.9)),
      fill('bloodLight', oval(5.4, 7.8, 2.2, 0.8)),
    ],
    { x: 35, y: 23, turn: -5, sx: 1.02 },
  ),
  ...bubble(57, 49, 3.5),
  ...bubble(6, 10, 3),
]);

export const AXOLOTL: Poses = { idle, asleep, happy };
