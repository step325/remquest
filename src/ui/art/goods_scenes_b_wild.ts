/** Diorami in vetrina, da un ripiano: la cima, il giardino, il vulcano. */

import { type Art, art } from './art';
import { box, contourOf, disc, fill, line, stamp } from './goods_scenes_b_kit';

const PINE = 'm0 0h-1v-3h-4l2.4 -3.4h-1.8l2.4 -3.4h-1.4l3.4 -5.6l3.4 5.6h-1.4l2.4 3.4h-1.8l2.4 3.4h-4v3z';
const PINE_CAP = 'm-5 -3l2.4 -3.4l1 1l1.6 -.6l1.6 .8l1 -1.2l2.4 3.4l-2.4 -.8l-2.6 1l-2.6 -1zm1 -3.6l2 -3.2l2 .6l2 -.6l2 3.2l-2 -.6l-2 .8l-2 -.8zm1 -3.4l3 -5l3 5l-1.6 -.6l-1.4 .8l-1.4 -.8z';

/** Vetta innevata: il passo, il rifugio, la bandierina in cima */
export const ART_SNOWPEAK: Art = art([
  contourOf('M4 51L13 34L17 35L29 9L33 9L41 22L45 20L60 46V52L55 60H9L4 54Z'),
  fill('steelMid', 'M42 22L45 21L59 46V50H28Z'), fill('steelDark', 'M45 21L59 46V50H46L49 40L44 32Z'),
  fill('ink', 'M45 21L48 27L45.4 30L44 27.6L41.4 32L39 28.6Z'), fill('steel', 'M45 21L52 33.4L48.6 31.6L48 35L45.4 30L48 27Z'),
  fill('steelMid', 'M5 50L14 34L18 36L31 9L44 34L49 50Z'), fill('steelDark', 'M31 9L44 34L49 50H34L37 42L31 34L35 26L31.4 20L33.6 15Z'),
  fill('ink', 'M31 9L33.6 15L31.4 20L35 26L31.6 32.6L29 28L26.4 35L24.4 30.6L20.6 38L19.6 33Z'),
  fill('steelLight', 'M31 9L33.6 15L31.4 20L35 26L37 24L39.6 31L39.4 26.4L42 31Z'), fill('steel', 'M14 34L18 36L15.6 41L13.4 38.4L9.4 44Z'),
  line('steel', 0.9, 'M27 18L24.6 25M29 21L28 25M22 40L20 46M27 39L25.6 45'), line('steelMid', 0.9, 'M37 34L40 42M41 36L44 44M38 27L39 30'),
  line('steelLight', 1.2, 'M31 9.4V3'), fill('blood', 'M31.4 2.6L38 5L31.4 7.4Z'), fill('bloodLight', 'M31.4 2.6L35 3.9L31.4 5Z'),
  // Rifugio
  fill('void', 'M35.6 54V44L33.6 43.6L42 36L51.4 43.4L49.4 44.2V54Z'), fill('woodMid', 'M37 53V43.6L42 39.4L48 43.6V53Z'), fill('woodDark', 'M43 53V40L48 43.6V53Z'),
  line('woodDark', 0.7, 'M37 45.6H43M37 48H43M37 50.4H43'), fill('gold', box(38.4, 45.6, 3.4, 3.4)), fill('goldLight', box(38.4, 45.6, 1.4, 1.4)), line('woodDark', 0.6, 'M40.1 45.6V49M38.4 47.3H41.8'),
  fill('wood', box(44.4, 47, 2.6, 6)), fill('ink', 'M33.8 43.4L42 36L51.2 43.2L49.2 44.6L42 39.2L35.6 44.8Z'), fill('steel', 'M42 36L51.2 43.2L49.2 44.6L42 39.2Z'),
  // Abeti
  fill('void', stamp(PINE, [14, 55.4, 1.25], [23, 56, 1.02], [54, 55, 0.96])), fill('leafDark', stamp(PINE, [14, 54.6, 1.05], [23, 55.4, 0.84], [54, 54.4, 0.78])),
  fill('ink', stamp(PINE_CAP, [13.7, 54.2, 1], [22.8, 55, 0.8], [53.8, 54, 0.74])), fill('steel', stamp('m1 -3l2.6 -2l1.4 2l-2 -.6zm.6 -3.4l2 -2.4l1.4 2zm.4 -3.6l1 -2l1 1.8z', [13.7, 54.2, 1], [22.8, 55, 0.8], [53.8, 54, 0.74])),
  // Il blocco di neve su cui sta tutto
  fill('steel', 'M5 50.6L12 52.6L24 51.6L36 53L48 51.8L59 50.6V52L54.6 59H9.4L5 53.6Z'), fill('ink', 'M5 50.6L12 52.6L24 51.6L36 53L48 51.8L59 50.6L54 54.4L46 53.8L38 56L28 54L18 56L9 54.4Z'),
  fill('steelMid', 'M9.4 59L7.6 56L16 57.4L26 56.6L38 58L50 56.6L56 56.8L54.6 59Z'), fill('skyMid', 'M26 54.6L33 53.6L38 55L32 56.4Z'), line('skyLight', 0.8, 'M28 54.8L33 54.2'),
]);

/** Una falda di tetto con le punte in su, e la stanza sotto */
const roof = (x: number, y: number, w: number) => [
  fill('void', `M${x - w * 0.6} ${y + 1}H${x + w * 0.6}V${y + 9}H${x - w * 0.6}Z`), fill('woodDark', box(x - w * 0.52, y + 2, w * 1.04, 6)),
  fill('gold', box(x - w * 0.36, y + 3.6, w * 0.26, 3) + box(x + w * 0.1, y + 3.6, w * 0.26, 3)),
  fill('void', `M${x - w - 1.6} ${y - 1.4}Q${x - w * 0.5} ${y - 1} ${x - w * 0.34} ${y - 6}H${x + w * 0.34}Q${x + w * 0.5} ${y - 1} ${x + w + 1.6} ${y - 1.4}L${x + w} ${y + 3.4}H${x - w}Z`),
  fill('bloodMid', `M${x - w} ${y}Q${x - w * 0.5} ${y} ${x - w * 0.26} ${y - 4.8}H${x + w * 0.26}Q${x + w * 0.5} ${y} ${x + w} ${y}L${x + w - 1} ${y + 2.2}H${x - w + 1}Z`),
  fill('blood', `M${x - w} ${y}Q${x - w * 0.5} ${y} ${x - w * 0.26} ${y - 4.8}H${x}L${x - 1} ${y + 1.4}Z`), line('goldMid', 0.8, `M${x - w + 1} ${y + 2}H${x + w - 1}`),
];
const PUFF = 'm0 0l-4 2l-5 -1l-2 -3l1 -3l4 -1l2 -3l5 -1l4 2l3 0l3 3l-1 4l-4 2l-3 -2z';

/** Giardino orientale: il ponte in primo piano, la pagoda dietro, il ciliegio sopra */
export const ART_GARDEN: Art = art([
  contourOf('M5 50L10 45V18L14 14V8H16V14L20 17L25 24V30L31 24L30 18L35 10L44 5L54 7L60 14L60 24L53 29L52 40L59 47V53L55 60H9L5 54Z'),
  fill('manaDark', 'M8 50V34L20 26L34 30L46 24L56 30V50Z'), fill('bloodMid', disc(30, 33, 9), 0.8), line('manaMid', 1, 'M10 38L18 34M24 41H36M44 36L52 33'),
  line('goldMid', 1.2, 'M16 14V8M14.4 10.6h3.2'), ...roof(16, 36, 11), ...roof(16, 27, 9), ...roof(16, 18.6, 7),
  // Ciliegio
  line('void', 5.4, 'M50 48Q51 36 46 27Q43 22 40 19M47 28Q52 24 52 19'), line('woodMid', 3, 'M50 48Q51 36 46 27Q43 22 40 19M47 28Q52 24 52 19'), line('wood', 0.9, 'M49 46Q50 36 45.4 28'),
  fill('manaDark', stamp(PUFF, [41, 25.4, 0.94], [53, 25, 0.86], [48, 16.4, 1.1])), fill('bloodMid', stamp(PUFF, [41, 24, 0.86], [53, 23.4, 0.8], [48, 15.4, 1.04])), fill('blood', stamp(PUFF, [40.4, 23, 0.7], [52.4, 22.4, 0.62], [47, 14.4, 0.86])),
  fill('bloodLight', stamp('m-8 -4l3 -2l3 -3l4 0l-3 2l-1 3z', [40.4, 23, 0.8], [52.4, 22.4, 0.7], [47, 14.4, 1])), fill('manaLight', box(38, 20, 1.2, 1.2) + box(50, 11, 1.2, 1.2) + box(55, 20, 1.2, 1.2) + box(44, 8.6, 1.2, 1.2) + box(33.4, 30, 1.2, 1.2) + box(37, 35, 1.2, 1.2)),
  // Stagno
  fill('leafDark', 'M6 47L16 45L30 46L46 45L58 47V52H6Z'), fill('leafMid', 'M6 47L16 45L24 45.6L14 48.4ZM44 46L50 45L58 47L52 48.6Z'),
  fill('skyDark', 'M6 51L18 48.4H46L58 51V53L54.6 59H9.4L6 54Z'), fill('skyMid', 'M12 51.6L26 50H40L52 52L40 53.4H22Z'), line('skyLight', 0.8, 'M14 55H20M44 55.6H50M27 57.4H34'),
  // Ponte
  line('void', 3, 'M20 52V58M43 52V58'), line('bloodMid', 1.4, 'M20 52V57.4M43 52V57.4'), fill('void', 'M8 53Q30 34 55 53L51 57Q31 44 12 57Z'), fill('bloodMid', 'M9.8 53Q31 36.6 53.2 53L50.8 55.2Q31 41.4 12.2 55.2Z'), fill('blood', 'M9.8 53Q31 36.6 53.2 53L52 54Q31 39.4 11 54Z'),
  line('void', 2.8, 'M11 52V44M20.6 46.6V38.4M31.4 44V36M42.4 46.6V38.4M52 52V44M10 46Q31 29.6 53 46'), line('blood', 1.3, 'M11 52V44M20.6 46.6V38.4M31.4 44V36M42.4 46.6V38.4M52 52V44M10 46Q31 29.6 53 46'), line('bloodLight', 0.6, 'M10 45.6Q31 29.2 52 45.2'),
  fill('gold', stamp('m0 0h-1.6v-1.4l1.6 -2l1.6 2v1.4z', [11, 44], [20.6, 38.4], [31.4, 36], [42.4, 38.4], [52, 44])), line('bloodDark', 0.8, 'M17 49.4l1.6 2.4M24.6 46.4l1 2.6M31.4 45.4v2.6M38.4 46.4l-1 2.6M46 49.4l-1.6 2.4'),
  fill('leafMid', stamp('m0 0l-3.6 -.6l1 -1.6l4 -.2l-1 1l3 .2z', [16, 58, 1], [38, 58.4, 1.1], [30, 53, 0.7])), fill('bloodLight', stamp('m0 0l-1.6 -1.6l1 0l.6 -1.4l.6 1.4l1 0z', [15.6, 56.6, 1.2], [38, 56.8, 1.2])), fill('flame', 'M24 54.8q3 -1.6 5.4 0l2 -1l-.6 1.4l.6 1.2l-2 -.6q-2.6 1.4 -5.4 -1z'),
]);

/** Vulcano aperto a meta': dentro c'e' la camera, e chi ci dormiva */
export const ART_VOLCANO: Art = art([
  contourOf('M4 53L13 36L20 17L24 14L22 8L27 9L30 3L34 8L39 5L40 14L44 17L51 36L60 53L56 60H8Z'),
  fill('flameDark', 'M22 16L23.4 9L27.4 11L30 5L33.6 10L38 7L38.8 14L42 17Z'), fill('flame', 'M25 16L26 12L28.6 13L30.4 8.6L33 13L36.4 11L38 17Z'), fill('goldLight', 'M28 16.6L30.4 12.4L32 16L35 14.6L35.6 17Z'),
  fill('steelMid', 'M5 53L14 36.4L21 17.4L25.6 15.6L30 18L36 16L43 17.6L50 36.4L59 53L55.4 59H8.6Z'), fill('steel', 'M5 53L14 36.4L21 17.4L23 17L17 37L9 53Z'), fill('steelDark', 'M43 17.6L50 36.4L59 53L55.4 59H46L51 52L45 38Z'),
  line('steelDark', 1, 'M12 48L16 42M10 53L13 51M18 32L20 27M22 21L21 25'), line('night', 1, 'M48 40L52 48M45 28L47 33M54 53L51 56'),
  // Lo spaccato
  fill('void', 'M27 18H38L41 30L49 46V57H15V46L24 30Z'), fill('bloodDark', 'M28.4 18H36.6L39.8 30.6L47.6 46.4V56H16.4V46.4L25.2 30.6Z'), fill('bloodMid', 'M29.6 18H35.6L37.6 31L44 46V54H20V46L27.4 31Z'),
  fill('void', stamp('m0 0h4l-1.4 7l-1 -1.6z', [22.6, 36], [38, 34.4], [20, 42, 0.8], [42, 42, 0.8])),
  fill('blood', 'M30.4 18H35L35.8 32L37.6 50H27.6L29.6 32Z'), fill('flame', 'M31.4 18H34.2L34.6 32L35.8 50H29.4L30.8 32Z'), fill('gold', 'M32.2 18H33.4L33.8 50H31.4Z'), line('goldLight', 0.8, 'M32.4 22V27M33 31V38M32.4 41V44'),
  fill('blood', 'M16.4 50Q24 47.6 32 49.4Q40 47.6 47.6 50V56H16.4Z'), fill('flame', 'M16.4 51.8Q24 49.6 32 51Q40 49.6 47.6 51.8V56H16.4Z'), fill('gold', 'M24 53L31 51.4L40 53L32 54.4Z'), fill('goldLight', stamp('m0 0q1.4 -3 3.4 -1.4q1.4 -2 3 0q2 -.6 2.4 1.4z', [28, 51])),
  // Colata fuori, sul fianco
  fill('void', 'M22 17L26.4 16.4L24 24L25 30L19 36L20.4 42L13 49L14 56H8L9.4 47L15 40L14.6 34L20.4 28Z'), fill('blood', 'M22.8 18L25 17.6L22.8 24L23.4 29.4L17.6 35.4L18.8 41.4L11.8 48.4L12.4 55H9.6L10.8 47.4L16.4 40.4L16 34.6L21.6 28.4Z'), line('gold', 1, 'M23.6 19L22 24.4L22.4 29L16.8 35L17.6 41L11.6 47.6L11.2 53'),
  // Teschio del drago
  fill('void', 'M36.4 57L35.6 52.4L41 50L45.6 43L50 40.4L49.4 45.4L54.6 43.6L52 49.4L53 54L50 58Z'), fill('bone', 'M37.6 56L37 53.2L42 51L46.4 44.4L48.6 42.8L47.8 47L52.4 45.8L50.6 49.4L51.6 54L49.4 56.6Z'), fill('boneLight', 'M37 53.2L42 51L46.4 44.4L47 46L44.4 51.4L39.4 53.6Z'), fill('boneDark', 'M50.6 49.4L51.6 54L49.4 56.6H44L48 53Z'),
  fill('void', 'M44.6 50.8L48 49.8L48.6 52.6L45.6 53Z'), fill('flame', box(46.2, 50.8, 1.4, 1.4)), fill('boneLight', stamp('m0 0h2l-1 2.6z', [38.4, 55.6], [41.4, 55.6], [44.4, 55.8])),
  // Base e cristalli
  fill('night', 'M7 56L14 54.6L34 56.4L56.4 55.6L55.4 59H8.6Z'), line('steelDark', 0.9, 'M8 56L14 55L33 56.8'), fill('void', stamp('m0 0l-2.4 -6l1.6 -4l3 3l.6 7z', [20.4, 59, 1.2])), fill('mana', stamp('m0 0l-2.4 -6l1.6 -4l3 3l.6 7z', [20.6, 58.4])), fill('manaLight', 'M18.8 52.6L19.8 49L20.4 57Z'),
  fill('gold', box(27, 3.4, 1.4, 1.4) + box(36.6, 2.6, 1.6, 1.6) + box(41, 9, 1.4, 1.4) + box(20, 11.4, 1.2, 1.2)),
]);
