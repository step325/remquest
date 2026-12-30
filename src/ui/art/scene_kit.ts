/**
 * Il formato di un campo di battaglia.
 *
 * Una campata di 400x160 che si ripete specchiata, piu' un pezzo centrale che
 * compare una volta sola dietro ai combattenti. La striscia va da 380 a oltre
 * 1400 pixel: a ogni larghezza si vede la stessa scena con piu' o meno bordi.
 *
 * Il pavimento comincia a y=138: li' poggiano i piedi di chi combatte.
 */

import type { ReactNode } from 'react';
import type { Shape } from './art';

export interface Scene {
  /** La campata, coordinate 0..400 x 0..160, dal piu' lontano al piu' vicino */
  readonly tile: readonly Shape[];
  /** Il pezzo unico, coordinate -200..200 x 0..160, disegnato sopra la campata */
  readonly center?: readonly Shape[];
  /** Pezzi che si muovono (nevischio, bolle): SVG con classi di hud_scenes.css */
  readonly live?: () => ReactNode;
}
