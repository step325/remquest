/** Le fiamme: bruciano verso l'alto da qualunque lato, e una salamandra ci dorme. */

import type { Art } from './art';
import { type Point, around, frame, inked, placed, pt } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

/** Angolo, altezza e piega di ogni lingua; quelle di lato sono le piu' alte */
const TONGUES: readonly (readonly [deg: number, tall: number, lean: number])[] = [
  [204, 9, -2], [226, 14, -5], [246, 15, 4], [262, 17, -4], [280, 16, 4], [298, 17, -3],
  [318, 13, -1], [335, 9, 2], [350, 6.6, -1.6], [6, 7.6, 1.6], [22, 8.6, -2], [40, 12, 2],
  [60, 17, 3], [78, 15, -4], [96, 17, 4], [114, 15, -4], [134, 15, 5], [156, 9, 2],
];

/** Una lingua di fuoco: parte dal giro, si allarga e poi il calore la tira su */
function tongue([deg, tall, lean]: (typeof TONGUES)[number], size: number): string {
  const wide = 12 * size;
  const [a, b] = [around(deg - wide, 23.4), around(deg + wide, 23.4)];
  const [x, y] = around(deg, 25 + 2.4 * size);
  const tip: Point = [Math.min(62.6, Math.max(1.4, x + lean * size)), Math.max(1.2, y - tall * size)];
  const [outA, outB] = [around(deg - wide * 0.9, 28), around(deg + wide * 0.9, 28)];
  return `M${pt(a)}Q${pt(outA)} ${pt(tip)}Q${pt(outB)} ${pt(b)}Q${pt([x, y + 2])} ${pt(a)}Z`;
}
const fire = (size: number, from = 0, to = TONGUES.length): string =>
  TONGUES.slice(from, to).map((t) => tongue(t, size)).join('');

/** Le braci in basso: quello che resta di un libro di testo */
const COALS = 'M12 56L17 51.6L24 53L29 51.4L35 53L41 51.4L47 53L52 56L49 61H15Z';

const BODY = 'M22 57Q21 52.6 26 52.4Q31 53.6 36 52.4Q42 51.4 45 55Q50 58.6 54 55.4Q57 52.6 55 50Q59.6 51 58.4 56Q55.6 62 47.6 61.4H25Q22.4 60.4 22 57Z';

const LOG = 'M-8 -2.6H7Q9 0 7 2.6H-8Q-9.6 0 -8 -2.6Z';

export const FLAMES_ART: Art = frame([
  outline(fire(1), 3),
  fill(fire(1), 'blood'),
  fill(fire(0.72), 'flame'),
  fill(fire(0.46, 1, 17), 'gold'),
  fill(fire(0.26, 2, 16), 'goldLight'),
  // I ceppi, incrociati negli angoli
  ...placed([
    ...inked(LOG, 'woodMid'),
    fill('M-8 -2.6H7L7.8 -1.2H-8.6Z', 'wood'),
    fill('M-8 1.2H7.6L7 2.6H-8Z', 'woodDark'),
    line('M-6 0H-2M1 0.4H4', 'woodDark', 0.9),
    fill(disc(7, 0, 2.4), 'woodLight'),
    line('M7 -0.8V0.8', 'woodMid', 1),
    line('M-7 -1.4L-4 -2M-1 2L1.6 1.8', 'flame', 1),
  ], { x: 10.6, y: 58.4, turn: -14 }, { x: 53, y: 59.6, turn: 194 }),
  ...inked(COALS, 'night'),
  line('M17 51.6L20 55.4L15 58.6M47 53L46 57L49 59', 'flame', 1.4),
  // La salamandra: coda arrotolata, un occhio aperto per educazione
  ...inked(BODY, 'flameDark'),
  fill('M22 57Q21 52.6 26 52.4Q31 53.6 36 52.4Q42 51.4 45 55Q50 58.6 54 55.4Q50 60 44 58.6Q34 56 22 57Z', 'flame'),
  line('M23 54.4Q25 53 27 53.6M32 54Q38 52.4 42.6 54.4', 'flameLight', 1),
  line('M31 56V56.1M35 55.4V55.5M39 55.4V55.5M43 57V57.1M47 59.2V59.3M52 58.8V58.9M56 55.6V55.7', 'void', 1.9),
  line('M29.6 60.6L28 62.4M41 60.6L43 62.4', 'void', 3.6),
  line('M29.6 60.4L28 62M41 60.4L43 62', 'flame', 1.6),
  fill(disc(25.6, 55, 1.7), 'void'),
  fill(disc(25.6, 55, 1.2), 'goldLight'),
  line('M25.6 54.6V55.4', 'void', 0.8),
  line('M22.4 58.2Q24 59 26.4 58.4', 'void', 0.9),
  // Faville, e una pagina che vola via gia' bruciata
  line('M14 2.6V2.7M51 2V2.1M2 22V22.1M62.4 17V17.1M38.6 1.6V1.7', 'gold', 1.5),
  line('M23 1.8V1.9M61.4 5V5.1M2.2 7V7.1', 'flame', 1.9),
  outline('M54.6 6L59.4 3.6L61.6 9L57 11.4Z', 2),
  fill('M54.6 6L59.4 3.6L61.6 9L57 11.4Z', 'bone'),
  fill('M61.6 9L57 11.4L56 9L58 9.4L59 7.6Z', 'woodDark'),
  line('M56.6 6.6L59 5.4', 'boneDark', 0.8),
]);
