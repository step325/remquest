/** Medieval lo-fi: liuto, flauto dolce e tamburo a cornice. */

import type { Track } from './types';

const MEDIEVAL = { genre: 'medieval', hand: 'lute', lead: 'recorder', bass: 'drone', pad: 0.15, swing: 0.12, tone: 4200 } as const;

export const MEDIEVAL_TRACKS: Readonly<Record<string, Track>> = {
  'music:tavern': {
    ...MEDIEVAL, bpm: 80, tonic: 'Ddor', comp: 'arp', drums: 'tavern', bass: 'root',
    verse: 'Dm C Dm Am', bridge: 'F C G Dm',
    air: { fire: 0.14 }, mix: { hand: 0.8 },
  },
  'music:scriptorium': {
    ...MEDIEVAL, bpm: 60, tonic: 'Ador', hand: 'organ', comp: 'hold', lead: 'harp', drums: null,
    verse: 'Am G Em Am', bridge: 'C G D Am', pad: 0.4, tone: 2600,
    air: { drops: 0.35, quill: 0.7 }, focus: { kind: 'pulse', hz: 16 },
  },
  'music:minstrel': {
    ...MEDIEVAL, bpm: 66, tonic: 'Gdor', comp: 'jig', drums: 'frame',
    verse: 'Gm F Gm Dm', bridge: 'Bb F C Gm',
    air: { hooves: 1.1, birds: 0.25 },
  },
  'music:castle': {
    ...MEDIEVAL, bpm: 58, tonic: 'Edor', hand: 'harp', comp: 'waltz', lead: 'flute', drums: null,
    verse: 'Em D A Em', bridge: 'G D Bm Em', pad: 0.4,
    air: { wind: 0.2 },
  },
  'music:market': {
    ...MEDIEVAL, bpm: 84, tonic: 'Cdor', comp: 'travis', drums: 'boom', bass: 'root',
    verse: 'Cm Bb F Cm', bridge: 'Eb Bb F Gm', swing: 0.22, tone: 3600,
    air: { birds: 0.4, hooves: 0.9, cups: 0.7 },
  },
  'music:campfire': {
    ...MEDIEVAL, bpm: 70, tonic: 'Am', comp: 'arp', lead: 'panflute', drums: null, bass: 'long',
    verse: 'Am Fmaj7 C G', bridge: 'Dm Am Fmaj7 Esus4',
    air: { fire: 0.2, crickets: 0.5 }, mix: { hand: 0.75 },
  },
};
