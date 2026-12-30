/** Synth anni Ottanta: seghettate appena stonate, col filtro che si chiude. */

import { type Note, type SoundPack, mix } from './note';

/**
 * Due oscillatori a un soffio di distanza: il battimento fa il timbro largo.
 * Insieme restano sotto a uno perche' il filtro, sugli scatti, va un filo oltre.
 */
const saw = (hz: number, at: number, len: number, level = 1): Note[] =>
  [0.996, 1.004].map((detune) => ({
    hz: hz * detune, at, len, wave: 'sawtooth' as const, level: level * 0.45,
    hold: len * 0.2, cutoff: Math.min(9000, hz * 9),
  }));

/** Il basso, un'ottava sotto e quasi tutto fondamentale */
const bass = (hz: number, at: number, len: number): Note[] => [
  { hz, at, len, wave: 'triangle', level: 0.8, hold: len * 0.3 },
  { hz: hz * 2, at, len: len * 0.6, wave: 'sawtooth', level: 0.3, cutoff: hz * 12 },
];

/** Cassa e rullante della batteria elettronica */
const kick = (at: number): Note[] => [{ hz: 170, to: 62, at, len: 0.16, wave: 'sine', level: 0.9 }];
const snare = (at: number): Note[] => [
  { hz: 2400, at, len: 0.14, wave: 'noise', level: 0.8 },
  { hz: 240, to: 140, at, len: 0.08, wave: 'triangle', level: 0.4 },
];

const chord = (hz: readonly number[], at: number, len: number) => hz.flatMap((h) => saw(h, at, len, 0.6));
const track = (...parts: readonly Note[][]) => mix(parts.flat());

export const SYNTH: SoundPack = {
  hit: track(saw(440, 0, 0.09)),
  crit: track(snare(0), saw(659, 0, 0.09), saw(988, 0.08, 0.24)),
  // Il laser che manca il bersaglio
  miss: track([{ hz: 520, to: 110, at: 0, len: 0.26, wave: 'sawtooth', level: 0.8, cutoff: 2600 }]),
  levelup: track(
    bass(110, 0, 0.3), saw(440, 0, 0.12), saw(554, 0.1, 0.12), saw(659, 0.2, 0.12),
    kick(0.3), bass(147, 0.3, 0.6), chord([587, 740, 880], 0.3, 0.8),
  ),
  mission: track(saw(587, 0, 0.1), saw(880, 0.09, 0.32)),
  bossdown: track(
    kick(0), chord([330, 440, 523], 0, 0.24), snare(0.24), chord([349, 440, 587], 0.24, 0.24),
    kick(0.48), snare(0.6), bass(98, 0.48, 0.24), kick(0.72), bass(110, 0.72, 0.9), chord([440, 554, 659, 880], 0.72, 1.1),
  ),
  halfway: track(kick(0), bass(110, 0, 0.18), kick(0.2), bass(110, 0.2, 0.18), snare(0.4), saw(330, 0.4, 0.4)),
  streak: track(saw(659, 0, 0.08), saw(880, 0.07, 0.08), saw(1109, 0.14, 0.08), saw(1319, 0.21, 0.24)),
  feat: track(
    snare(0), snare(0.1), kick(0.2), chord([392, 494, 587], 0.2, 0.2), chord([440, 554, 659], 0.4, 0.2),
    kick(0.6), bass(123, 0.6, 0.7), chord([494, 622, 740], 0.6, 0.9),
  ),
  // I titoli di coda
  recap: track(bass(110, 0, 0.5), chord([440, 523, 659], 0, 0.5), bass(87, 0.45, 1), chord([349, 440, 523], 0.45, 1.1)),
};
