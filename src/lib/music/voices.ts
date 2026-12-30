/** Gli strumenti: ognuno e' una nota sola, calcolata una volta e poi riusata. */

import { RATE, filter, run } from './dsp';
import { hertz } from './theory';
import type { VoiceId } from './types';

const TAU = 2 * Math.PI;

/** Riempie una nota: `wave` riceve i secondi passati */
function tone(seconds: number, wave: (t: number) => number): Float32Array {
  const data = new Float32Array(Math.round(seconds * RATE));
  // Due millesimi di rampa: un suono che nasce gia' forte fa «tic»
  for (let i = 0; i < data.length; i++) data[i] = wave(i / RATE) * Math.min(1, i / (RATE * 0.002));
  return data;
}

const noise = (): number => Math.random() * 2 - 1;

/** Armoniche che si spengono ognuna col suo passo: [multiplo, forza, durata] */
type Partial3 = readonly [ratio: number, level: number, life: number];
const struck = (seconds: number, partials: readonly Partial3[]) => (hz: number) =>
  tone(seconds, (t) => {
    let sum = 0;
    for (const [ratio, level, life] of partials) {
      if (hz * ratio < RATE * 0.45) sum += level * Math.exp(-t / life) * Math.sin(TAU * hz * ratio * t);
    }
    return sum;
  });

/** Il pianoforte elettrico: una lamina che vibra, e il martelletto che la tocca */
const rhodes = (hz: number) => tone(4, (t) => {
  const body = Math.sin(TAU * hz * t + 0.85 * Math.exp(-t / 0.7) * Math.sin(TAU * hz * t));
  const tine = Math.exp(-t / 0.09) * Math.sin(TAU * hz * t + 0.5 * Math.sin(TAU * hz * 14 * t));
  return Math.exp(-t / 1.5) * (0.62 * body + 0.1 * tine + 0.12 * Math.sin(TAU * hz * 1.003 * t));
});

interface Wire {
  /** Dove si pizzica: vicino al ponte (0.1) e' nasale, a meta' (0.5) e' tonda */
  pick: number;
  /** Quanto in fretta calano le armoniche alte: 2 e' morbido, 1 brillante */
  soft: number;
  /** Secondi in cui la corda si spegne, a meta' tastiera */
  life: number;
  seconds: number;
}

/**
 * Corda pizzicata, sommando le sue armoniche.
 *
 * La prima versione nasceva da un soffio di rumore, come si fa di solito: ogni
 * nota aveva un timbro a caso, e in alcune l'ottava copriva la nota vera. Le
 * frequenze erano giuste e all'orecchio era scordata. Qui la fondamentale e'
 * sempre la piu' forte, per costruzione.
 */
const plucked = ({ pick, soft, life, seconds }: Wire) => (hz: number) => {
  const slow = life * Math.sqrt(220 / hz);
  const count = Math.min(14, Math.floor((RATE * 0.4) / hz));
  const comb = (n: number) => 0.25 + 0.75 * Math.abs(Math.sin(Math.PI * n * pick));
  const partials = Array.from({ length: count }, (_, i): Partial3 => {
    const n = i + 1;
    return [n, (n === 1 ? 1 : comb(n) * 0.85) / n ** soft, slow / (1 + 0.45 * i)];
  });
  const data = struck(seconds, partials)(hz);
  // Il polpastrello: un tocco sordo, non una nota
  const touch = run(Float32Array.from({ length: 900 }, noise), filter('low', 1300, 0.6), false);
  touch.forEach((x, i) => { data[i] += x * 0.12 * Math.exp(-i / 160) * Math.min(1, i / 20); });
  return data;
};

interface Pipe {
  /** Forza delle armoniche, dalla fondamentale */
  harmonics: readonly number[];
  breath: number;
  attack: number;
  vibrato: number;
}

/** Un tubo in cui si soffia: tiene la nota, e il vibrato arriva dopo un attimo */
const blown = ({ harmonics, breath, attack, vibrato }: Pipe) => (hz: number) => {
  const air = run(Float32Array.from({ length: Math.round(6 * RATE) }, noise), filter('band', hz * 2, 2.5), false);
  let phase = 0;
  return tone(6, (t) => {
    const sway = vibrato * Math.min(1, Math.max(0, t - 0.25) / 0.5) * Math.sin(TAU * 4.9 * t);
    phase += (TAU * hz * (1 + sway * 0.006)) / RATE;
    const body = harmonics.reduce((sum, level, n) => sum + level * Math.sin(phase * (n + 1)), 0);
    const puff = breath * (0.35 + Math.exp(-t / 0.07)) * air[Math.min(air.length - 1, Math.round(t * RATE))];
    return Math.min(1, t / attack) * (body * (1 + sway * 0.12) + puff) * 0.6;
  });
};

export const VOICES: Readonly<Record<VoiceId, (hz: number) => Float32Array>> = {
  rhodes,
  // Feltro sui martelletti: poche armoniche, e le alte muoiono subito
  piano: struck(4, [[1, 0.55, 1.6], [2.002, 0.26, 0.9], [3.006, 0.12, 0.5], [4.014, 0.06, 0.3], [5.03, 0.03, 0.2], [7.9, 0.03, 0.03]]),
  guitar: plucked({ pick: 0.3, soft: 1.55, life: 0.95, seconds: 4 }),
  // La chitarra da jazz: corde lisce, tono chiuso, quasi un pianoforte
  jazz: plucked({ pick: 0.4, soft: 2.3, life: 1.25, seconds: 4 }),
  lute: plucked({ pick: 0.16, soft: 1.25, life: 0.6, seconds: 3 }),
  harp: plucked({ pick: 0.45, soft: 1.8, life: 1.3, seconds: 5 }),
  koto: plucked({ pick: 0.11, soft: 1.1, life: 0.8, seconds: 4 }),
  organ: blown({ harmonics: [0.6, 0.28, 0.1, 0.1], breath: 0.1, attack: 0.09, vibrato: 0.3 }),
  vibes: struck(4, [[1, 0.6, 1.9], [4, 0.13, 0.5], [10, 0.04, 0.09]]),
  flute: blown({ harmonics: [0.75, 0.2, 0.07, 0.02], breath: 0.5, attack: 0.07, vibrato: 1 }),
  recorder: blown({ harmonics: [0.8, 0.07, 0.17, 0.02, 0.05], breath: 0.3, attack: 0.04, vibrato: 0.45 }),
  panflute: blown({ harmonics: [0.8, 0.05, 0.11], breath: 1.3, attack: 0.05, vibrato: 0.6 }),
  kalimba: struck(2.5, [[1, 0.65, 0.75], [5.4, 0.1, 0.12], [2, 0.08, 0.4]]),
  musicbox: struck(3, [[1, 0.5, 1.1], [3.01, 0.14, 0.45], [6.2, 0.06, 0.14]]),
  chip: struck(2, [[1, 0.5, 0.5], [3, 0.16, 0.35], [5, 0.08, 0.25]]),
};

/** Le corde: un nastro che ondeggia le fa sembrare scordate */
export const STRINGS: ReadonlySet<VoiceId> = new Set<VoiceId>(['guitar', 'jazz', 'lute', 'harp', 'koto']);

/** Il tappeto: tre seghe scordate e filtrate, che da sole non si notano */
export const pad = (hz: number): Float32Array => {
  const data = tone(9, (t) => [0.996, 1, 1.0045].reduce((sum, detune) => {
    const phase = (hz * detune * t) % 1;
    return sum + (phase * 2 - 1) * 0.2;
  }, 0));
  return run(run(data, filter('low', 900, 0.6), false), filter('low', 1400, 0.6), false);
};

/** Il basso: tondo, con un filo di seconda armonica per chi ascolta dal portatile */
export const bass = struck(5, [[1, 0.8, 2.4], [2, 0.26, 1.1], [3, 0.1, 0.5], [4, 0.04, 0.25]]);

/** Quanto forte suona una nota nel suo primo mezzo secondo: uguale per tutti */
const BODY = 0.3;

/**
 * Una nota pronta da mixare. Il volume si pareggia qui: un liuto e un flauto
 * nascono lontani dieci decibel, e al banco vanno messi alla pari.
 */
export function note(make: (hz: number) => Float32Array, midi: number, tuning: number): Float32Array {
  const data = make(hertz(midi, tuning));
  const size = Math.min(data.length, RATE / 2);
  let power = 0;
  for (let i = 0; i < size; i++) power += data[i] * data[i];
  const gain = BODY / Math.sqrt(power / size + 1e-9);
  return data.map((x) => x * gain);
}
