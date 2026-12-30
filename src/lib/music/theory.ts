/** Accordi, voci e scale: la grammatica dei brani — logica pura. */

const NOTES: Readonly<Record<string, number>> = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6,
  G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
};

/** Intervalli dalla fondamentale, in semitoni */
const QUALITIES: Readonly<Record<string, readonly number[]>> = {
  '': [0, 4, 7], m: [0, 3, 7], '5': [0, 7], sus2: [0, 2, 7], sus4: [0, 5, 7],
  '6': [0, 4, 7, 9], '69': [0, 4, 7, 9, 14], add9: [0, 4, 7, 14], madd9: [0, 3, 7, 14],
  maj7: [0, 4, 7, 11], maj9: [0, 4, 7, 11, 14], m6: [0, 3, 7, 9], m7: [0, 3, 7, 10],
  m9: [0, 3, 7, 10, 14], m11: [0, 3, 10, 14, 17], '7': [0, 4, 7, 10], '9': [0, 4, 7, 10, 14],
  '13': [0, 4, 10, 14, 21], '7b9': [0, 4, 7, 10, 13], sus9: [0, 5, 7, 10, 14],
  m7b5: [0, 3, 6, 10], dim7: [0, 3, 6, 9],
};

const SCALES: Readonly<Record<string, readonly number[]>> = {
  '': [0, 2, 4, 7, 9],
  m: [0, 3, 5, 7, 10],
  // Il modo dei menestrelli: minore, ma con la sesta che apre
  dor: [0, 2, 3, 5, 7, 9, 10],
};

export interface Chord {
  /** Fondamentale, da 0 (do) a 11 */
  root: number;
  /** Tutte le note, ridotte all'ottava */
  tones: readonly number[];
}

function split(name: string): readonly [root: number, rest: string] {
  const [, note, rest] = /^([A-G][#b]?)(.*)$/.exec(name) ?? [];
  if (NOTES[note] === undefined) throw new Error(`nota sconosciuta: ${name}`);
  return [NOTES[note], rest];
}

export function parseChord(name: string): Chord {
  const [root, quality] = split(name);
  const intervals = QUALITIES[quality];
  if (!intervals) throw new Error(`accordo sconosciuto: ${name}`);
  return { root, tones: intervals.map((i) => (root + i) % 12) };
}

export const parseChords = (line: string): readonly Chord[] =>
  line.trim().split(/\s+/).map(parseChord);

/** Le note della scala, ridotte all'ottava */
export function scaleOf(tonic: string): readonly number[] {
  const [root, mode] = split(tonic);
  const scale = SCALES[mode];
  if (!scale) throw new Error(`scala sconosciuta: ${tonic}`);
  return scale.map((i) => (root + i) % 12);
}

export const tonicOf = (tonic: string): number => split(tonic)[0];

/** Il centro della tastiera: piu' giu' impasta col basso, piu' su punge */
const CENTER = 62;

/** Tutti i modi di posare la mano su quell'accordo */
function turns(tones: readonly number[]): readonly (readonly number[])[] {
  return tones.flatMap((_, turn) =>
    [48, 60].map((octave) =>
      tones.map((_, i) => {
        const at = turn + i;
        return octave + tones[at % tones.length] + 12 * Math.floor(at / tones.length);
      })));
}

/**
 * Le note della mano destra. Dagli accordi di quattro o piu' note si toglie la
 * fondamentale: quella la fa il basso.
 *
 * Fra tutti i rivolti si prende quello che muove meno le dita rispetto
 * all'accordo prima. E' questo a far suonare un giro come un discorso invece che
 * come quattro accordi in fila.
 */
export function voicing(chord: Chord, previous: readonly number[] = []): readonly number[] {
  const { tones } = chord;
  const hand = [...new Set(tones.length > 3 ? tones.slice(1) : tones)].sort((a, b) => a - b);
  const cost = (notes: readonly number[]): number => {
    const center = notes.reduce((n, x) => n + x, 0) / notes.length;
    const travel = previous.length === 0 ? 0
      : notes.reduce((n, x) => n + Math.min(...previous.map((p) => Math.abs(p - x))), 0);
    // Due note attaccate in fondo all'accordo ringhiano
    const growl = notes[1] - notes[0] < 2 ? 6 : 0;
    return travel + Math.abs(center - CENTER) * 0.8 + growl;
  };
  return turns(hand).reduce((best, notes) => (cost(notes) < cost(best) ? notes : best));
}

export const hertz = (midi: number, tuning = 440): number => tuning * 2 ** ((midi - 69) / 12);

/** Caso ripetibile: lo stesso brano deve venire uguale su ogni computer */
export function dice(seed: string): () => number {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
