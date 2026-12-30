/** Una nota, il suo inviluppo, e come la si fa suonare al browser. */

import type { FxKind } from '../fx';

export interface Note {
  /** Frequenza in hertz; per il rumore, il centro della banda che passa */
  hz: number;
  /** Da quando parte, in secondi dall'inizio del suono */
  at: number;
  /** Quanto dura, in secondi */
  len: number;
  /** `noise` e' un fruscio filtrato: fiato, tasti, carrelli */
  wave?: 'square' | 'triangle' | 'sine' | 'sawtooth' | 'noise';
  /** Volume, da 0 a 1; uno e' il massimo che il plugin si permette */
  level?: number;
  /** Frequenza d'arrivo, per le note che scivolano */
  to?: number;
  /** Secondi per arrivare al volume pieno, e secondi in cui ci resta */
  attack?: number;
  hold?: number;
  /** Tremolio dell'altezza, in hertz */
  vibrato?: number;
  /** Filtro che si chiude: le frequenze sopra questa vengono smussate */
  cutoff?: number;
}

/** Un pacchetto: una melodia per ogni tipo di evento, nessuno escluso */
export type SoundPack = Readonly<Record<FxKind, readonly Note[]>>;

/** Volume di picco: i suoni accompagnano lo studio, non lo interrompono */
export const GAIN = 0.06;

/** Dove finisce una coda: abbastanza piano da non sentire il taglio */
const SILENCE = 0.0001 / GAIN;

/** Il volume di una nota a un certo istante: lo stesso inviluppo di `playNote` */
export function levelAt({ at, len, level = 1, attack = 0, hold = 0 }: Note, time: number): number {
  const t = time - at;
  if (t < 0 || t > len) return 0;
  if (t < attack) return level * (t / attack);
  const fade = t - attack - hold;
  if (fade <= 0) return level;
  return level * (SILENCE / level) ** (fade / (len - attack - hold));
}

/** Il volume piu' alto della somma: puo' stare solo dove una nota e' arrivata in cima */
const loudest = (notes: readonly Note[]): number =>
  Math.max(...notes.map((n) => {
    const top = n.at + (n.attack ?? 0);
    return notes.reduce((sum, other) => sum + levelAt(other, top), 0);
  }));

/**
 * Abbassa una melodia finche' le note che si accavallano non superano, insieme,
 * il volume di una sola. Cosi' il tetto vale per costruzione e non a orecchio.
 */
export function mix(notes: readonly Note[]): readonly Note[] {
  const peak = loudest(notes);
  if (peak <= 1) return notes;
  // Si ricontrolla: una nota abbassata scende piu' piano, e la somma risale un filo
  return mix(notes.map((n) => ({ ...n, level: (n.level ?? 1) / (peak * 1.005) })));
}

/**
 * Il filtro mangia piu' di meta' del fruscio: qui gli si restituisce il volume che
 * la nota dichiara. Misurato sul suono finito, che resta sotto a `GAIN`.
 */
const NOISE_BOOST = 1.5;

const noises = new WeakMap<BaseAudioContext, AudioBuffer>();

/** Mezzo secondo di fruscio, uguale per tutti: rifarlo a ogni tasto costa */
function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  const ready = noises.get(ctx);
  if (ready) return ready;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate / 2), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  noises.set(ctx, buffer);
  return buffer;
}

/** La sorgente: un oscillatore, o il fruscio passato in un filtro stretto */
function source(ctx: BaseAudioContext, note: Note, start: number) {
  const end = start + note.len;
  const slide = (param: AudioParam) => {
    param.setValueAtTime(note.hz, start);
    if (note.to) param.exponentialRampToValueAtTime(note.to, end);
  };

  if (note.wave === 'noise') {
    const node = ctx.createBufferSource();
    node.buffer = noiseBuffer(ctx);
    node.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    slide(band.frequency);
    return { node, out: node.connect(band) };
  }

  const node = ctx.createOscillator();
  node.type = note.wave ?? 'square';
  slide(node.frequency);
  if (note.vibrato) {
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 5.5;
    depth.gain.value = note.vibrato;
    lfo.connect(depth).connect(node.frequency);
    lfo.start(start);
    lfo.stop(end);
  }
  if (!note.cutoff) return { node, out: node as AudioNode };

  const low = ctx.createBiquadFilter();
  low.type = 'lowpass';
  // A zero il filtro non risuona: di serie alzerebbe il volume sul taglio
  low.Q.value = 0;
  low.frequency.setValueAtTime(note.cutoff, start);
  low.frequency.exponentialRampToValueAtTime(note.cutoff / 5, end);
  return { node, out: node.connect(low) };
}

/** Mette in coda una nota; `zero` e' l'istante in cui comincia la melodia */
export function playNote(ctx: BaseAudioContext, out: AudioNode, note: Note, zero: number): void {
  const { len, level = 1, attack = 0, hold = 0 } = note;
  const start = zero + note.at;
  const peak = GAIN * level * (note.wave === 'noise' ? NOISE_BOOST : 1);
  const envelope = ctx.createGain();

  envelope.gain.setValueAtTime(attack > 0 ? 0 : peak, start);
  if (attack > 0) envelope.gain.linearRampToValueAtTime(peak, start + attack);
  // Coda che scende: senza, ogni nota finirebbe con uno scatto
  envelope.gain.setValueAtTime(peak, start + attack + hold);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + len);

  const { node, out: voice } = source(ctx, note, start);
  voice.connect(envelope).connect(out);
  node.start(start);
  node.stop(start + len);
}
