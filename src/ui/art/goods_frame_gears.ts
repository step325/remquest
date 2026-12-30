/** Gli ingranaggi: girerebbero tutti, se qualcuno ritrovasse la chiave inglese. */

import type { Art, ColorName, Shape } from './art';
import { frame, path, type Point, round } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

/** Una ruota dentata: quattro punti per dente, un po' piu' stretti in cima */
function wheel(x: number, y: number, r: number, teeth: number, tooth: number, skip = -1): string {
  const points: Point[] = [];
  for (let i = 0; i < teeth; i++) {
    const at = (k: number, radius: number): void => {
      const a = ((i + k) / teeth) * 2 * Math.PI;
      points.push([x + radius * Math.sin(a), y - radius * Math.cos(a)]);
    };
    const top = i === skip ? r + tooth * 0.3 : r + tooth;
    at(-0.3, r);
    at(-0.17, top);
    at(0.17, top);
    at(0.3, r);
  }
  return path(points);
}

interface Metal { dark: ColorName; base: ColorName; light: ColorName }
const BRASS: Metal = { dark: 'goldDark', base: 'goldMid', light: 'gold' };
const STEEL: Metal = { dark: 'steelMid', base: 'steel', light: 'steelLight' };
const COPPER: Metal = { dark: 'flameDark', base: 'flame', light: 'flameLight' };

/** L'arco in luce, in alto a sinistra */
const shine = (x: number, y: number, r: number): string => {
  const k = round(r * 0.7);
  return `M${round(x - r)} ${y}A${r} ${r} 0 0 1 ${round(x + k)} ${round(y - k)}`;
};

interface Gear { x: number; y: number; r: number; teeth: number; metal: Metal; skip?: number }

const teethOf = ({ x, y, r, teeth, skip }: Gear): string => wheel(x, y, r, teeth, r * 0.24, skip);
const hubs = (gears: readonly Gear[], ratio: number): string =>
  gears.map(({ x, y, r }) => disc(x, y, round(r * ratio))).join('');

/** Tre razze che passano dal perno, girate un po' diverse per ogni ruota */
const spokes = ({ x, y, r }: Gear): string =>
  [0, 60, 120].map((deg) => {
    const a = (deg * Math.PI) / 180 + r;
    const [dx, dy] = [Math.sin(a) * r * 0.66, Math.cos(a) * r * 0.66];
    return `M${round(x - dx)} ${round(y - dy)}L${round(x + dx)} ${round(y + dy)}`;
  }).join('');

/** Le ruote non si coprono fra loro: quello che e' nero si disegna tutto insieme */
const train = (gears: readonly Gear[]): readonly Shape[] => [
  outline(gears.map(teethOf).join(''), 2.8),
  ...gears.flatMap((g) => [
    fill(teethOf(g), g.metal.base),
    line(shine(g.x, g.y, round(g.r * 0.88)), g.metal.light, round(g.r * 0.2)),
  ]),
  fill(hubs(gears, 0.66), 'void'),
  ...gears.map((g) => line(spokes(g), g.metal.dark, round(g.r * 0.22))),
  ...gears.map((g) => fill(hubs([g], 0.32), g.metal.light)),
  fill(hubs(gears, 0.14), 'void'),
];

const RING = wheel(32, 32, 26.8, 16, 3);

/** La maglia della catena, che scende sul fianco sinistro */
const CHAIN = [21, 25.6, 30.2, 34.8, 39.4].map((y, i) => `M${i % 2 ? 3 : 2.4} ${y}V${y + 2}`).join('');

export const GEARS_ART: Art = frame([
  fill(disc(32, 32, 31.4), 'void'),
  fill(RING, 'steelMid'),
  fill(disc(32, 32, 26.8), 'steelDark'),
  line(shine(32, 32, 25.6), 'steel', 1.6),
  // Il vuoto in mezzo: dietro allo stemma resta il meccanismo in ombra
  fill(disc(32, 32, 23), 'void'),
  fill(disc(32, 32, 21.6), 'steelDark'),
  line('M32 11V53M11 32H53M17 17L47 47M47 17L17 47', 'void', 4),
  line('M32 11V53M11 32H53M17 17L47 47M47 17L17 47', 'steelMid', 1.6),
  // Bulloni attorno alla corona
  line('M32 7V7.1M52.6 18V18.1M57 29V29.1M56 40V40.1M20.4 9.8V9.9M7.4 26V26.1M8 40V40.1M26 56.4V56.5', 'void', 2.8),
  line('M31.7 6.7V6.8M52.3 17.7V17.8M56.7 28.7V28.8M55.7 39.7V39.8M20.1 9.5V9.6M25.7 56.1V56.2', 'steelLight', 1.3),
  { d: CHAIN, stroke: 'void', width: 5.6 },
  line(CHAIN, 'goldMid', 3.4),
  line(CHAIN, 'void', 1),
  // Tubo di rame con la valvola
  line('M36 59.8H46Q50 59.8 50 56', 'void', 6),
  line('M36 59.8H46Q50 59.8 50 56', 'flameDark', 3.6),
  line('M36 59H46Q48.8 59 49.2 56.4', 'flameLight', 1),
  line('M41 57.6V61.8', 'void', 3.4),
  line('M41 58V61.4', 'gold', 1.6),
  // A quella grande manca un dente, ed e' il motivo del rumore
  ...train([
    { x: 10.4, y: 53, r: 8.2, teeth: 10, metal: BRASS, skip: 6 },
    { x: 54.6, y: 53.4, r: 7, teeth: 8, metal: STEEL },
    { x: 55.4, y: 10.4, r: 6.6, teeth: 8, metal: COPPER },
    { x: 9, y: 11.6, r: 6.4, teeth: 8, metal: STEEL },
    { x: 18.4, y: 4.6, r: 3.2, teeth: 6, metal: BRASS },
  ]),
  // Il manometro: la lancetta e' sul rosso da un pezzo, e regge
  outline(disc(32, 5.4, 4.6), 2.6),
  fill(disc(32, 5.4, 4.6), 'goldMid'),
  line('M28.4 5.4A3.6 3.6 0 0 1 33 1.8', 'goldLight', 1.1),
  fill(disc(32, 5.4, 3.3), 'boneLight'),
  line('M33.6 3.4A2.6 2.6 0 0 1 34.4 6.4', 'blood', 1.2),
  line('M32 5.6L34 4', 'void', 1),
  // La chiave inglese dimenticata, e l'olio che cola
  line('M60.4 46L61.4 32', 'void', 4.6),
  line('M60.4 46L61.4 32', 'steelLight', 2.2),
  outline('M59.6 31.6L58.8 27.4L60.6 29.4H62L62.8 27L63 31.4Z', 2),
  fill('M59.6 31.6L58.8 27.4L60.6 29.4H62L62.8 27L63 31.4Z', 'steelLight'),
  fill('M15 57.6Q17 60.4 15.4 62.6Q13.4 63 13 61Q13.2 59.6 15 57.6Z', 'void'),
]);
