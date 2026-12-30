/** Campane: ogni rintocco e' un grappolo di armoniche storte che si spengono da sole. */

import { type Note, type SoundPack, mix } from './note';

/**
 * Le voci di una campana vera: quella sotto, la nota, la terza minore che la fa
 * suonare triste, la quinta, l'ottava e lo squillo del battaglio.
 */
const PARTIALS: readonly (readonly [ratio: number, level: number, length: number])[] = [
  [0.5, 0.22, 1], [1, 0.4, 0.8], [1.2, 0.2, 0.6], [1.5, 0.1, 0.45], [2, 0.24, 0.35], [2.74, 0.12, 0.14],
];

const bell = (hz: number, at: number, len: number, level = 1): Note[] =>
  PARTIALS.map(([ratio, part, length]) => ({
    hz: hz * ratio, at, len: len * length, wave: 'sine' as const, level: part * level,
  }));

const peal = (...strokes: readonly Note[][]) => mix(strokes.flat());

export const BELLS: SoundPack = {
  // Un campanello da banco, non un campanile: si sente a ogni card
  hit: peal(bell(1047, 0, 0.32)),
  crit: peal(bell(1047, 0, 0.3), bell(1568, 0.08, 0.55)),
  // La campana sorda, quella con la crepa: due note troppo vicine
  miss: peal(bell(233, 0, 0.5), bell(247, 0.02, 0.35, 0.7)),
  levelup: peal(bell(523, 0, 0.8), bell(659, 0.14, 0.8), bell(784, 0.28, 0.8), bell(1047, 0.42, 1.4)),
  mission: peal(bell(784, 0, 0.5), bell(1175, 0.12, 0.8)),
  // Suonata a distesa, con il campanone sotto
  bossdown: peal(
    bell(262, 0, 1.6), bell(784, 0.05, 0.6), bell(659, 0.2, 0.6), bell(587, 0.35, 0.6),
    bell(523, 0.5, 0.8), bell(262, 0.7, 1.3), bell(1047, 0.72, 1.2),
  ),
  halfway: peal(bell(392, 0, 0.9), bell(392, 0.32, 1.1)),
  streak: peal(bell(1319, 0, 0.4), bell(1568, 0.09, 0.4), bell(2093, 0.18, 0.6)),
  feat: peal(bell(784, 0, 0.5), bell(988, 0.12, 0.5), bell(1175, 0.24, 0.5), bell(784, 0.42, 1.3), bell(1568, 0.42, 1.2)),
  // Il vespro: tre rintocchi, e si torna a casa
  recap: peal(bell(659, 0, 0.8), bell(523, 0.34, 0.8), bell(392, 0.68, 1.3)),
};
