/** Lo scaffale delle pozioni, con le sue boccette. */

import { type Art, type Shape, art } from './art';
import { box, fill, gon, line, outline } from './decor_kit';
import { AMBER, BLUE, GREEN, PURPLE, RED, type Tones } from './decor_tones';

type Glass = 'round' | 'cone' | 'tall';
const BODY: Readonly<Record<Glass, (x: number, y: number, r: number) => readonly [glass: string, liquid: string, glint: string]>> = {
  round: (x, y, r) => [
    `M${x - 1.6} ${y - 2 * r - 2}H${x + 1.6}V${y - 2 * r + 0.6}L${x + r} ${y - r - 1}V${y - 1.6}L${x + r - 1.6} ${y}H${x - r + 1.6}L${x - r} ${y - 1.6}V${y - r - 1}L${x - 1.6} ${y - 2 * r + 0.6}Z`,
    `M${x - r} ${y - r}H${x + r}V${y - 1.6}L${x + r - 1.6} ${y}H${x - r + 1.6}L${x - r} ${y - 1.6}Z`,
    `M${x - r + 1.2} ${y - r + 0.6}V${y - 2.2}`,
  ],
  cone: (x, y, r) => [
    `M${x - 1.6} ${y - 2 * r - 2}H${x + 1.6}V${y - r - 1}L${x + r} ${y - 1}V${y}H${x - r}V${y - 1}L${x - 1.6} ${y - r - 1}Z`,
    `M${x - r * 0.62} ${y - r * 0.7}H${x + r * 0.62}L${x + r} ${y - 1}V${y}H${x - r}V${y - 1}Z`,
    `M${x - 1.4} ${y - r + 0.4}L${x - r + 1.6} ${y - 1.6}`,
  ],
  tall: (x, y, r) => [
    `M${x - 1.4} ${y - 2 * r - 2}H${x + 1.4}V${y - 2 * r}L${x + r * 0.7} ${y - 2 * r + 1.4}V${y}H${x - r * 0.7}V${y - 2 * r + 1.4}L${x - 1.4} ${y - 2 * r}Z`,
    `M${x - r * 0.7} ${y - 1.3 * r}H${x + r * 0.7}V${y}H${x - r * 0.7}Z`,
    `M${x - r * 0.7 + 1} ${y - 1.3 * r + 1}V${y - 1.4}`,
  ],
};
const tidy = (d: string): string => d.replace(/\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));

/** Una boccetta: vetro, pozione, tappo di sughero e riflesso */
function potion(kind: Glass, x: number, y: number, r: number, [dark, base, light]: Tones): Shape[] {
  const [glass, liquid, glint] = BODY[kind](x, y, r).map(tidy);
  return [
    { d: glass, fill: 'steelLight', stroke: 'void', width: 1.8 },
    fill(base, liquid),
    fill(dark, tidy(`M${x + r * 0.2} ${y}L${x + r * 0.62} ${y - r * 0.6}V${y}Z`)),
    fill('wood', box([x - 1.8, y - 2 * r - 3.4, 3.6, 2])),
    line(light, 0.9, glint),
  ];
}

/** Pozioni: quella rovesciata sta educando il ripiano di sotto */
export const POTIONS: Art = art([
  outline('M7 60L7 14L12 7L20 3L44 3L52 7L57 14L57 60Z', box([4, 22, 56, 3], [4, 39.6, 56, 3], [4, 56.6, 56, 3.4])),
  fill('woodMid', 'M7 60L7 14L12 7L20 3L44 3L52 7L57 14L57 60Z'),
  fill('woodLight', 'M7 60L7 14L12 7L20 3L44 3L43 4.6H20.6L13 8L8.4 14.6V60Z'),
  fill('woodDark', 'M57 60L57 14L52 7L44 3L43 4.6L51 8.4L55.6 14.8V60Z'),
  fill('night', 'M11 57V15L15 10L21 7H43L49 10L53 15V57Z'),
  fill('steelDark', 'M11 57V15L15 10L21 7H34L20 24L16 57Z', 0.6),
  // Luna intagliata in cima
  fill('void', gon(32, 6, 4.2)),
  fill('gold', gon(32, 6, 3)),
  fill('void', gon(33.4, 5.2, 2.2)),
  // Ragnatela
  line('steel', 0.7, 'M53 15L43 7M53 15L46.6 17M53 15L49 21.4M46 9.4L47.8 13.4L47.6 16.8M49.4 12L50.2 14.4L49.8 16.2L50.4 18.8M47.6 16.8L49.6 20.6'),
  // Primo ripiano
  ...potion('round', 17, 22, 4.6, GREEN),
  ...potion('tall', 26, 22, 4.4, RED),
  ...potion('cone', 35.6, 22, 5, PURPLE),
  ...potion('round', 45.4, 22, 3.4, AMBER),
  // Secondo: barattolo con l'occhio, teschio sul veleno
  ...potion('tall', 15.6, 39.4, 4.6, BLUE),
  fill('void', box([21.4, 27.6, 11.4, 12])),
  fill('skyLight', box([22.4, 30, 9.4, 9.4])),
  fill('leafLight', box([22.4, 31.6, 9.4, 7.8])),
  fill('steelMid', box([21.8, 27.8, 10.6, 2.6])),
  fill('steelLight', box([21.8, 27.8, 10.6, 0.8])),
  fill('white', gon(27, 35.4, 3.2)),
  fill('sky', gon(26.4, 35.4, 1.8)),
  fill('void', gon(26, 35.4, 0.9)),
  line('blood', 0.6, 'M29.8 34L28.6 34.6M29.8 36.8L28.6 36.4'),
  ...potion('round', 39.6, 39.4, 4.8, PURPLE),
  fill('boneLight', 'M37.6 35.4L38.6 34.4H40.6L41.6 35.4L41 37L40.8 38.2H38.4L38.2 37Z'),
  fill('void', box([38.4, 35.6, 0.9, 0.9], [40, 35.6, 0.9, 0.9])),
  // Rovesciata, che cola
  fill('void', 'M44.6 35.6L48 35.6L49.6 33L53 33L53 40L49.6 40L48 38.4L44.6 38.6Z'),
  fill('flame', 'M46 36.4H48.4L50 34.2H52.4V39H50L48.4 37.8H46Z'),
  fill('flameLight', 'M48.4 36.4L50 34.2H52.4L50.6 35.6Z'),
  // Terzo: cassetta di fiale, mortaio, candela
  ...potion('cone', 17.6, 56.4, 5.6, AMBER),
  fill('steelMid', 'M25.6 49.4H37.4L36.4 53.6L34 56.4H29L26.6 53.6Z'),
  fill('steel', 'M25.6 49.4H31L30.4 56.4H29L26.6 53.6Z'),
  fill('steelLight', box([25, 48.4, 13, 1.6])),
  line('void', 3, 'M33 48L37 43.4'),
  line('woodLight', 1.7, 'M33 48L37 43.4'),
  fill('leaf', 'M27 48.4L28.4 46L30.4 47L32 45.8L33 48.4Z'),
  ...potion('tall', 43, 56.4, 4.4, GREEN),
  ...potion('round', 49.6, 56.4, 3, RED),
  // Ripiani
  fill('wood', box([4, 22, 56, 3.2], [4, 39.6, 56, 3.2], [4, 56.6, 56, 3.4])),
  fill('woodLight', box([4, 22, 56, 1], [4, 39.6, 56, 1], [4, 56.6, 56, 1])),
  fill('woodDark', box([4, 24.4, 56, 0.8], [4, 42, 56, 0.8], [4, 59.2, 56, 0.8])),
  line('woodDark', 0.7, 'M8 23.6H14M30 23.6H37M46 41.2H50M12 41.2H20M24 58.4H33M50 58.4H55'),
  // Etichette appese e colata
  fill('bone', box([15, 22.8, 4.4, 2.6], [33.6, 22.8, 4.4, 2.6], [13.4, 40.4, 4.4, 2.6], [37.4, 40.4, 4.4, 2.6])),
  line('boneDark', 0.6, 'M16 24H18.4M34.6 24H37M14.4 41.6H16.8M38.4 41.6H40.8'),
  fill('flame', 'M44.4 39.4H47.6L47.4 45.4Q46.6 47 45.8 45.4V43.6L44.6 43Z'),
  fill('flameLight', box([45, 39.8, 0.8, 2.6])),
]);
