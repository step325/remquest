/** Flauti: una voce sola davanti, e un paesaggio dietro. */

import type { Track } from './types';

const FLUTE = { genre: 'flute', bass: 'long', drums: null, pad: 0.45, swing: 0, tone: 5000 } as const;

export const FLUTE_TRACKS: Readonly<Record<string, Track>> = {
  'music:faun': {
    ...FLUTE, bpm: 62, tonic: 'G', hand: 'harp', comp: 'arp', lead: 'panflute',
    verse: 'Gadd9 Em7 Cmaj7 D', bridge: 'Am7 Em7 Cmaj7 Dsus4',
    air: { birds: 0.6, wind: 0.12 },
  },
  'music:valley': {
    ...FLUTE, bpm: 56, tonic: 'D', hand: 'harp', comp: 'waltz', lead: 'flute',
    verse: 'Dadd9 A Bm7 G', bridge: 'Gmaj7 A F#m7 Bm7',
    air: { wind: 0.3, stream: 0.1 },
  },
  'music:moonpond': {
    ...FLUTE, bpm: 58, tonic: 'Em', hand: 'kalimba', comp: 'arp', lead: 'flute', drums: 'heart',
    verse: 'Em9 Cmaj7 G6 D', bridge: 'Am7 Em7 Cmaj7 Bm7',
    air: { crickets: 0.7, drops: 0.3 }, focus: { kind: 'binaural', hz: 6 },
  },
  'music:bamboo': {
    ...FLUTE, bpm: 54, tonic: 'Am', hand: 'guitar', comp: 'half', lead: 'flute',
    verse: 'Asus2 Em7 Fmaj7 Asus2', bridge: 'Dsus2 Am7 Fmaj7 Em7', pad: 0.3, tuning: 432,
    air: { stream: 0.2, birds: 0.25, wind: 0.12 },
  },
  'music:shepherd': {
    ...FLUTE, bpm: 64, tonic: 'F', hand: 'lute', comp: 'jig', lead: 'recorder', drums: 'frame', pad: 0.25,
    verse: 'F Bb F C', bridge: 'Dm Bb Gm C',
    air: { stream: 0.18, birds: 0.35 },
  },
};
