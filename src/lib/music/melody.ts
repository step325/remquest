/** La melodia: poche note, un'idea ripetuta e tanto silenzio — logica pura. */

import type { Hit } from './score';
import { type Chord, dice, scaleOf } from './theory';
import type { Track } from './types';

/** Un'idea dura due battute: quando attaccano le note, in sedicesimi */
const RHYTHMS: Readonly<Record<12 | 16, readonly (readonly number[])[]>> = {
  16: [
    [0, 6, 8, 14, 20],
    [4, 6, 8, 12, 22],
    [0, 3, 6, 12, 16],
    [2, 4, 8, 14, 16, 22],
    [0, 8, 10, 12, 20],
    [6, 8, 11, 14, 16],
    [0, 4, 7, 16, 20, 22],
  ],
  12: [
    [0, 4, 6, 10, 12, 18],
    [0, 6, 8, 10, 12],
    [0, 2, 4, 6, 12, 16],
    [6, 10, 12, 16, 18],
  ],
};
/** Il respiro lungo: poche note tenute, da flauto che ha tempo */
const BREATHS: Readonly<Record<12 | 16, readonly (readonly number[])[]>> = {
  16: [[0, 12, 16], [0, 4, 6, 20], [2, 16, 28], [0, 14, 16, 18], [0, 10, 24]],
  12: [[0, 10, 12], [0, 6, 18], [0, 4, 12, 22], [2, 12, 18]],
};
/** Di quanti gradini si muove ogni nota rispetto a quella prima */
const CONTOURS: readonly (readonly number[])[] = [
  [0, 1, 1, -1, -1, -1],
  [0, -1, 2, -1, -1, 1],
  [0, 1, -2, 1, 1, -1],
  [0, 2, -1, -1, 1, -2],
  [0, -1, -1, 2, 1, -1],
  [0, 1, 1, 1, -2, -1],
];

/** Dove si muove la melodia: sopra gli accordi, sotto il fischio */
const RANGE = [67, 84] as const;

const pick = <T,>(list: readonly T[], roll: () => number): T =>
  list[Math.floor(roll() * list.length)];

/** Le note della scala che si possono cantare, dalla piu' bassa */
function ladder(tonic: string, [low, high]: readonly [number, number]): readonly number[] {
  const tones = scaleOf(tonic);
  return Array.from({ length: high - low + 1 }, (_, i) => low + i).filter((n) => tones.includes(n % 12));
}

/** Una nota un semitono sopra a una dell'accordo stride: si evita */
export const clashes = (midi: number, chord: Chord): boolean =>
  !chord.tones.includes(midi % 12) && chord.tones.includes((midi + 11) % 12);

/** Il gradino piu' vicino che va d'accordo con l'accordo */
function settle(rungs: readonly number[], from: number, chord: Chord, strong: boolean): number {
  const start = Math.max(0, Math.min(rungs.length - 1, from));
  const fits = (i: number) =>
    rungs[i] !== undefined && (strong ? chord.tones.includes(rungs[i] % 12) : !clashes(rungs[i], chord));
  for (let d = 0; d < rungs.length; d++) {
    if (fits(start - d)) return start - d;
    if (fits(start + d)) return start + d;
  }
  return start;
}

interface Idea {
  rhythm: readonly number[];
  contour: readonly number[];
}

interface Stage {
  chords: readonly Chord[];
  rungs: readonly number[];
  /** Sedicesimi in una battuta */
  bar: number;
  /** Quanto puo' durare una nota, in sedicesimi */
  held: number;
}

/**
 * Le otto battute di una parte: idea, risposta, di nuovo l'idea, e una chiusa di
 * una nota sola. La ripetizione e' voluta: quello che si prevede non distrae.
 */
function phrase({ chords, rungs, bar, held }: Stage, ideas: readonly [Idea, Idea], first: number, force: number): Hit[] {
  const hits: Hit[] = [];
  let place = first;
  for (const [turn, idea] of [ideas[0], ideas[1], ideas[0], null].entries()) {
    const onsets = idea?.rhythm ?? [0];
    onsets.forEach((at, i) => {
      const chord = chords[turn * 2 + Math.floor(at / bar)];
      const strong = at % 8 === 0 || i === onsets.length - 1;
      const wish = i === 0 ? first + (turn === 1 ? 1 : 0) : place + (idea?.contour[i] ?? 0);
      place = settle(rungs, wish, chord, strong);
      const gap = (onsets[i + 1] ?? Math.max(at + 10, held)) - at;
      const midi = rungs[place];
      const next = chords[turn * 2 + Math.floor(at / bar) + 1];
      // Una nota tenuta che stride con l'accordo dopo si ferma prima che arrivi
      const room = next && clashes(midi, next) ? bar - (at % bar) : held;
      hits.push({
        part: 'lead', at: turn * 2 * bar + at, len: Math.min(gap * 0.95, held, room), midi,
        vel: force * (strong ? 0.8 : 0.62),
      });
    });
  }
  return hits;
}

/**
 * La canzone tace nella prima parte, canta nelle due di mezzo, accenna
 * nell'ultima. Il respiro lungo invece non lascia mai la scena.
 */
export function melody(id: string, { tonic, tune = 'song', range = RANGE }: Track, chords: readonly Chord[], bar: 12 | 16): readonly Hit[] {
  const roll = dice(`${id}:melodia`);
  const rungs = ladder(tonic, range);
  const idea = (): Idea => ({ rhythm: pick((tune === 'song' ? RHYTHMS : BREATHS)[bar], roll), contour: pick(CONTOURS, roll) });
  const [a, b, c] = [idea(), idea(), idea()];
  const middle = Math.floor(rungs.length / 2);
  const part = (n: number, ideas: readonly [Idea, Idea], first: number, force: number) =>
    phrase({ chords: chords.slice(n * 8, n * 8 + 8), rungs, bar, held: tune === 'song' ? 10 : 18 }, ideas, first, force)
      .map((hit) => ({ ...hit, at: hit.at + n * 8 * bar }));
  if (tune === 'breath') {
    return [...part(0, [a, b], middle, 0.8), ...part(1, [b, a], middle + 1, 1), ...part(2, [c, b], middle + 2, 1), ...part(3, [a, c], middle, 0.85)];
  }
  return [
    ...part(1, [a, b], middle, 1),
    ...part(2, [c, b], middle + 1, 0.95),
    ...part(3, [a, b], middle - 1, 0.7).filter((hit) => Math.floor(hit.at / bar) % 4 < 2),
  ];
}
