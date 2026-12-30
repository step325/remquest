/** I suoni di serie: onde quadre e triangolari, come un chip a 8 bit. */

import type { SoundPack } from './note';

export const CHIP: SoundPack = {
  // Colpo secco e breve
  hit: [{ hz: 620, at: 0, len: 0.05 }],
  // Critico: due note che salgono, la seconda piu' lunga
  crit: [
    { hz: 700, at: 0, len: 0.05 },
    { hz: 1050, at: 0.05, len: 0.12 },
  ],
  // Errore: scende, e si sente che e' andata male
  miss: [
    { hz: 300, at: 0, len: 0.07, wave: 'triangle' },
    { hz: 190, at: 0.07, len: 0.13, wave: 'triangle' },
  ],
  // Arpeggio di vittoria
  levelup: [
    { hz: 523, at: 0, len: 0.09 },
    { hz: 659, at: 0.09, len: 0.09 },
    { hz: 784, at: 0.18, len: 0.09 },
    { hz: 1047, at: 0.27, len: 0.22 },
  ],
  mission: [
    { hz: 784, at: 0, len: 0.07 },
    { hz: 1047, at: 0.07, len: 0.14 },
  ],
  bossdown: [
    { hz: 392, at: 0, len: 0.1 },
    { hz: 523, at: 0.1, len: 0.1 },
    { hz: 659, at: 0.2, len: 0.1 },
    { hz: 880, at: 0.3, len: 0.3 },
  ],
  // Meta' boss: due passi pesanti e uno in su, la strada non e' finita
  halfway: [
    { hz: 330, at: 0, len: 0.09 },
    { hz: 330, at: 0.11, len: 0.09 },
    { hz: 494, at: 0.22, len: 0.2 },
  ],
  streak: [
    { hz: 880, at: 0, len: 0.06 },
    { hz: 1175, at: 0.06, len: 0.12 },
  ],
  // Impresa: lo squillo di chi legge un nome ad alta voce
  feat: [
    { hz: 659, at: 0, len: 0.07 },
    { hz: 659, at: 0.09, len: 0.05 },
    { hz: 659, at: 0.15, len: 0.07 },
    { hz: 988, at: 0.24, len: 0.12 },
    { hz: 1319, at: 0.36, len: 0.26 },
  ],
  // Fine giornata: la stessa scala del livello, ma in discesa e piu' morbida
  recap: [
    { hz: 784, at: 0, len: 0.14, wave: 'triangle' },
    { hz: 659, at: 0.14, len: 0.14, wave: 'triangle' },
    { hz: 523, at: 0.28, len: 0.4, wave: 'triangle' },
  ],
};
