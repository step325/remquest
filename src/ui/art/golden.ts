/**
 * La versione d'oro di una figura, ricavata dalla luminosita' dei suoi colori.
 *
 * Si ridipinge invece di ridisegnare: quarantasei figure in piu' da mantenere
 * non aggiungerebbero niente, e cosi' anche un mostro nuovo ha gia' la sua.
 */

import { type Art, COLORS, type ColorName } from './art';

/** L'oro dal buio alla luce: sempre colori della tavolozza, che i temi ridipingono */
const RAMP: readonly ColorName[] = ['woodMid', 'goldDark', 'goldMid', 'gold', 'goldLight'];

/** Il contorno e i punti di luce restano com'erano: tengono la figura leggibile */
const KEPT: ReadonlySet<ColorName> = new Set<ColorName>(['void', 'night', 'white']);

/** Quanto appare chiaro un colore, da 0 a 1 */
function lightness(name: ColorName): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(COLORS[name].slice(i, i + 2), 16) / 255);
  return Math.sqrt(0.299 * r * r + 0.587 * g * g + 0.114 * b * b);
}

function gild(figure: Art): Art {
  const used = figure.shapes
    .flatMap((s) => [s.fill, s.stroke])
    .filter((n): n is ColorName => n !== undefined && !KEPT.has(n))
    .map(lightness);
  const low = Math.min(...used);
  const span = Math.max(...used) - low || 1;
  /*
   * La scala va dal piu' scuro al piu' chiaro della figura, non da nero a
   * bianco: altrimenti il cavaliere nero diventerebbe marrone invece che d'oro.
   */
  const paint = (name?: ColorName) =>
    name === undefined || KEPT.has(name)
      ? name
      : RAMP[Math.round(((lightness(name) - low) / span) ** 0.8 * (RAMP.length - 1))];
  return {
    ...figure,
    shapes: figure.shapes.map((s) => ({ ...s, fill: paint(s.fill), stroke: paint(s.stroke) })),
  };
}

const done = new WeakMap<Art, Art>();

/** La figura d'oro; la stessa figura da' sempre lo stesso oggetto */
export function goldenArt(figure: Art): Art {
  const ready = done.get(figure) ?? gild(figure);
  done.set(figure, ready);
  return ready;
}
