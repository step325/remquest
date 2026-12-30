/** Flauti: una voce sola davanti, e un paesaggio dietro. */

import type { Track } from './types';

const FLUTE = { genre: 'flute', bass: 'long', drums: null, pad: 0.45, swing: 0, tone: 5000 } as const;

export const FLUTE_TRACKS: Readonly<Record<string, Track>> = {
  'music:faun': {
    ...FLUTE, bpm: 62, tonic: 'G', hand: 'harp', comp: 'cascade', lead: 'panflute',
    verse: 'Gadd9 D Cmaj7 Em7', bridge: 'Am7 Em7 Cmaj7 Dsus4',
    air: { birds: 0.6, wind: 0.06 },
  },
  'music:valley': {
    ...FLUTE, bpm: 56, tonic: 'D', hand: 'harp', comp: 'bloom', lead: 'flute', tune: 'breath',
    verse: 'Dadd9 A Bm7 G', bridge: 'Gmaj7 A F#m7 Bm7',
    air: { wind: 0.14, stream: 0.1 }, mix: { hand: 0.55, lead: 1.35 }, range: [62, 76],
  },
  'music:moonpond': {
    ...FLUTE, bpm: 58, tonic: 'Em', hand: 'kalimba', comp: 'pond', lead: 'flute', drums: 'heart',
    verse: 'Em9 Cmaj7 G6 D', bridge: 'Am7 Em7 Cmaj7 Bm7',
    air: { crickets: 0.7, drops: 0.3 }, focus: { kind: 'binaural', hz: 6 },
  },
  'music:bamboo': {
    ...FLUTE, bpm: 54, tonic: 'Am', hand: 'koto', comp: 'koto', lead: 'flute', tune: 'breath',
    verse: 'Asus2 Em7 Fmaj7 Asus2', bridge: 'Dsus2 Am7 Fmaj7 Em7', pad: 0.3, tuning: 432,
    air: { bamboo: 0.8, stream: 0.1 }, mix: { hand: 0.75, lead: 1.15 },
  },
  'music:shepherd': {
    ...FLUTE, bpm: 72, tonic: 'F', hand: 'guitar', comp: 'sway', lead: 'recorder', drums: null, bass: 'drone', pad: 0.25,
    verse: 'Fadd9 Fadd9 Bb Csus4', bridge: 'Bb Fadd9 Gm7 C',
    air: { stream: 0.18, birds: 0.35 },
  },
};
