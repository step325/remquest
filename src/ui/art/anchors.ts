/**
 * Dove si appoggia un accessorio su ogni compagno, posa per posa.
 *
 * Le figure non hanno uno scheletro: questi punti dicono dove stanno testa,
 * occhi e collo nelle coordinate 64x64 del disegno, e di quanto e' inclinato.
 */

import type { Mood } from './companions_kit';
import { ANCHORS_A } from './anchors_a';
import { ANCHORS_B } from './anchors_b';
import { ANCHORS_C } from './anchors_c';

export interface Anchor {
  /** Il punto piu' alto della testa, dove poggia un cappello */
  readonly head: readonly [number, number];
  /** A meta' fra gli occhi */
  readonly eyes: readonly [number, number];
  /** Sotto il mento, dove si annoda una sciarpa */
  readonly neck: readonly [number, number];
  /** Quanto e' larga la testa all'altezza di `head` + 6 */
  readonly width: number;
  /** Inclinazione della testa in gradi, positiva in senso orario */
  readonly tilt: number;
}

export type Anchors = Readonly<Record<Mood, Anchor>>;

export const ANCHORS: Readonly<Record<string, Anchors>> = { ...ANCHORS_A, ...ANCHORS_B, ...ANCHORS_C };
