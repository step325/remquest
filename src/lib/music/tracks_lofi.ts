/** Lo-fi: accordi larghi, batteria attutita, e il suono di un posto. */

import type { Track } from './types';

const LOFI = { genre: 'lofi', bass: 'root', pad: 0.3, swing: 0.24, tone: 3600 } as const;

export const LOFI_TRACKS: Readonly<Record<string, Track>> = {
  'music:rooftop': {
    ...LOFI, bpm: 74, tonic: 'Am', hand: 'rhodes', comp: 'lazy', lead: 'piano', drums: 'lazy',
    verse: 'Dm9 G13 Cmaj9 Am9', bridge: 'Fmaj9 Em7 Dm9 E7b9',
    air: { roof: 0.57 }, mix: { hand: 0.62, lead: 0.7, pad: 0.8, bass: 0.8 },
  },
  'music:library': {
    ...LOFI, bpm: 68, tonic: 'Gm', hand: 'piano', comp: 'half', lead: 'rhodes', drums: 'hush', bass: 'walk',
    verse: 'Gm9 Ebmaj9 Cm9 D7b9', bridge: 'Cm9 F13 Bbmaj9 Ebmaj7', tone: 3200, pad: 0.55, mix: { lead: 1.15 },
    air: { clock: 1.8 },
  },
  'music:cat': {
    ...LOFI, bpm: 78, tonic: 'D', hand: 'guitar', comp: 'lull', lead: 'vibes', drums: 'boom',
    verse: 'D A Bm G', bridge: 'Em G D A', pad: 0.2,
    air: { purr: 0.35 },
  },
  'music:train': {
    ...LOFI, bpm: 72, tonic: 'Em', hand: 'rhodes', comp: 'hold', lead: 'vibes', drums: 'heart', bass: 'long',
    verse: 'Em9 Cmaj9 Am9 Bm7', bridge: 'Am9 D13 Gmaj9 Cmaj7', pad: 0.45,
    air: { train: 0.3, vinyl: 0.4 },
  },
  'music:lamp': {
    ...LOFI, bpm: 76, tonic: 'F', hand: 'rhodes', comp: 'push', lead: null, drums: 'lazy',
    verse: 'Fmaj9 Dm9 Bbmaj9 C13', bridge: 'Gm9 C13 Am7 Dm9', pad: 0.5, tone: 2800,
    air: { flame: 0.5 }, focus: { kind: 'pulse', hz: 16 },
  },
  'music:snow': {
    ...LOFI, bpm: 66, tonic: 'Eb', hand: 'piano', comp: 'arp', lead: 'musicbox', drums: 'heart', bass: 'long',
    verse: 'Ebmaj9 Cm9 Abmaj9 Bb13', bridge: 'Fm9 Gm7 Abmaj9 Bbsus9', swing: 0.08, tone: 4200,
    air: { steps: 0.8, wind: 0.08 }, focus: { kind: 'binaural', hz: 10 },
  },
  'music:coffee': {
    ...LOFI, bpm: 82, tonic: 'C', hand: 'jazz', comp: 'bossa', lead: 'rhodes', drums: 'rim', bass: 'walk',
    verse: 'F G Em Am', bridge: 'Dm G C Am', pad: 0.12, swing: 0.1,
    air: { cups: 1.3 }, focus: { kind: 'pulse', hz: 16 },
  },
  'music:arcade': {
    ...LOFI, bpm: 80, tonic: 'Bm', hand: 'rhodes', comp: 'lazy', lead: 'chip', drums: 'boom',
    verse: 'Gmaj9 A6 F#m7 Bm9', bridge: 'Em9 F#m7 Gmaj9 A6', pad: 0.4, tone: 3300,
    air: { arcade: 0.8 }, focus: { kind: 'binaural', hz: 40 },
  },
};
