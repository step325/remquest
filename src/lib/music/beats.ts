/** I ritmi di batteria: un segno per sedicesimo, ognuno con la sua variante. */

import type { DrumsId } from './types';

export type DrumPart = 'kick' | 'snare' | 'rim' | 'brush' | 'hat' | 'shaker' | 'frame' | 'tap' | 'jingle';
type Beat = Partial<Record<DrumPart, string>>;

/** X forte, x normale, o appena sfiorato; il punto e' silenzio */
export const FORCE: Readonly<Record<string, number>> = { X: 1, x: 0.72, o: 0.38 };

export const BEATS: Readonly<Record<DrumsId, readonly [Beat, Beat]>> = {
  boom: [
    { kick: 'X.....x...x.....', snare: '....X.......X...', hat: 'x.o.x.o.x.o.x.oo' },
    { kick: 'X.....x...x..o..', snare: '....X.......X..o', hat: 'x.o.x.oox.o.x.o.' },
  ],
  lazy: [
    { kick: 'X......x..x.....', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X......x..x.....', snare: '....X..o....X...', hat: 'x.x.x.x.x.xox.x.' },
  ],
  brush: [
    { kick: 'x.........o.....', brush: 'o...x..oo...x..o', hat: '....x.......x...' },
    { kick: 'x.........o.....', brush: 'o...x..oo...x.o.', hat: '....x.......x...' },
  ],
  rim: [
    { kick: 'X.....o.x.......', rim: '....x.......x...', shaker: 'x.oox.oox.oox.oo' },
    { kick: 'X.....o.x.....o.', rim: '....x.......x..o', shaker: 'x.oox.oox.oox.oo' },
  ],
  heart: [
    { kick: 'x..o....x..o....', shaker: '....o.......o...' },
    { kick: 'x..o....x..o....', shaker: '....o.......o...' },
  ],
  // Solo il battito: il resto lo segna l'orologio della stanza
  hush: [{ kick: 'x..o....x.......' }, { kick: 'x..o....x..o....' }],
  waltz: [
    { kick: 'x...........', brush: '....x...x..o' },
    { kick: 'x.........o.', brush: '....x...x...' },
  ],
  // Il tamburo a cornice: colpo al centro, dita sul bordo
  frame: [
    { frame: 'X.....x.....', tap: '..o.x...o.x.', jingle: '......o.....' },
    { frame: 'X.....x...o.', tap: '..o.x...oox.', jingle: '......o.....' },
  ],
  tavern: [
    { frame: 'X.....x.X.......', tap: '....x..o....x.oo', jingle: '....o.......o...' },
    { frame: 'X.....x.X.....o.', tap: '....x..o....x.oo', jingle: '....o.......o.o.' },
  ],
};
