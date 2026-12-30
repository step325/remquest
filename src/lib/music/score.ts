/** Dallo spartito alle note: chi suona cosa, e quando — logica pura. */

import { melody } from './melody';
import { BEATS, type DrumPart, FORCE } from './beats';
import { type Chord, dice, parseChords, voicing } from './theory';
import type { BassId, CompId, Track } from './types';

/** Ogni brano dura trentadue battute, in quattro parti da otto */
export const BARS = 32;
const SECTION = 8;

export type Part = 'hand' | 'pad' | 'bass' | 'lead' | DrumPart;

export interface Hit {
  part: Part;
  /** Quando, in sedicesimi dall'inizio; la virgola e' il respiro di chi suona */
  at: number;
  /** Quanto, in sedicesimi */
  len: number;
  midi: number;
  /** Forza, da 0 a 1 */
  vel: number;
}

const TRIPLE: ReadonlySet<CompId> = new Set<CompId>(['waltz', 'jig', 'sway']);

/** Sedicesimi in una battuta: i tempi che dondolano ne hanno dodici */
export const stepsOf = (track: Track): 12 | 16 =>
  TRIPLE.has(track.comp) ? 12 : 16;

/** Attacco, durata, forza, e quale nota della mano: -1 tutte, -2 tutte meno la prima */
type Stroke = readonly [at: number, len: number, vel: number, note: number];
const ALL = -1;
const UPPER = -2;

const COMPS: Readonly<Record<CompId, readonly Stroke[]>> = {
  hold: [[0, 15.5, 0.8, ALL]],
  half: [[0, 7.5, 0.8, ALL], [8, 7.5, 0.62, ALL]],
  lazy: [[0, 6, 0.82, ALL], [7, 8.5, 0.6, ALL]],
  push: [[0, 4, 0.8, ALL], [6, 4, 0.58, ALL], [11, 5, 0.66, ALL]],
  arp: [
    [0, 15, 0.7, 0], [2, 13, 0.5, 1], [4, 11, 0.56, 2], [6, 9, 0.5, 3],
    [8, 7.5, 0.62, 2], [10, 5.5, 0.48, 1], [12, 4, 0.52, 2],
  ],
  waltz: [[0, 11, 0.66, 0], [4, 3.6, 0.5, UPPER], [8, 3.6, 0.46, UPPER]],
  jig: [
    [0, 8, 0.74, 0], [2, 6, 0.46, 1], [4, 6, 0.54, 2],
    [6, 6, 0.66, 0], [8, 4, 0.46, 2], [10, 3, 0.5, 1],
  ],
  // Il pollice alterna, le dita rispondono in levare
  travis: [
    [0, 7, 0.72, 0], [4, 6, 0.54, 1], [6, 6, 0.46, 3], [8, 7, 0.66, 0], [11, 4, 0.5, 2], [12, 4, 0.5, 1], [14, 3, 0.42, 3],
  ],
  // Una cascata dall'alto, poi si ascolta la coda
  cascade: [[0, 16, 0.68, 3], [1, 15, 0.58, 2], [2, 14, 0.54, 1], [3, 13, 0.62, 0], [10, 6, 0.4, 2]],
  // Ninna nanna: il basso, poi tre note che scendono e un lungo respiro
  lull: [[0, 14, 0.74, 0], [3, 10, 0.5, 2], [5, 9, 0.44, 1], [8, 8, 0.56, 2], [10, 6, 0.4, 0]],
  // Il levare della bossa, una corda per volta
  bossa: [[0, 6, 0.74, 0], [3, 4, 0.5, 1], [6, 5, 0.58, 2], [8, 5, 0.62, 0], [10, 3, 0.44, 1], [13, 3, 0.52, 2]],
  // L'accordo che si apre come una mano, e basta
  bloom: [[0, 16, 0.62, 0], [1.5, 14, 0.52, 1], [3, 13, 0.5, 2], [4.5, 11, 0.46, 3]],
  pond: [[0, 8, 0.62, 2], [3, 8, 0.46, 0], [7, 8, 0.52, 3], [13, 5, 0.38, 1]],
  koto: [[0, 14, 0.74, 0], [6, 9, 0.48, 2], [7, 8, 0.4, 1], [12, 4, 0.34, 3]],
  sway: [[0, 6, 0.72, 0], [3, 3, 0.4, UPPER], [6, 6, 0.56, 1], [9, 3, 0.36, UPPER]],
};

/** Quanto suona la batteria nelle quattro parti: si sale e si scende, senza strappi */
const DRUM_LEVEL = [0.8, 1, 1, 0.86];

function handHits(comp: CompId, hand: readonly number[], start: number): Hit[] {
  return COMPS[comp].flatMap(([at, len, vel, note]) => {
    const notes = note === ALL ? hand : note === UPPER ? hand.slice(1) : [hand[note % hand.length]];
    // Le dita non arrivano tutte insieme
    return notes.map((midi, n): Hit =>
      ({ part: 'hand', at: start + at + n * 0.09, len, midi, vel: vel * (1 - n * 0.05) }));
  });
}

/** La fondamentale nell'ottava del basso, dal sol grave in su */
const low = (tone: number): number => 31 + ((tone - 7 + 12) % 12);

function bassHits(style: BassId, chord: Chord, next: Chord, steps: number, start: number): Hit[] {
  const note = (at: number, len: number, midi: number, vel: number): Hit =>
    ({ part: 'bass', at: start + at, len, midi, vel });
  const root = low(chord.root);
  const has = (interval: number) => chord.tones.includes((chord.root + interval) % 12);
  const fifth = root + (has(6) && !has(7) ? 6 : 7);
  if (style === 'drone') return [note(0, steps, root, 0.6), note(0, steps, fifth, 0.42)];
  if (style === 'long') return [note(0, steps - 1, root, 0.8)];
  if (steps === 12) return [note(0, 5, root, 0.8), note(6, 5, fifth, 0.6)];
  if (style === 'root') return [note(0, 6, root, 0.85), note(7, 3, root, 0.55), note(10, 5, fifth, 0.62)];
  // Il passo che cammina arriva sull'accordo dopo da un semitono di distanza
  const target = low(next.root);
  return [
    note(0, 3.6, root, 0.8),
    note(4, 3.6, root + (has(3) ? 3 : 4), 0.64),
    note(8, 3.6, fifth, 0.7),
    note(12, 3.6, target + (target > root ? -1 : 1), 0.6),
  ];
}

function drumHits(track: Track, bar: number, steps: number): Hit[] {
  if (!track.drums) return [];
  // La variante arriva ogni quarta battuta: abbastanza da non sembrare una macchina
  const beat = BEATS[track.drums][bar % 4 === 3 ? 1 : 0];
  const level = DRUM_LEVEL[Math.floor(bar / SECTION)];
  return Object.entries(beat).flatMap(([part, line]) =>
    [...line].flatMap((mark, i) => (FORCE[mark]
      ? [{ part: part as DrumPart, at: bar * steps + i, len: 2, midi: 0, vel: FORCE[mark] * level }]
      : [])));
}

/** I due giri distesi sulle trentadue battute: strofa, strofa, ponte, strofa */
export function chordsOf(track: Track): readonly Chord[] {
  const [verse, bridge] = [parseChords(track.verse), parseChords(track.bridge)];
  return Array.from({ length: BARS }, (_, bar) => {
    const line = Math.floor(bar / SECTION) === 2 ? bridge : verse;
    return line[bar % line.length];
  });
}

/** Il respiro di chi suona: fuori tempo di poco, mai due colpi uguali */
function humanize(id: string, swing: number, hits: readonly Hit[]): readonly Hit[] {
  const roll = dice(id);
  return hits.map((hit) => {
    const late = Math.floor(hit.at) % 2 === 1 ? swing : 0;
    const drift = hit.part === 'pad' ? 0 : (roll() - 0.5) * 0.12;
    return { ...hit, at: hit.at + late + drift, vel: hit.vel * (0.9 + roll() * 0.2) };
  });
}

export function score(id: string, track: Track): readonly Hit[] {
  const steps = stepsOf(track);
  const chords = chordsOf(track);
  const hits: Hit[] = [];
  let hand: readonly number[] = [];
  chords.forEach((chord, bar) => {
    const start = bar * steps;
    hand = voicing(chord, hand);
    if (track.hand) hits.push(...handHits(track.comp, hand, start));
    if (track.pad > 0) {
      hits.push(...hand.map((midi): Hit => ({ part: 'pad', at: start, len: steps, midi, vel: track.pad })));
    }
    if (track.bass) hits.push(...bassHits(track.bass, chord, chords[(bar + 1) % BARS], steps, start));
    hits.push(...drumHits(track, bar, steps));
  });
  if (track.lead) hits.push(...melody(id, track, chords, steps));
  return humanize(id, track.swing, hits);
}
