/** Le ruote della torre dell'orologio: come sono fatte e come s'incastrano. */

import type { ColorName, Shape } from './art';
import { box, disc, fill, gear, line, spokes } from './scenes_b_kit';

export interface Wheel {
  x: number;
  y: number;
  r: number;
  teeth: number;
  /** Frazione di dente di sfasamento, perche' i denti s'incastrino */
  turn: number;
  metal: readonly [shade: ColorName, base: ColorName, light: ColorName];
  arms: number;
}

const BRASS = ['goldDark', 'goldMid', 'gold'] as const;
const IRON = ['steelDark', 'steelMid', 'steel'] as const;
const COPPER = ['flameDark', 'flame', 'flameLight'] as const;

/*
 * Tre ruote che si toccano davvero: i denti sono in proporzione ai raggi
 * (24, 16, 12), e hud_scenes_b.css le fa girare nello stesso rapporto.
 */
export const BIG: Wheel = { x: 206, y: 70, r: 34, teeth: 24, turn: 0, metal: BRASS, arms: 6 };
export const MID: Wheel = { x: 261.5, y: 93, r: 22, teeth: 16, turn: 0.001, metal: IRON, arms: 5 };
export const SMALL: Wheel = { x: 168.7, y: 109.2, r: 16, teeth: 12, turn: 0.858, metal: COPPER, arms: 4 };

export function wheel({ x, y, r, teeth, turn, metal, arms }: Wheel): Shape[] {
  const [shade, base, light] = metal;
  const hub = r * 0.24;
  const inner = r * 0.7;
  return [
    fill('void', gear(x, y, r + 1.4, teeth, 4.6, turn) + disc(x, y, inner - 1.4, true)),
    fill(shade, gear(x, y, r, teeth, 4, turn) + disc(x, y, inner, true)),
    fill(base, disc(x, y, r - 1) + disc(x, y, inner + 1.6, true)),
    line(shade, 1, disc(x, y, r * 0.86)),
    line('void', r * 0.2, spokes(x, y, hub, inner + 1, arms, turn)),
    line(base, r * 0.11, spokes(x, y, hub, inner + 1.6, arms, turn)),
    line(light, 0.8, spokes(x, y, hub + 1, inner, arms, turn + 0.03), 0.8),
    fill(shade, spokes(x, y, r * 0.86, r * 0.86, arms, turn).replace(/M([-\d.]+) ([-\d.]+)L[-\d. ]+/g, (_, a, b) => disc(Number(a), Number(b), 1.5))),
    fill('void', disc(x, y, hub + 1.4)),
    fill(shade, disc(x, y, hub)),
    fill(light, disc(x, y, hub * 0.62)),
    fill('void', box(x - hub * 0.4, y - 0.6, hub * 0.8, 1.2)),
  ];
}

/** La luce non gira con la ruota: un filo fermo in alto a sinistra */
export const glint = ({ x, y, r, metal }: Wheel): Shape =>
  line(metal[2], 1.3, `M${(x - r * 0.9).toFixed(1)} ${(y - r * 0.22).toFixed(1)}A${r * 0.93} ${r * 0.93} 0 0 1 ${(x - r * 0.1).toFixed(1)} ${(y - r * 0.92).toFixed(1)}`);
