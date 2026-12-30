/** Natura: solo il posto, o quasi. Per chi la musica la trova di troppo. */

import type { Track } from './types';

const NATURE = {
  genre: 'nature', bpm: 66, tonic: 'C', verse: 'Csus2', bridge: 'Csus2', hand: null, comp: 'hold',
  lead: null, bass: null, drums: null, pad: 0, swing: 0, tone: 1800,
} as const;

export const NATURE_TRACKS: Readonly<Record<string, Track>> = {
  'music:storm': { ...NATURE, air: { rain: 0.4, thunder: 0.8, drops: 0.3 } },
  'music:forest': { ...NATURE, air: { birds: 1.4, wind: 0.15, stream: 0.16 } },
  'music:shore': { ...NATURE, air: { waves: 1, wind: 0.12 } },
  'music:hearth': { ...NATURE, air: { fire: 1, rain: 0.18 } },
  // Il tappeto cambia accordo ogni due battute: quasi fermo, ma respira
  'music:cocoon': {
    ...NATURE, bpm: 60, verse: 'Cadd9 Cadd9 Am9 Am9 Fmaj9 Fmaj9 Gsus2 Gsus2',
    bridge: 'Am9 Am9 Fmaj9 Fmaj9 Dm9 Dm9 Gsus2 Gsus2', pad: 0.55, bass: 'long', tone: 1200,
    air: { brown: 0.4 }, focus: { kind: 'binaural', hz: 10 },
  },
};
