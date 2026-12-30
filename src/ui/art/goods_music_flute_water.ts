/** Copertine d'acqua: la rana sullo stagno di luna e la fontana fra i bambu'. */

import type { Art, Shape } from './art';
import { cover, each, gon } from './goods_music_kit';
import { disc, fill, line, outline } from './props_base';

const HEAD = 'M11 34Q10 28 15 27Q14.6 20 20.6 20Q25 20 26 24.6H31Q32 20 36.4 20Q42.4 20 42 27Q47 28 46 34Q43 42 28.5 42Q14 42 11 34Z';
const BELLY = 'M17 38Q13 47 17 54H40Q44 47 40 38Z';
const THIGHS = 'M17 45Q8 44 8 51Q8 55 14 55H21Q22 47 17 45ZM40 45Q49 44 49 51Q49 55 43 55H36Q35 47 40 45Z';
const POND = 'M2.6 54Q4 48.4 32 48.4Q60 48.4 61.4 54Q60 60.4 32 60.4Q4 60.4 2.6 54Z';
const PAD = 'M5 53Q8 49.6 28 49.6Q49 49.6 52 53Q50 57 36 57.6L31 54.4L27 57.8Q8 57 5 53Z';

/** Stagno di luna: il solista e' concentrato, la platea galleggia */
export const ART_MOONPOND: Art = cover({ x: 44, y: 19, label: ['steelLight', 'ink', 'white'] }, [
  // Le tife
  line('M55 52Q56 36 54 24M60 53Q59 42 60.4 34M50.6 52Q51 44 48 38', 'void', 4),
  line('M55 52Q56 36 54 24M60 53Q59 42 60.4 34M50.6 52Q51 44 48 38', 'leafMid', 1.7),
  line('M54.4 33V25M60.2 40.4V36', 'void', 6.4),
  line('M54.4 33V25M60.2 40.4V36', 'woodMid', 3.6),
  line('M53.6 32V25.4M59.6 39.6V36.4', 'woodLight', 1),
  outline(POND, 3),
  fill(POND, 'skyDark'),
  fill('M2.6 54Q4 48.4 32 48.4Q60 48.4 61.4 54Q46 50.4 32 50.4Q16 50.4 2.6 54Z', 'skyMid'),
  // Il riflesso della luna, a gradini
  line('M50 55H58M47 57H54M52 53H56', 'ink', 1),
  line('M8 58H15M40 59H47', 'sky', 0.9),
  // La ninfea
  outline(PAD, 2.4),
  fill(PAD, 'leafDark'),
  fill('M5 53Q8 49.6 28 49.6Q49 49.6 52 53Q46 55 31 54Q14 55.4 5 53Z', 'leafMid'),
  line('M7 52.6Q12 50.4 24 50.2', 'leaf', 1),
  line('M31 54.4L12 55.6M31 54.4L46 55.4', 'leafLight', 0.7),
  // La rana
  outline(HEAD + BELLY + THIGHS),
  fill(BELLY, 'leafMid'),
  fill('M21 41H36Q39 48 35 53H22Q18 48 21 41Z', 'leafLight'),
  line('M22 46Q28.6 48 35.4 46M22.4 49.6Q28.6 51.4 35 49.6', 'leafMid', 0.8),
  fill(THIGHS, 'leaf'),
  fill('M40 45Q49 44 49 51Q49 55 43 55H40Q46 52 44 47ZM8 51Q8 55 14 55H21Q21.4 53.6 21 52Q13 54 8 51Z', 'leafMid'),
  line('M9.6 49Q10.6 46.4 14 46.2', 'leafLight', 1.2),
  line('M11 48.4H11.1M13.6 50.6H13.7M45 48.6H45.1', 'leafDark', 1.7),
  line('M16 55.6H22M35 55.6H41', 'void', 3.4),
  line('M16 55.2H21.6M35.4 55.2H41', 'leafLight', 1.7),
  fill(HEAD, 'leaf'),
  fill('M42 27Q47 28 46 34Q43 42 28.5 42Q16 42 12 36Q24 40 34 37.6Q41 35 42 27Z', 'leafMid'),
  line('M12.8 33Q12.4 29 16.6 28.4M16.8 25Q17 21.6 20.4 21.4M33 23.6Q34 21.4 36.4 21.4', 'leafLight', 1.3),
  line('M27 29H27.1M30.4 27.6H30.5M28.8 31.4H28.9', 'leafDark', 1.5),
  // Palpebre chiuse e gote gonfie
  line('M17 27.4Q20.4 30.6 24 27.4M33 27.4Q36.6 30.6 40 27.4', 'void', 1.7),
  fill(gon(17, 33.4, 2.6, 8) + gon(40.6, 33.4, 2.6, 8), 'bloodLight'),
  line('M17.6 36.4Q19 37.8 21 37.4', 'void', 1.3),
  // Il flauto traverso
  line('M24.6 37.4L53 41.4', 'void', 6),
  line('M24.6 37.4L53 41.4', 'gold', 2.8),
  line('M25 36.6L52 40.4', 'goldLight', 0.9),
  line('M34 38.8H34.1M38 39.4H38.1M46.6 40.6H46.7M49.4 41H49.5', 'woodDark', 1.4),
  line('M28 36.2L27.6 39.4', 'blood', 1.3),
  // Le dita a ventosa
  line('M36 46Q35 44 35.6 41.6M22 46Q26 44.6 30 41', 'void', 5),
  line('M36 46Q35 44 35.6 41.6M22 46Q26 44.6 30 41', 'leaf', 2.6),
  line('M29.4 39.6H29.5M31.6 40.2H31.7M35 40.4H35.1M37.4 40.8H37.5', 'leafLight', 2.2),
  // Uno spettatore a pelo d'acqua
  fill('M50 60Q49.6 56.4 52 56.4Q53.4 56.4 53.6 57.6H55Q55.4 56.4 57 56.4Q59 56.6 58.6 59.4L54 60.4Z', 'void'),
  fill(disc(52, 58, 1.1) + disc(56.8, 58, 1.1), 'gold'),
  line('M51.8 58H52.2M56.6 58H57', 'void', 0.9),
]);

const cane = (x: number, w: number, joints: readonly number[]): Shape[] => {
  const r = Math.round((x + w) * 10) / 10;
  const slices = joints.slice(1).map((y, i) => [joints[i], y] as const);
  const tube = (a: number, b: number) =>
    slices.map(([from, to]) => `M${a} ${from + 0.5}H${b}V${to - 0.5}H${a}Z`).join('');
  return [
    outline(`M${x} ${joints[0]}H${r}V${joints[joints.length - 1]}H${x}Z`, 3.4),
    fill(tube(x, r), 'leaf'),
    fill(tube(x, Math.round((x + w * 0.3) * 10) / 10), 'leafLight'),
    fill(tube(Math.round((x + w * 0.68) * 10) / 10, r), 'leafMid'),
    line(joints.slice(1, -1).map((y) => `M${x - 0.3} ${y}H${r + 0.3}`).join(''), 'leafDark', 1.5),
  ];
};

const BLADE = 'M0 0Q5 -3.6 12 0.6Q5 2.6 0 0Z';
const FRONDS = [
  { x: 42, y: 13, turn: 150 }, { x: 42, y: 13, turn: 195 }, { x: 47, y: 23, turn: 20 }, { x: 57, y: 11, turn: 205, scale: 0.8 },
  { x: 41, y: 29, turn: 165, scale: 0.8 },
];
const BASIN = 'M3 45H31L28.6 60H6Z';
const TUBE = 'M13.4 41.6L18 36.2L47 30V36.6L19.6 42.6Z';
const PANDA = 'M41 41Q38.6 36 43 35.4Q45 35 46.4 37Q50 35.6 53.6 37Q55 35 57 35.4Q61.4 36 59 41Q61 47 57.6 50.4Q62 54 60.4 60H39.6Q38 54 42.4 50.4Q39 47 41 41Z';

/** Fra i bambu': la canna batte sul sasso ogni tanto, e nessuno si sveglia */
export const ART_BAMBOO: Art = cover({ x: 19, y: 19.4, label: ['goldDark', 'gold', 'goldLight'] }, [
  ...cane(34, 3.4, [16, 27, 39, 50, 59]),
  ...cane(54, 5, [5, 16, 29, 42, 58]),
  ...cane(42, 6, [3, 13, 23.6, 35, 47, 59]),
  line('M42 13L39 12M48 23.6L50 24.6', 'leafDark', 1.4),
  outline(each(BLADE, FRONDS), 2.6),
  fill(each(BLADE, FRONDS), 'leafMid'),
  fill(each('M0 0Q5 -3.6 12 0.6Q6 -0.8 0 0Z', FRONDS), 'leafLight'),
  // La fontana a bilanciere
  line('M31 34L36.4 58M37.4 34L31.6 58', 'void', 5),
  line('M31 34L36.4 58', 'wood', 2.4),
  line('M37.4 34L31.6 58', 'woodMid', 2.4),
  outline(TUBE, 3.6),
  fill(TUBE, 'gold'),
  fill('M18 36.2L47 30V32L17 38.4Z', 'goldLight'),
  fill('M15.4 42L47 34.6V36.6L19.6 42.6Z', 'goldMid'),
  fill('M13.4 41.6L18 36.2Q20.4 38 19.6 42.6Z', 'void'),
  fill('M14.6 41.4L17.8 37.8Q19 39.4 18.4 42Z', 'sky'),
  line('M27.4 34.4L28.4 40.4M40 31.6L40.8 37.6', 'goldDark', 1.3),
  line('M32 32.4L36.6 38.6M36.6 32L32.6 39', 'boneLight', 1.2),
  // La vasca di pietra e il muschio
  outline(BASIN),
  fill(BASIN, 'steelMid'),
  fill('M3 45H12L13 60H6Z', 'steel'),
  fill('M24 45H31L28.6 60H23Z', 'steelDark'),
  fill('M3 45H31L30 49H4Z', 'steelLight'),
  fill('M6 45.4H28L27 48H7Z', 'skyMid'),
  line('M9 46.6H13M19 47H25', 'skyLight', 0.9),
  line('M16 53L18.4 55.6L17 58M9 53.4H11', 'night', 0.9),
  fill('M4 50Q7 48.4 8 51Q10 50.4 10 53Q7 55 5 53ZM21 60Q21.4 56.4 24.6 57Q27 55 29 58V60Z', 'leafMid'),
  line('M5.6 50.8L7 50.4M23.4 57.8L25 57.6', 'leaf', 1),
  // Lo zampillo
  line('M15.4 42Q14 43.6 14.4 46', 'skyLight', 2),
  // Il panda, addormentato abbracciato al suo spuntino
  outline(PANDA, 3.4),
  fill('M42.4 50.4H57.6Q62 54 60.4 60H39.6Q38 54 42.4 50.4Z', 'steelDark'),
  fill('M44.6 52H55.4Q58 56 56 60H44Q42 56 44.6 52Z', 'ink'),
  fill(gon(42.8, 38.6, 3, 8) + gon(57.2, 38.6, 3, 8), 'steelDark'),
  fill('M41 44Q41 37 50 37Q59 37 59 44Q59 51.4 50 51.4Q41 51.4 41 44Z', 'ink'),
  fill('M54 37.6Q59 39 59 44Q59 51.4 50 51.4Q47 51.4 45 50.4Q55 50 54 37.6Z', 'steelLight'),
  line('M42.6 42.6Q43.4 39 47 38.4', 'white', 1.2),
  fill(each('M-2.2 1.6Q-2 -2 0.8 -2.2Q2.6 -1 1.6 1.4Q0 3 -2.2 1.6Z', [{ x: 46, y: 43.6 }, { x: 54.2, y: 43.8, turn: 40 }]), 'steelDark'),
  line('M44.8 43.6Q46 44.8 47.2 43.8M53 43.8Q54.2 44.8 55.4 43.6', 'white', 0.8),
  fill('M48.6 45.6H51.4L50 47.2Z', 'void'),
  line('M50 47V48Q49 49 48 48.4M50 48Q51 49 52 48.4', 'void', 0.8),
  // Braccia e zampe
  line('M43.4 53.4Q46 56 50 55M57 53.4Q55 56 52 55.4', 'void', 4.6),
  line('M43.4 53.4Q46 56 50 55M57 53.4Q55 56 52 55.4', 'steelMid', 2.6),
  line('M46 57.4L55 51.6', 'void', 3.8),
  line('M46 57.4L55 51.6', 'leaf', 1.8),
  fill(gon(43.4, 58, 2.6, 8) + gon(56.6, 58, 2.6, 8), 'void'),
  fill(gon(43.4, 58, 1.4, 8) + gon(56.6, 58, 1.4, 8), 'bloodLight'),
]);
