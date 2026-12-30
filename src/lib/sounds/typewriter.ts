/** Macchina da scrivere: tasti, campanella di fine riga e ritorno del carrello. */

import { type Note, type SoundPack, mix } from './note';

/** Un tasto: il martelletto sulla carta, e sotto il colpo del telaio */
const key = (at: number, tone = 1, level = 1): Note[] => [
  { hz: 3200 * tone, at, len: 0.035, wave: 'noise', level: 0.95 * level },
  { hz: 1300 * tone, at: at + 0.004, len: 0.05, wave: 'noise', level: 0.6 * level },
  { hz: 210 * tone, to: 110, at, len: 0.06, wave: 'triangle', level: 0.5 * level },
];

/** La campanella: piccola, limpida, e per una volta e' una buona notizia */
const ding = (at: number, len = 0.7): Note[] => [
  { hz: 2093, at, len, wave: 'sine', level: 0.55 },
  { hz: 5274, at, len: len * 0.4, wave: 'sine', level: 0.16 },
  { hz: 4186, at, len: len * 0.25, wave: 'sine', level: 0.14 },
];

/** Il carrello che torna: la cremagliera in corsa e il fermo in fondo */
const carriage = (at: number, len = 0.34): Note[] => {
  const teeth = Math.round(len / 0.034);
  return [
    { hz: 900, to: 2600, at, len, wave: 'noise' as const, level: 0.35, hold: len * 0.6 },
    ...Array.from({ length: teeth }, (_, i): Note => ({
      hz: 2200 + i * 130, at: at + i * 0.034, len: 0.02, wave: 'noise', level: 0.6,
    })),
    ...key(at + len, 0.55),
  ];
};

/** Il foglio strappato dal rullo */
const rip = (at: number, level = 0.9): Note[] => [
  { hz: 1800, to: 5200, at, len: 0.26, wave: 'noise', level, attack: 0.03, hold: 0.1 },
];

const type = (...parts: readonly Note[][]) => mix(parts.flat());

export const TYPEWRITER: SoundPack = {
  hit: type(key(0)),
  crit: type(key(0), key(0.07, 1.15), ding(0.13, 0.5)),
  // Due martelletti incastrati: tonfo e niente lettera
  miss: type(key(0, 0.5), key(0.045, 0.42), [{ hz: 150, to: 80, at: 0.05, len: 0.16, wave: 'triangle', level: 0.7 }]),
  levelup: type(key(0), key(0.08, 1.1), key(0.15, 0.95), key(0.23, 1.2), ding(0.32, 0.6), carriage(0.5), key(0.98, 0.8), ding(1.02, 0.8)),
  mission: type(key(0), key(0.09, 1.1), ding(0.18, 0.7)),
  bossdown: type(
    key(0), key(0.06, 1.1), key(0.12, 0.9), key(0.18, 1.15), key(0.24), key(0.3, 1.2),
    ding(0.38, 0.6), carriage(0.52), rip(1.02), ding(1.3, 0.7),
  ),
  halfway: type(carriage(0, 0.27), key(0.42), key(0.52, 1.1)),
  streak: type(key(0, 1.1), key(0.06, 1.2), key(0.12, 1.3), ding(0.17, 0.5)),
  feat: type(key(0), key(0.1), key(0.2), ding(0.28, 0.5), ding(0.44, 0.5), ding(0.6, 0.9)),
  // L'ultima riga, piano, e il foglio che esce
  recap: type(key(0, 0.9, 0.7), key(0.16, 1, 0.6), key(0.34, 0.85, 0.5), rip(0.54, 0.6), ding(0.86, 0.9)),
};
