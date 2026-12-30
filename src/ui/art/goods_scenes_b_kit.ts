/** Gli attrezzi dei diorami: quelli delle scene, piu' il contorno delle figure. */

import type { Shape } from './art';

export { box, disc, fill, gear, line, spokes, stamp } from './scenes_b_kit';

/** La sagoma scura che stacca il diorama dalla nicchia, qualunque sia il tema */
export const contourOf = (d: string): Shape => ({ d, fill: 'void', stroke: 'void', width: 3 });

const round = (n: number) => Math.round(n * 10) / 10;

/** Sposta e scala un tracciato qualsiasi, archi e comandi relativi compresi */
function resize(d: string, x: number, y: number, s: number): string {
  return [...d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)]
    .map(([, cmd, args]) => {
      const absolute = cmd === cmd.toUpperCase();
      const kind = cmd.toUpperCase();
      const nums = (args.match(/-?\d*\.?\d+/g) ?? []).map(Number);
      const moved = nums.map((n, i) => {
        // Arco: due raggi, tre valori che non sono lunghezze, poi il punto
        const slot = kind === 'A' ? i % 7 : kind === 'V' ? 6 : kind === 'H' ? 5 : 5 + (i % 2);
        if (slot < 2) return round(n * s);
        if (slot < 5) return n;
        const shift = absolute ? (slot === 5 ? x : y) : 0;
        return round(n * s + shift);
      });
      return cmd + moved.join(' ');
    })
    .join('');
}

/** Il modellino, rimpicciolito; i tratti un poco meno, o in vetrina sparirebbero */
export const model = (shapes: readonly Shape[], x: number, y: number, s: number): Shape[] =>
  shapes.map((shape) => ({
    ...shape,
    d: resize(shape.d, x, y, s),
    ...(shape.width === undefined ? {} : { width: round(shape.width * s * 1.1) }),
  }));
