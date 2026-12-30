/** Flauto di bosco: una canna dolce, il fiato che si sente e un po' di tremolio. */

import { type Note, type SoundPack, mix } from './note';

/** Una nota tenuta; `to` la fa scivolare, come alzando un dito dal foro */
const blow = (hz: number, at: number, len: number, to?: number): Note[] => {
  const attack = Math.min(0.03, len * 0.25);
  const shape = { at, len, attack, hold: len * 0.35 };
  const end = (ratio: number) => (to ? { to: to * ratio } : {});
  return [
    { ...shape, ...end(1), hz, wave: 'sine', level: 0.72, vibrato: len > 0.25 ? hz * 0.008 : 0 },
    { ...shape, ...end(2), hz: hz * 2, wave: 'sine', level: 0.14 },
    { ...shape, ...end(3), hz: hz * 3, wave: 'sine', level: 0.05 },
    // Il soffio, piu' forte sull'attacco che sulla nota
    { hz: hz * 2.2, at, len: Math.min(len, 0.12), wave: 'noise', level: 0.35, attack: 0.008 },
  ];
};

const tune = (...notes: readonly Note[][]) => mix(notes.flat());

export const FLUTE: SoundPack = {
  hit: tune(blow(880, 0, 0.13)),
  // Lo scatto dell'uccello che ha visto qualcosa
  crit: tune(blow(988, 0, 0.1), blow(1319, 0.09, 0.26, 1480)),
  miss: tune(blow(494, 0, 0.32, 330)),
  levelup: tune(blow(587, 0, 0.14), blow(740, 0.13, 0.14), blow(880, 0.26, 0.14), blow(988, 0.39, 0.12), blow(1175, 0.5, 0.6)),
  mission: tune(blow(880, 0, 0.12), blow(1175, 0.12, 0.34)),
  bossdown: tune(
    blow(587, 0, 0.18), blow(880, 0.17, 0.18), blow(784, 0.34, 0.12), blow(740, 0.45, 0.12),
    blow(880, 0.56, 0.2), blow(1175, 0.76, 0.8),
  ),
  halfway: tune(blow(440, 0, 0.22), blow(587, 0.22, 0.42)),
  // Un trillo: due note che si rincorrono
  streak: tune(blow(1175, 0, 0.08), blow(1319, 0.07, 0.08), blow(1175, 0.14, 0.08), blow(1319, 0.21, 0.08), blow(1480, 0.28, 0.3)),
  feat: tune(blow(740, 0, 0.14), blow(880, 0.14, 0.1), blow(740, 0.24, 0.1), blow(988, 0.34, 0.16), blow(1175, 0.5, 0.2), blow(1480, 0.7, 0.6)),
  recap: tune(blow(880, 0, 0.26), blow(740, 0.25, 0.22), blow(659, 0.46, 0.22), blow(587, 0.67, 0.8)),
};
