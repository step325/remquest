/** Il ghiaccio: cresciuto in una notte sola, con quello che ci e' rimasto dentro. */

import type { Art, Shape } from './art';
import { type Spot, around, band, each, frame, inked, path, placed, pt, spoke } from './goods_frames_kit';
import { fill, line, outline } from './props_base';

/** Lastre di brina attorno al giro, a spigoli e di larghezza irregolare */
const JAG = [0, 1.4, -0.6, 1.8, 0.4, -1, 1.2, 0, 1.6, -0.4, 0.8, -1.2, 1.4, 0.2, 1.8, -0.8, 1, 0];
const RIM = band(0, 360, (t) => 23.4 - JAG[Math.round(t * 34) % 18] * 0.7, (t) => 27 + JAG[Math.round(t * 34) % 18] * 0.8, 34);

/** Un cristallo che punta in alto: faccia chiara, faccia scura, filo di luce */
const CRYSTAL = 'M-2.8 2L-3 -5L-0.6 -10L2.6 -5.6L2.8 2Z';
const DARK_SIDE = 'M-0.6 -10L2.6 -5.6L2.8 2H0.4L0 -5Z';

const BIG: readonly Spot[] = [
  spoke(46, 25, 1.05, -4), spoke(60, 25.4, 0.8, 14), spoke(32, 25.6, 0.72, -18),
  spoke(314, 25, 1.05, 4), spoke(300, 25.4, 0.8, -14), spoke(328, 25.6, 0.72, 18),
  spoke(130, 24.4, 1.15, 0), spoke(116, 25, 0.8, 16), spoke(145, 25.4, 0.7, -20),
  spoke(230, 24.4, 1.15, 0), spoke(244, 25, 0.8, -16), spoke(215, 25.4, 0.7, 20),
];
const SMALL: readonly Spot[] = [
  spoke(78, 26, 0.55, 16), spoke(97, 26, 0.6, -10),
  spoke(263, 26, 0.6, 12), spoke(282, 26, 0.55, -18),
];

/** I ghiaccioli pendono: loro la gravita' la rispettano */
const ICICLES = 'M21 56L25 56.4L23.4 62.6ZM25.6 56.4L29.6 56.6L27.4 60.4ZM30 56.6L35 56.6L32.6 63.4ZM35.6 56.6L39.4 56.4L37 61ZM40 56.4L43.6 56L42 62ZM5.4 37L8.4 38L6.4 45ZM56 36L59.4 35.4L58 43.6Z';

const ARMS = [0, 60, 120, 180, 240, 300].map((turn): Spot => ({ x: 0, y: 0, turn }));
const FLAKE = each('M0 0V-6.4M-2 -5.6L0 -3.8L2 -5.6M-1.4 -2.8L0 -1.6L1.4 -2.8', ARMS);

const flake: readonly Shape[] = [line(FLAKE, 'void', 3.6), line(FLAKE, 'white', 1.3)];

/** Le crepe dentro la brina: corte, tutte nello stesso verso */
const CRACKS = [24, 70, 88, 158, 172, 190, 204, 256, 340]
  .map((a) => path([around(a - 2, 24), around(a + 1.4, 25.4), around(a - 0.6, 27)], false)).join('');

export const ICE_ART: Art = frame([
  outline(each(CRYSTAL, [...BIG, ...SMALL]), 2.8),
  outline(RIM + ICICLES, 2.8),
  fill(each(CRYSTAL, [...BIG, ...SMALL]), 'sky'),
  fill(each(DARK_SIDE, BIG), 'skyMid'),
  line(each('M-1.8 0L-1.9 -4.4L-0.8 -7.4', BIG), 'white', 1),
  fill(RIM, 'skyMid'),
  fill(band(272, 398, 23.6, 26.8, 9), 'skyLight'),
  fill(band(110, 250, 23.4, 25.2, 9), 'skyDark'),
  line(CRACKS, 'skyDark', 0.9),
  line(`M${pt(around(276, 26))}L${pt(around(288, 26.4))}M${pt(around(296, 26))}L${pt(around(310, 25.8))}M${pt(around(350, 26))}L${pt(around(362, 25.8))}`, 'white', 1.1),
  fill(ICICLES, 'skyLight'),
  fill('M23.6 56.4L25 56.4L23.4 62.6ZM33.4 56.6H35L32.6 63.4ZM42.4 56.2L43.6 56L42 62ZM57.6 35.8L59.4 35.4L58 43.6ZM7 37.6L8.4 38L6.4 45Z', 'sky'),
  // Un cristallo viola: li' sotto c'era un mago
  ...inked('M57 57L53.6 52L54 45.6L56.8 42L60 46.4L60.4 53Z', 'mana'),
  fill('M56.8 42L60 46.4L60.4 53L57 57L57.4 47Z', 'manaMid'),
  fill('M53.6 52L54 45.6L56.8 42L56 47L56.2 55.8Z', 'manaLight'),
  // Il pesce rosso, surgelato a meta' di un'idea
  ...inked('M2.4 57L4 48.4L10 45.4L16.4 48.4L18 56L13 61H6Z', 'skyMid'),
  fill('M2.4 57L4 48.4L10 45.4L16.4 48.4L7 52Z', 'skyLight'),
  fill('M6 54Q9 49.6 13 53.4L16 51.4L15.4 54.6L16 57.4L13 55.8Q9 59 6 54Z', 'flame'),
  fill('M6 54Q9 49.6 13 53.4Q9.6 52.6 6 54Z', 'flameLight'),
  line('M8.3 53.4V53.5', 'void', 1.3),
  line('M4.4 56L5.6 50M7 60L9 58.6M12 47.4L14.6 48.6', 'white', 1),
  ...placed(flake, { x: 32, y: 6.6, scale: 1.02 }),
  ...placed(flake, { x: 5, y: 26, scale: 0.6, turn: 12 }, { x: 59.4, y: 25, scale: 0.6, turn: 20 }),
  // Neve posata sulle punte, e qualche fiocco che arriva
  outline('M19 6.6Q21 3.4 24 5Q25.6 6 24.6 7.6H19.4ZM39.6 7.6Q39 4.4 42 4.4Q45.4 4.4 45.4 7.6Z', 2),
  fill('M19 6.6Q21 3.4 24 5Q25.6 6 24.6 7.6H19.4ZM39.6 7.6Q39 4.4 42 4.4Q45.4 4.4 45.4 7.6Z', 'white'),
  fill('M19.4 7.6Q22 6.2 24.6 7.6ZM39.6 7.6Q42.4 6 45.4 7.6Z', 'steelLight'),
  line('M14 2V2.1M50.6 2V2.1M2 13V13.1M62 14V14.1M48.6 60.6V60.7', 'white', 1.7),
]);
