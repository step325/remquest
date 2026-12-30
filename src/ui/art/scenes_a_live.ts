/**
 * Quello che si muove nei campi di battaglia: uno o due gruppi per scena.
 *
 * Si spostano gruppi interi e mai i singoli pezzi: il browser ne fa un livello
 * ciascuno e non ridipinge il fondale a ogni fotogramma. Niente opacita' animata.
 */

import { type ReactNode, createElement } from 'react';
import { COLORS, type ColorName, colorVar } from './art';

export interface Drift {
  /** Classe di hud_scenes.css che dice come si muove */
  readonly move: string;
  readonly shapes: readonly { readonly d: string; readonly fill: ColorName; readonly opacity?: number }[];
}

export const drifting = (groups: readonly Drift[]) => (): ReactNode =>
  groups.map((group) =>
    createElement(
      'g',
      { key: group.move, className: `rq-drift ${group.move}` },
      group.shapes.map((shape, i) =>
        createElement('path', {
          key: i,
          d: shape.d,
          opacity: shape.opacity,
          style: { fill: `var(${colorVar(shape.fill)}, ${COLORS[shape.fill]})` },
        }),
      ),
    ),
  );
