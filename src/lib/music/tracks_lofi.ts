/** Lo-fi: accordi larghi, batteria attutita, nastro consumato. */

import type { Track } from './types';

const LOFI = { genre: 'lofi', bass: 'root', pad: 0.3, swing: 0.24, tone: 3600 } as const;

export const LOFI_TRACKS: Readonly<Record<string, Track>> = {
  'music:rooftop': {
    ...LOFI, bpm: 74, tonic: 'Am', hand: 'rhodes', comp: 'lazy', lead: 'piano', drums: 'lazy',
    verse: 'Dm9 G13 Cmaj9 Am9', bridge: 'Fmaj9 Em7 Dm9 E7b9',
    air: { vinyl: 0.7, rain: 0.13 },
  },
  'music:library': {
    ...LOFI, bpm: 68, tonic: 'Gm', hand: 'piano', comp: 'half', lead: 'rhodes', drums: 'brush', bass: 'long',
    verse: 'Gm9 Ebmaj9 Cm9 D7b9', bridge: 'Cm9 F13 Bbmaj9 Ebmaj7', tone: 3000,
    air: { vinyl: 1, fire: 0.1 },
  },
  'music:cat': {
    ...LOFI, bpm: 78, tonic: 'D', hand: 'guitar', comp: 'push', lead: 'vibes', drums: 'boom',
    verse: 'Dmaj9 Bm9 Em9 A13', bridge: 'Gmaj9 F#m7 Em9 A13', pad: 0.2,
    air: { vinyl: 0.6 },
  },
  'music:train': {
    ...LOFI, bpm: 72, tonic: 'Em', hand: 'rhodes', comp: 'hold', lead: 'vibes', drums: 'heart', bass: 'long',
    verse: 'Em9 Cmaj9 Am9 Bm7', bridge: 'Am9 D13 Gmaj9 Cmaj7', pad: 0.45,
    air: { train: 0.3, vinyl: 0.4 },
  },
  'music:lamp': {
    ...LOFI, bpm: 76, tonic: 'F', hand: 'rhodes', comp: 'push', lead: null, drums: 'lazy',
    verse: 'Fmaj9 Dm9 Bbmaj9 C13', bridge: 'Gm9 C13 Am7 Dm9', pad: 0.5, tone: 2800,
    air: { vinyl: 0.5, brown: 0.1 }, focus: { kind: 'pulse', hz: 16 },
  },
  'music:snow': {
    ...LOFI, bpm: 66, tonic: 'Eb', hand: 'piano', comp: 'arp', lead: 'musicbox', drums: 'heart', bass: 'long',
    verse: 'Ebmaj9 Cm9 Abmaj9 Bb13', bridge: 'Fm9 Gm7 Abmaj9 Bbsus9', swing: 0.08, tone: 4200,
    air: { wind: 0.12, vinyl: 0.3 }, focus: { kind: 'binaural', hz: 10 },
  },
  'music:coffee': {
    ...LOFI, bpm: 82, tonic: 'C', hand: 'guitar', comp: 'push', lead: 'rhodes', drums: 'rim', bass: 'walk',
    verse: 'Cmaj9 Am9 Dm9 G13', bridge: 'Fmaj9 Fm6 Em7 A7b9', pad: 0.12, swing: 0.1,
    air: { vinyl: 0.5 }, focus: { kind: 'pulse', hz: 16 },
  },
  'music:arcade': {
    ...LOFI, bpm: 80, tonic: 'Bm', hand: 'rhodes', comp: 'lazy', lead: 'chip', drums: 'boom',
    verse: 'Gmaj9 A6 F#m7 Bm9', bridge: 'Em9 F#m7 Gmaj9 A6', pad: 0.4, tone: 3300,
    air: { vinyl: 0.6 }, focus: { kind: 'binaural', hz: 40 },
  },
};
