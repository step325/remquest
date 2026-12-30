/** Piante: il bonsai, le carnivore nane, il cactus. A 48 px. */

import { type Art, type Shape, art } from './art';
import { box, fill, gon, line, outline, place, star } from './decor_kit';

const TRAY = 'M8 49L56 49L53 58L49 60L15 60L11 58Z';
const TRUNK = 'M22 50L27 45L28 39L23 34L22 27L27 22L33 21L33 25L28 28L28.6 32L35 37L36 44L42 50Z';
const PAD_TOP = 'M20 17L22 10L28 5L36 3L43 6L48 11L48 17L43 21L34 22L25 21Z';
const PAD_LEFT = 'M5 32L7 26L12 23L18 23L23 27L23 32L18 35.6L10 35.6Z';
const PAD_RIGHT = 'M37 33L40 27L46 24L53 25L58 29L59 34L54 38L43 38Z';

/** Bonsai: ha cent'anni e una casetta. L'affitto e' in foglie */
const BONSAI: Art = art([
  line('void', 6, 'M34 38L42 36M24 32L18 31'),
  outline(TRAY, TRUNK, PAD_TOP, PAD_LEFT, PAD_RIGHT),
  // Rami e tronco ritorto
  line('woodMid', 2.6, 'M34 39L44 36M24 32L16 31'),
  fill('woodMid', TRUNK),
  fill('wood', 'M22 50L27 45L28 39L23 34L22 27L27 22L30 21.6L25.6 27L26 33L31 38L31 44L28 50Z'),
  fill('woodLight', 'M23 34L22 27L27 22L24.4 27.4L24.8 33L30 38.4L29.4 44L25 50H22L27 45L28 39Z'),
  line('woodDark', 0.9, 'M33.6 38L34 43L38 48M31 41L31.6 45L34 49M26.6 29L27.4 33L31 36.4M29.4 23.6L27 26'),
  fill('void', gon(32.4, 42.4, 1.3, 7)),
  // Chioma bassa a sinistra
  fill('leafDark', PAD_LEFT),
  fill('leafMid', 'M5 32L7 26L12 23L18 23L23 27L22.6 29L17 32L9 33Z'),
  fill('leaf', 'M6 30L7 26L12 23L18 23L20 25L15 28L10 28.6Z'),
  // Destra
  fill('leafDark', PAD_RIGHT),
  fill('leafMid', 'M37 33L40 27L46 24L53 25L58 29L58.4 31L51 35L42 35Z'),
  fill('leaf', 'M39 30L40 27L46 24L53 25L55 27L49 30L43 30.6Z'),
  // Cima
  line('void', 1.6, PAD_TOP),
  fill('leafDark', PAD_TOP),
  fill('leafMid', 'M20 17L22 10L28 5L36 3L43 6L48 11L47 14L39 18L28 19Z'),
  fill('leaf', 'M22 13L22 10L28 5L36 3L43 6L44 8L37 12L28 14Z'),
  fill('leafLight', 'M23.4 10L28 5.8L36 4L39 5.2L31 7.6L26 11ZM8 26.6L12.2 23.8H17L12 26ZM41 27.4L46.4 24.8L51 25.4L45.6 27.4Z'),
  line('leafDark', 0.8, 'M27 10.6L28.4 12L30 10.8M34 8.6L35.4 10L37 8.8M39 12.4L40.4 13.8L42 12.6M31 15L32.4 16.4L34 15.2M11 28L12.4 29.2L13.6 28M16.6 26.4L18 27.6L19.2 26.4M45 28.6L46.4 29.8L47.6 28.6M50 30.6L51.4 31.8L52.6 30.6'),
  line('leaf', 0.8, 'M24 18.6L25.4 19.6M36 20L37.6 20.6M44 17L45 18M9 34H11M48 36.8H50.4M54 34.6L55.4 34'),
  // Boccioli
  fill('bloodLight', gon(25, 14, 1.4, 5) + gon(43.6, 10.4, 1.4, 5) + gon(35, 18, 1.4, 5) + gon(9, 30.4, 1.4, 5) + gon(54.6, 29.6, 1.4, 5) + gon(42.4, 33, 1.3, 5)),
  fill('white', gon(25, 14, 0.5) + gon(43.6, 10.4, 0.5) + gon(35, 18, 0.5) + gon(9, 30.4, 0.5) + gon(54.6, 29.6, 0.5)),
  // Altalena appesa al ramo
  line('void', 2.4, 'M48 37V44.6M52.4 37V44.6M46.6 45H53.8'),
  line('bone', 0.8, 'M48 37V44.6M52.4 37V44.6'),
  line('woodLight', 1.3, 'M47 45H53.4'),
  // Muschio, sassi, casetta
  fill('leafMid', 'M11 49.6L14 46.6L20 45.8L25 48L38 47.6L45 46.6L53 49.6Z'),
  fill('leaf', 'M11 49.6L14 46.6L20 45.8L23 47L17 48.4Z'),
  fill('void', 'M12 49.6V43L10.6 42.6L15.6 37.4L20.6 42.6L19.4 43V49.6Z'),
  fill('boneLight', 'M13.4 49.2V43.4H18V49.2Z'),
  fill('blood', 'M12.6 42.4L15.6 39.2L18.8 42.4Z'),
  fill('woodDark', box([14.6, 45.4, 2, 3.8])),
  fill('steel', 'M40 49.6L41 46.8L44.4 46.4L46.4 49.6Z'),
  fill('steelLight', 'M40 49.6L41 46.8L44.4 46.4L42 47.8Z'),
  // Vassoio smaltato
  fill('skyDark', TRAY),
  fill('skyMid', 'M8 49H56L54.6 53H20L17 60H15L11 58Z'),
  fill('sky', 'M8 49H56L55.4 51H8.8Z'),
  line('skyLight', 0.9, 'M9 49.6H40M12 53L13.4 57'),
  line('boneLight', 0.8, 'M22 56C24 53.4 26 53.4 26.4 55.4C28 53 31 53.6 31 56M35 56.4H42M37 54.8H40'),
  line('gold', 0.9, 'M49.6 51.4L48 54L49.4 56L47.6 59.4'),
]);

/** Una trappola di profilo, con la cerniera a destra: `gape` e' quanto e' aperta */
function trap(gape: number, turn: number, x: number, y: number, size: number): Shape[] {
  const lobe = (up: number) => `M9 0L-9 ${up * gape}L-8.4 ${up * (gape + 4)}L-2 ${up * (gape + 7)}L5 ${up * (gape * 0.5 + 6)}L9.6 ${up * 3}Z`;
  const teeth = (up: number, shift: number) => [0, 1, 2, 3, 4].map((i) => {
    const t = (i + shift) / 4.6;
    const [u, v] = [8 - 17 * t, up * gape * t];
    return `M${u - 1.3} ${v}L${u - 0.6} ${v - up * 4}L${u + 1.3} ${v}Z`;
  }).join('');
  return place([
    { d: lobe(-1) + lobe(1) + `M9 0L-9 ${-gape}L-9 ${gape}Z`, fill: 'void', stroke: 'void', width: 4 },
    fill('leaf', lobe(-1)),
    fill('leafMid', lobe(1)),
    fill('leafLight', `M-8.4 ${-gape - 4}L-2 ${-gape - 7}L5 ${-gape * 0.5 - 6}L-1 ${-gape - 4.6}Z`),
    fill('leafDark', `M-8.4 ${gape + 4}L-2 ${gape + 7}L5 ${gape * 0.5 + 6}L9.6 3L4 ${gape * 0.5 + 4}L-2 ${gape + 5}Z`),
    line('leafMid', 0.8, `M-5 ${-gape - 3.4}L-4 ${-gape - 2.6}M0 ${-gape - 3}L1 ${-gape - 2.2}`),
    fill('blood', `M8 -0.4L-9 ${-gape}L-8.8 ${-gape - 2}L7 -2.4ZM8 0.4L-9 ${gape}L-8.8 ${gape + 2}L7 2.4Z`),
    fill('bloodLight', `M-1 ${-gape * 0.56 - 1.4}L-8.8 ${-gape - 2}L-8.9 ${-gape - 1}Z`),
    fill('boneLight', teeth(-1, 0.8) + teeth(1, 0.3)),
  ], { x, y, turn, sx: size });
}

const POT = 'M15 46L49 46L46 58L43 60L21 60L18 58Z';

/** Carnivore nane: tre bocche in una tazza, e un solo moscerino */
const FLYTRAP: Art = art([
  line('void', 5.6, 'M31 46C30 38 24 34 20 26M33 46C34 38 34 32 35 24M36 46C40 42 44 40 47 36'),
  outline(POT, 'M48 48L55 48L57 51L55 56L47 57Z'),
  // Gambi
  line('leafMid', 2.6, 'M31 46C30 38 24 34 20 26M33 46C34 38 34 32 35 24M36 46C40 42 44 40 47 36'),
  line('leafLight', 0.9, 'M30 43C28.6 37.6 24 34 20.6 29M33 41C33.6 35 33.4 30 34.2 26M38 43.6L44 39'),
  ...trap(6, 20, 18.6, 20, 0.92),
  ...trap(1, -12, 49, 31, 0.74),
  ...trap(3.4, 62, 38, 14.4, 0.86),
  // Foglie alla base
  fill('void', 'M32 47L22 38L9 37L12 44L20 48ZM33 47L42 41.6L56 42.4L51 47.6Z'),
  fill('leafMid', 'M31 46.6L21.6 39.4L11.4 38.6L13.6 43L20.6 46.6ZM35 46.6L42.6 43.2L53 43.8L49.6 46.6Z'),
  fill('leaf', 'M31 46.6L21.6 39.4L11.4 38.6L21 42.4ZM35 46.6L42.6 43.2L53 43.8L43 45Z'),
  line('leafDark', 0.8, 'M14 39.6L22 43L28 46M39 45.6L49 44.6'),
  // Tazza scheggiata col piattino
  line('void', 4.4, 'M48 49.6H54L55 52L53.4 54.6L47 55.4'),
  line('ink', 2, 'M48 49.6H54L55 52L53.4 54.6L47 55.4'),
  fill('ink', POT),
  fill('white', 'M15 46H26L25 60H21L18 58Z'),
  fill('steel', 'M49 46L46 58L43 60H36L41 55L43.6 46Z'),
  fill('woodDark', 'M17 46H47L46.4 48.4L40 49.4H24L17.6 48.4Z'),
  fill('woodMid', 'M20 46.4H28L26 48.4H20ZM36 47.4H41V48.6H36Z'),
  line('white', 1.2, 'M15.6 46L17 49.4L24 50.4H40L47 49.4L48.4 46'),
  line('steelMid', 0.8, 'M39 50.4L38 53L39.6 54.6'),
  // Un cuore dipinto: sono affettuose, a modo loro
  fill('blood', 'M32 58.4L27.8 54.6L27.8 52.8L29.6 51.8L32 53.4L34.4 51.8L36.2 52.8L36.2 54.6Z'),
  fill('bloodLight', 'M28.6 53.4L29.8 52.6L31 53.6L29.4 54.8Z'),
  // Moscerino, ignaro
  line('steelLight', 0.7, 'M4 9C6 6 8.6 7.6 7.6 10.4'),
  fill('void', gon(8.6, 12.4, 2.6)),
  fill('steelMid', gon(8.6, 12.4, 1.4)),
  fill('skyLight', 'M8 11L4.6 8.6L6.4 12ZM9 11L12 8L11 12Z'),
]);

const COLUMN = 'M24 46L23 14L27 7L32 5L37 7L41 14L40 46Z';
const ARM_L = 'M24 33L15 33L10 29L9 20L12 16.6L16 18L17 25L24 26Z';
const ARM_R = 'M40 29L46 28L47 20L50 16L54 18L55 27L51 34L40 36Z';
const CLAY = 'M15 44L49 44L49 49L46 50L43 60L21 60L18 50L15 49Z';

/** Cactus: vuole un abbraccio, ha gia' il cerotto pronto */
const CACTUS: Art = art([
  outline(COLUMN, ARM_L, ARM_R, CLAY),
  fill('leafMid', ARM_L + ARM_R),
  fill('leaf', 'M24 27.6L17 26.6L15 18L12 16.6L9 20L10 29L13 31L24 31ZM40 30.6L47.6 29.6L49.4 19L50 16L54 18L52 26L49 32L40 33Z'),
  fill('leafLight', 'M9 20L12 16.6L13 17L11.4 21L12.6 29.6L10 29ZM47 20L50 16L51 16.6L49 21L48.4 28.6L46 28Z'),
  fill('leafDark', 'M24 33L15 33L10 29L16 31.4L24 31.6ZM55 27L51 34L40 36V34.4L50 32L53.4 26L54 18Z'),
  // Fusto a coste
  line('void', 1.4, 'M24 25V34M40 28V37'),
  fill('leafMid', COLUMN),
  fill('leaf', 'M24 46L23 14L27 7L32 5L34 6L33 46Z'),
  fill('leafLight', 'M24 46L23 14L27 7L28.6 6.4L26 14L26.6 46Z'),
  fill('leafDark', 'M37 7L41 14L40 46H36.6L38 14Z'),
  line('leafDark', 0.9, 'M29.4 9V45M33.8 8.6V45M13 21L14 28L20 30M51.4 20L50.6 28L44 32'),
  // Spine a stella
  line('boneLight', 0.9, 'M24.4 17L22 16M24.4 23L22 22M24.6 41L22.4 42M40 18L42.2 17M40 24L42.2 23M39.8 41.6L42 42.6M31 13L32.4 11.6M31 13L32.6 14M31 20L32.4 18.6M31 20L32.6 21M31 40L32.4 38.6M31 40L32.6 41M36 16.6L37.4 15.4M36 30L37.4 28.8M36 38L37.4 36.8M10 23L7.8 22.6M10.6 27.6L8.6 28.4M14.6 21L16.8 20.4M54 22L56 21.4M53.6 27L55.8 28M48 23L46 22.4M27 27L25.4 26M27 34L25.4 33'),
  // Fiore in cima e bocciolo
  fill('void', 'M32 9.4L25 8.4L22.6 3.4L28 3.6L32 0.8L36 3.6L41.4 3.4L39 8.4Z'),
  fill('blood', 'M32 8.4L26 7.4L24.4 4.6L29 5ZM32 8.4L38 7.4L39.6 4.6L35 5Z'),
  fill('bloodLight', 'M32 8.4L28.6 5L32 2.4L35.4 5Z'),
  fill('gold', gon(32, 7.2, 1.5)),
  fill('void', gon(12, 15.8, 2.8)),
  fill('bloodLight', gon(12, 15.6, 1.8, 5)),
  fill('gold', gon(12, 15.6, 0.7)),
  // Cerotto
  ...place([
    line('void', 5, 'M-4 0L4 0'),
    line('flameLight', 3.2, 'M-4 0L4 0'),
    fill('white', 'M-1.6 -1.6L1.6 -1.6L1.6 1.6L-1.6 1.6Z'),
    line('flameDark', 0.6, 'M-3.6 -0.6L-3.6 0.6M3.6 -0.6L3.6 0.6'),
  ], { x: 30.6, y: 28.6, turn: -28 }),
  // Vaso di coccio, con sabbia e sassolini
  fill('flameDark', 'M18 50H46L43 60H21Z'),
  fill('flame', 'M18 50H36L32 60H21Z'),
  fill('flameLight', 'M18 50H21.4L23.6 60H21Z'),
  fill('goldLight', 'M17 44.6L22 42.8H42L47 44.6Z'),
  fill('steelLight', gon(21.6, 43.8, 1.2, 6) + gon(43.4, 43.8, 1, 6) + gon(26, 44, 0.8, 6)),
  fill('flameDark', box([15, 44.6, 34, 5])),
  fill('flame', box([15, 44.6, 24, 5])),
  fill('flameLight', box([15, 44.6, 34, 1.3], [15, 44.6, 1.6, 5])),
  fill('void', box([18, 49.4, 28, 1]), 0.45),
  line('boneLight', 1, 'M21.4 54.6L24 52.6L26.6 54.6L29.2 52.6L31.8 54.6L34.4 52.6L37 54.6L39.6 52.6L42.2 54.6'),
  fill('skyMid', star(24, 57.4, 1.3, 0.6) + star(29.2, 57.4, 1.3, 0.6) + star(34.4, 57.4, 1.3, 0.6) + star(39.6, 57.4, 1.3, 0.6)),
  line('woodDark', 0.8, 'M44 45L42.6 47L43.8 48.6L42.4 51.4L43.4 52.6'),
]);

export const PLANT_ART = { 'decor:bonsai': BONSAI, 'decor:flytrap': FLYTRAP, 'decor:cactus': CACTUS };
