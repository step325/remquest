/** Montagne: una funzione sola, che ogni volta le spezza in modo diverso. */

import type { ColorName, Shape } from './art';
import { dice, fill, line } from './scenes_b_kit';

/** Il profilo spezzato da `a` a `b`, con le tacche verso l'esterno */
function ridge(seed: number, [x0, y0]: readonly number[], [x1, y1]: readonly number[], cuts: number, wild: number): string {
  const roll = dice(seed);
  return Array.from({ length: cuts }, (_, i) => {
    const t = (i + 1) / (cuts + 1);
    const push = (roll() - 0.5) * wild;
    return `L${(x0 + (x1 - x0) * t + push).toFixed(1)} ${(y0 + (y1 - y0) * t + push * 0.6).toFixed(1)}`;
  }).join('');
}

type Tones = readonly [shade: ColorName, rock: ColorName, snowShade: ColorName, snow: ColorName];

/** Una montagna: roccia, versante in ombra, neve a lingue, creste minori */
export function peak(seed: number, x: number, top: number, half: number, tones: Tones, base = 138): Shape[] {
  const [shade, rock, snowShade, snow] = tones;
  const h = base - top;
  const at = (dx: number, dy: number) => `${(x + dx * half).toFixed(1)} ${(top + dy * h).toFixed(1)}`;
  const left = ridge(seed, [x - half, base], [x, top], 7, 7);
  const right = ridge(seed + 9, [x, top], [x + half, base], 7, 7);
  const spine = `L${at(0.09, 0.18)}L${at(-0.04, 0.34)}L${at(0.12, 0.52)}L${at(0.02, 0.72)}L${at(0.16, 1)}`;
  return [
    fill(rock, `M${at(-1, 1)}${left}L${at(0, 0)}${right}L${at(1, 1)}Z`),
    fill(shade, `M${at(0, 0)}${right}L${at(1, 1)}L${at(0.16, 1)}L${at(0.02, 0.72)}L${at(0.12, 0.52)}L${at(-0.04, 0.34)}L${at(0.09, 0.18)}Z`),
    fill(snow, `M${at(0, 0)}${spine}L${at(-0.02, 0.8)}L${at(-0.1, 0.56)}L${at(-0.16, 0.74)}L${at(-0.2, 0.48)}L${at(-0.3, 0.68)}L${at(-0.3, 0.44)}L${at(-0.4, 0.55)}L${at(-0.34, 0.36)}L${at(-0.18, 0.2)}Z`),
    fill(snowShade, `M${at(0, 0)}L${at(0.09, 0.18)}L${at(-0.04, 0.34)}L${at(0.12, 0.52)}L${at(0.2, 0.42)}L${at(0.3, 0.58)}L${at(0.28, 0.36)}L${at(0.4, 0.5)}L${at(0.3, 0.28)}L${at(0.14, 0.12)}Z`),
    line(snow, 1.2, `M${at(-0.62, 0.72)}L${at(-0.5, 0.6)}L${at(-0.46, 0.76)}M${at(-0.74, 0.86)}L${at(-0.62, 0.78)}L${at(-0.56, 0.92)}M${at(-0.3, 0.8)}L${at(-0.24, 0.92)}`, 0.8),
    line(snowShade, 1.1, `M${at(0.44, 0.62)}L${at(0.54, 0.76)}L${at(0.5, 0.9)}M${at(0.62, 0.7)}L${at(0.74, 0.88)}M${at(0.3, 0.7)}L${at(0.36, 0.88)}M${at(0.18, 0.64)}L${at(0.24, 0.8)}`, 0.8),
    line(rock, 1, `M${at(-0.08, 0.22)}L${at(-0.14, 0.36)}M${at(-0.02, 0.44)}L${at(-0.07, 0.52)}M${at(-0.24, 0.4)}L${at(-0.26, 0.5)}`, 0.7),
  ];
}
