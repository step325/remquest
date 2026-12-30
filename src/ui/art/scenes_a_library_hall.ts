/** Il pezzo unico della biblioteca: la galleria che non finisce, la scala, il leggio. */

import type { ColorName, Shape } from './art';
import { dice, disc, fill, line, many, rect, spread, whole } from './scenes_a_kit';

/** Punto di fuga: dietro ai combattenti, a mezza altezza */
const EYE = 84;
const n = (v: number) => Math.round(v * 10) / 10;
/** Un punto della galleria: `s` e' quanto e' grande a quella profondita' */
const px = (x: number, s: number) => n(x * s);
const py = (y: number, s: number) => n(EYE + (y - EYE) * s);
const depth = (step: number) => 1 / (1 + step * 0.34);

/** Il bordo dell'arcata, aperto in basso: la passatoia ci corre sotto */
const rib = (s: number): string =>
  `M${px(-104, s)} ${py(138, s)}V${py(56, s)}Q${px(-102, s)} ${py(2, s)} 0 ${py(-2, s)}Q${px(102, s)} ${py(2, s)} ${px(104, s)} ${py(56, s)}V${py(138, s)}`;
const archway = (s: number): string => `${rib(s)}Z`;

/** I libri lungo le due pareti, in prospettiva: una tinta per volta */
function wallBooks(hue: number): string {
  const roll = dice(211);
  let out = '';
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 18; i++) {
      const near = depth(i * 0.35);
      const away = depth(i * 0.35 + 0.29);
      const low = 60 + k * 24;
      const high = low - roll(13, 19);
      const mine = Math.floor(roll(0, 4.99)) === hue;
      const side = i % 2 ? 1 : -1;
      if (mine) out += [-1, 1].filter((w) => w === side || k % 2).map((w) =>
        `M${px(104 * w, near)} ${py(low, near)}V${py(high, near)}L${px(104 * w, away)} ${py(high, away)}V${py(low, away)}Z`).join('');
    }
  }
  return whole(out);
}
const HUES: readonly ColorName[] = ['bloodMid', 'leafDark', 'skyDark', 'goldDark', 'manaMid'];
const END = depth(7);

const HALL: readonly Shape[] = [
  fill('woodDark', archway(1)),
  fill('night', archway(1), 0.5),
  ...HUES.map((hue, i) => fill(hue, wallBooks(i), 0.5)),
  // Ripiani che corrono verso il fondo
  line('woodMid', 1, [36, 60, 84, 108, 132].map((y) =>
    `M-104 ${y}L${px(-104, END)} ${py(y, END)}M104 ${y}L${px(104, END)} ${py(y, END)}`).join('')),
  // Pavimento e passatoia
  fill('woodDark', `M-104 138L${px(-104, END)} ${py(138, END)}H${px(104, END)}L104 138Z`),
  fill('bloodDark', `M-52 138L${px(-52, END)} ${py(138, END)}H${px(52, END)}L52 138Z`),
  line('goldDark', 0.9, `M-46 138L${px(-46, END)} ${py(138, END)}M46 138L${px(46, END)} ${py(138, END)}`),
  // Arcate, dalla piu' lontana
  ...[5, 3.4, 2.1, 1.1, 0.4].map((step) => line('woodMid', n(5 * depth(step)), rib(depth(step)))),
  ...[3.4, 2.1, 1.1, 0.4].map((step) => line('wood', 0.7, rib(depth(step) * 1.03))),
  // In fondo una finestra, appena accesa
  fill('goldDark', archway(END)),
  fill('goldMid', archway(END * 0.7), 0.3),
  line('woodDark', 0.9, `M0 ${py(0, END)}V${py(138, END)}M${px(-104, END)} ${EYE}H${px(104, END)}M${px(-100, END)} 76H${px(100, END)}`),
  fill('goldMid', disc(0, EYE, 38, 32), 0.07),
  // Lampade appese all'asse della galleria
  line('void', 0.9, 'M0 0V34M0 40V56'),
  fill('goldDark', 'M-7 40L-4 34H4L7 40ZM-3.6 58L-2 55H2L3.6 58Z'),
  fill('goldMid', rect(-5, 40, 10, 2) + rect(-2.4, 58, 4.8, 1.2)),
  fill('night', archway(1), 0.22),
  // Cornice dell'arco
  line('void', 13, 'M-112 139V56Q-110 -6 0 -10Q110 -6 112 56V139'),
  line('woodDark', 10, 'M-112 139V56Q-110 -6 0 -10Q110 -6 112 56V139'),
  line('woodMid', 5, 'M-114 139V56Q-112 -8 0 -12Q108 -8 110 56V139'),
  line('goldDark', 1.2, 'M-106.6 138V56Q-105 0 0 -4Q105 0 106.6 56V138'),
  line('wood', 0.9, 'M-116.4 138V56Q-114 -8 -40 -13'),
  fill('goldDark', rect(-119, 128, 14, 11) + rect(105, 128, 14, 11) + rect(-119, 54, 14, 5) + rect(105, 54, 14, 5)),
  line('goldMid', 1, 'M-119 128.6H-105M105 128.6H119M-119 54.6H-105M105 54.6H119M-119 132H-105M105 132H119'),
];

const LADDER: readonly Shape[] = [
  line('void', 6, 'M-186 141L-168 -4M-156 141L-144 -4'),
  line('void', 4.4, spread(9, 1, (i) => `M${n(-183.6 + i * 2)} ${126 - i * 15}H${n(-156 + i * 1.25)}`)),
  line('woodMid', 3.2, 'M-186 140L-168 -4M-156 140L-144 -4'),
  line('wood', 2.2, spread(9, 1, (i) => `M${n(-183.6 + i * 2)} ${126 - i * 15}H${n(-156 + i * 1.25)}`)),
  line('woodLight', 0.9, 'M-187 138L-169.2 -4M-157 138L-145.2 -4'),
  fill('goldMid', disc(-186, 139, 3) + disc(-156, 139, 3)),
  fill('void', disc(-186, 139, 1.2) + disc(-156, 139, 1.2)),
  // Il fantasma bibliotecario, seduto sul piolo coi suoi occhiali
  { d: 'M-181 92Q-184 66 -169 64Q-154 65 -155 90L-151 98L-158 96L-163 101L-168 96L-174 101L-177 95L-184 98Z', fill: 'void', stroke: 'void', width: 2.6 },
  fill('steel', 'M-181 92Q-184 66 -169 64Q-154 65 -155 90L-151 98L-158 96L-163 101L-168 96L-174 101L-177 95L-184 98Z'),
  fill('steelLight', 'M-180 91Q-182 67 -169 65Q-160 66 -157.6 74Q-168 70 -173 80L-174 97L-177 94L-182 96Z'),
  line('goldMid', 1.2, 'M-175 77.6Q-175 74 -171.6 74Q-168.4 74 -168.4 77.6Q-168.4 81 -171.6 81Q-175 81 -175 77.6ZM-165 77.6Q-165 74 -161.8 74Q-158.6 74 -158.6 77.6Q-158.6 81 -161.8 81Q-165 81 -165 77.6ZM-168.4 77H-165'),
  fill('void', disc(-171, 78, 1.2) + disc(-161.6, 78, 1.2)),
  line('steelDark', 1, 'M-168 84.4Q-166 86 -164 84.4'),
  { d: 'M-176 88H-158V99H-176Z', fill: 'leafDark', stroke: 'void', width: 1.6 },
  line('goldMid', 0.9, 'M-173.6 90.4H-160.4V96.6H-173.6ZM-169 93.4H-165'),
  fill('steelLight', disc(-176, 94, 2.2) + disc(-158, 94, 2.2)),
];

const WICKS = [[182, 88], [190, 92], [198, 88]] as const;
export const LECTERN: readonly Shape[] = [
  fill('gold', disc(166, 78, 30, 28), 0.08),
  { d: 'M140 141V136L150 132L153 100L134 95L132 88L182 78L186 86L165 99L168 132L178 136V141Z', fill: 'void', stroke: 'void', width: 3 },
  fill('woodMid', 'M140 139V136L150 132L153 98H165L168 132L178 136V139Z'),
  fill('wood', 'M140 139V136L150 132L153 98H157L156 133L150 139Z'),
  fill('woodDark', 'M178 139V136L168 132L165 98H161L163 133L170 139ZM133 92L185 82.4L186 86L165 100H153L134 95Z'),
  line('goldMid', 1.2, 'M142 136.6H176M152.6 104H165.4M152 126H167M159 108L155.6 115L159 122L162.6 115Z'),
  fill('goldDark', disc(159, 115, 1.6)),
  // Libro aperto, pagine scritte e segnalibro
  fill('bloodDark', 'M132 90L128 72L157 74L184 62L190 80L159 90Z'),
  fill('bone', 'M133 88L130 71Q146 66 157 74L159 88Q146 82 133 88Z'),
  fill('boneLight', 'M157 74Q166 62 183 61L188 78Q170 79 159 88Z'),
  fill('boneDark', 'M157 74L154 72L156 86L159 88Z', 0.7),
  line('woodMid', 0.8, 'M134 74Q144 71 153 75M135 77.6Q145 74.6 153.6 78.6M136 81Q146 78 154 82M162 74Q170 67 181 65M162.6 77.6Q171 71 182 69M163.6 81Q172 75 178 74'),
  fill('blood', 'M178 60.8H181.4L184 73L181.8 71.6L180.6 74Z'),
  // Candelabro
  line('void', 4.4, 'M190 141V104M182 98Q182 106 190 106Q198 106 198 98M184 141H196'),
  line('goldMid', 2.2, 'M190 140V104M182 98Q182 106 190 106Q198 106 198 98M184.6 140H195.4'),
  line('goldLight', 0.8, 'M189.4 138V108'),
  fill('boneLight', rect(180.4, 88, 3.2, 10) + rect(188.4, 92, 3.2, 12) + rect(196.4, 88, 3.2, 10)),
  fill('flame', many('M0 0Q-2.4 -3 0 -7Q2.4 -3 0 0Z', WICKS)),
  fill('goldLight', many('M0 -0.6Q-1 -2.4 0 -4.4Q1 -2.4 0 -0.6Z', WICKS)),
];

export const LIBRARY_CENTER: readonly Shape[] = [...HALL, ...LADDER, ...LECTERN];
