/**
 * Il segno comune del reparto musica: un disco in vinile che spunta da dietro
 * l'oggetto in copertina. E' sempre lo stesso disco; cambiano solo il posto e i
 * tre toni dell'etichetta, che riprendono il colore del brano.
 *
 * Uso:
 *   export const ART_CAT = cover(
 *     { x: 46, y: 18, label: ['flameDark', 'flame', 'flameLight'] },
 *     [outline(SAGOMA), fill(SAGOMA, 'flame'), ...],
 *   );
 *
 * - `x`, `y`: il centro del disco. Tenerlo fra 18 e 46.6 in orizzontale e non
 *   sopra 17 in verticale, o il bordo esce dalla tela (raggio 15 + contorno).
 * - L'oggetto davanti si porta il proprio contorno `void`: deve lasciare
 *   scoperto almeno un terzo del disco, meglio se con un pezzo di etichetta.
 * - I tracciati usano solo M L H V Q C Z e gli archi `a` di `disc`: `cover` li
 *   riscrive a passi relativi per stare nei 9 KB, e altri comandi si rompono.
 */

import type { Art, ColorName, Shape } from './art';
import { gon, wedge } from './decor_kit';
import { frame } from './goods_frames_kit';
import { disc, fill, line } from './props_base';

export { box, gon, star, ticks, wedge } from './decor_kit';
export { each, inked, move, placed } from './goods_frames_kit';
export { disc, fill, line, outline } from './props_base';

export interface Vinyl {
  readonly x: number;
  readonly y: number;
  readonly label: readonly [dark: ColorName, mid: ColorName, light: ColorName];
}

const R = 15;

/** Il filo di luce sul bordo in alto a sinistra */
const rim = (x: number, y: number): string =>
  `M${[190, 208, 226, 244, 262]
    .map((deg) => (deg * Math.PI) / 180)
    .map((a) => `${(x + (R - 0.8) * Math.cos(a)).toFixed(1)} ${(y + (R - 0.8) * Math.sin(a)).toFixed(1)}`)
    .join('L')}`;

/** Solo il disco, per chi vuole infilarlo fra due strati invece che dietro a tutto */
export const vinyl = ({ x, y, label: [dark, mid, light] }: Vinyl): Shape[] => [
  fill(gon(x, y, R + 2, 24), 'void'),
  fill(gon(x, y, R, 24), 'steelDark'),
  // Due spicchi opposti: e' il riflesso che fa riconoscere un vinile
  fill(wedge(x, y, 6, R, 200, 250) + wedge(x, y, 6, R, 20, 70), 'steelMid'),
  fill(wedge(x, y, 6, R - 1, 217, 233), 'steel'),
  line(gon(x, y, 12.4, 20) + gon(x, y, 9.6, 16), 'night', 0.8),
  line(rim(x, y), 'steelLight', 1),
  fill(gon(x, y, 6.4, 12), 'void'),
  fill(gon(x, y, 5.6, 12), mid),
  fill(wedge(x, y, 0, 5.6, 0, 90), dark),
  fill(wedge(x, y, 2, 5.6, 190, 260), light),
  fill(disc(x, y, 1.3), 'void'),
];

/** Una copertina: il disco dietro, l'oggetto del brano davanti */
export const cover = (record: Vinyl, front: readonly Shape[]): Art => frame([...vinyl(record), ...front]);
