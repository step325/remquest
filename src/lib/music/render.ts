/** Dallo spartito al suono: un anello stereo, pronto da ripetere senza stacco. */

import { AIRS } from './air';
import { RATE, type Stereo, cycle, filter, loudness, room, run, stereo, wow } from './dsp';
import { drumKit } from './drums';
import { BARS, type Hit, type Part, score, stepsOf } from './score';
import { dice, hertz, tonicOf } from './theory';
import type { AirId, Track } from './types';
import { STRINGS, VOICES, bass, note, pad } from './voices';

/** Tutti i brani suonano forte uguale, e piano: stanno sotto ai pensieri */
export const TARGET_LUFS = -21;

/** Dove sta ognuno: volume, destra o sinistra, quanto va nella stanza */
const DESK: Readonly<Record<Part, readonly [level: number, side: number, send: number]>> = {
  hand: [0.34, -0.12, 0.26], pad: [0.3, 0, 0.35], bass: [0.44, 0, 0.02], lead: [0.3, 0.2, 0.42],
  kick: [0.6, 0, 0.02], snare: [0.8, 0.05, 0.12], rim: [0.95, 0.18, 0.12], brush: [1, 0.1, 0.1],
  hat: [0.85, 0.28, 0.03], shaker: [1, -0.3, 0.05], frame: [0.55, 0, 0.18], tap: [0.9, 0.22, 0.12],
  jingle: [1.2, -0.25, 0.1],
};
const DRUMS: ReadonlySet<Part> = new Set<Part>(['kick', 'snare', 'rim', 'brush', 'hat', 'shaker', 'frame', 'tap', 'jingle']);

/** Quanto ci mette ognuno a spegnersi quando la nota finisce, in secondi */
const RELEASE: Partial<Record<Part, number>> = { pad: 1.4, bass: 0.09, hand: 0.35, lead: 0.25 };

/** Lascia respirare chi gioca: il conto dura qualche secondo */
export type Breathe = () => Promise<void>;

interface Bus {
  music: Stereo;
  drums: Stereo;
  send: Float32Array;
}

/** Posa una nota sul cerchio, con la sua coda */
function lay(bus: Bus, hit: Hit, sample: Float32Array, step: number, trim: number): void {
  const [fader, side, send] = DESK[hit.part];
  const level = fader * trim;
  const { length } = bus.send;
  const drum = DRUMS.has(hit.part);
  const out = drum ? bus.drums : bus.music;
  const release = Math.round((RELEASE[hit.part] ?? 0) * RATE);
  const held = drum ? sample.length : Math.round(hit.len * step);
  const swell = hit.part === 'pad' ? RATE * 1.1 : 1;
  const size = Math.min(sample.length, held + release);
  const start = ((Math.round(hit.at * step) % length) + length) % length;
  const [left, right] = [Math.min(1, 1 - side), Math.min(1, 1 + side)];
  for (let i = 0; i < size; i++) {
    const fade = i <= held ? 1 : (1 - (i - held) / release) ** 2;
    const x = sample[i] * hit.vel * level * fade * Math.min(1, i / swell);
    const at = (start + i) % length;
    out[0][at] += x * left;
    out[1][at] += x * right;
    bus.send[at] += x * send;
  }
}

/** A ogni cassa il resto si fa da parte un momento: e' il respiro del lo-fi */
function duck({ music }: Bus, hits: readonly Hit[], step: number): void {
  const { length } = music[0];
  const size = Math.round(0.26 * RATE);
  for (const hit of hits.filter((h) => h.part === 'kick' && h.vel > 0.5)) {
    const start = ((Math.round(hit.at * step) % length) + length) % length;
    for (let i = 0; i < size; i++) {
      const gain = 1 - 0.24 * Math.min(1, i / 300) * (1 - i / size);
      for (const side of music) side[(start + i) % length] *= gain;
    }
  }
}

function instruments(track: Track): (hit: Hit) => Float32Array {
  const kit = drumKit();
  const tuning = track.tuning ?? 440;
  const makers: Partial<Record<Part, (hz: number) => Float32Array>> = {
    hand: track.hand ? VOICES[track.hand] : undefined,
    lead: track.lead ? VOICES[track.lead] : undefined,
    pad,
    bass,
  };
  const ready = new Map<string, Float32Array>();
  return ({ part, midi }) => {
    const id = `${part}:${midi}`;
    const make = makers[part];
    const sample = ready.get(id) ?? (make ? note(make, midi, tuning) : kit[part as keyof typeof kit]);
    ready.set(id, sample);
    return sample;
  };
}

/** Le due note del battimento, nascoste sotto la tonica del brano */
function binaural(track: Track, length: number, hz: number): Stereo {
  const base = hertz(45 + ((tonicOf(track.tonic) - 9 + 12) % 12), track.tuning);
  const [left, right] = [cycle(length, base), cycle(length, base + hz)];
  return [Float32Array.from({ length }, (_, i) => left(i)), Float32Array.from({ length }, (_, i) => right(i))];
}

function focus(mix: Stereo, track: Track): void {
  if (!track.focus) return;
  const { kind, hz } = track.focus;
  const { length } = mix[0];
  if (kind === 'pulse') {
    const wave = cycle(length, hz);
    for (const side of mix) for (let i = 0; i < length; i++) side[i] *= 0.84 + 0.16 * wave(i);
    return;
  }
  const beat = binaural(track, length, hz);
  mix.forEach((side, s) => { for (let i = 0; i < length; i++) side[i] += beat[s][i] * 0.03; });
}

/** Porta il brano al volume di tutti gli altri, e arrotonda i picchi */
function master(mix: Stereo): Stereo {
  const gain = 10 ** ((TARGET_LUFS - loudness(mix)) / 20);
  for (const side of mix) for (let i = 0; i < side.length; i++) side[i] = Math.tanh(side[i] * gain * 1.1) / 1.1;
  return mix;
}

export async function render(id: string, track: Track, breathe: Breathe = async () => {}): Promise<Stereo> {
  const step = (60 / track.bpm / 4) * RATE;
  const length = Math.round(BARS * stepsOf(track) * step);
  const bus: Bus = { music: stereo(length), drums: stereo(length), send: new Float32Array(length) };
  const hits = score(id, track);
  const sampleOf = instruments(track);
  for (const [n, hit] of hits.entries()) {
    lay(bus, hit, sampleOf(hit), step, track.mix?.[hit.part as 'hand'] ?? 1);
    if (n % 60 === 59) await breathe();
  }
  duck(bus, hits, step);
  await breathe();

  const echo = room(bus.send, track.genre === 'lofi' ? 1.5 : 2.6);
  await breathe();
  const mix = stereo(length);
  for (const s of [0, 1]) {
    const tape = track.genre === 'nature' || (track.hand && STRINGS.has(track.hand)) ? 6 : track.genre === 'lofi' ? 26 : 13;
    const warm = wow(run(run(bus.music[s], filter('low', track.tone, 0.6)), filter('high', 45)), tape);
    for (let i = 0; i < length; i++) mix[s][i] = warm[i] + bus.drums[s][i] * 0.8 + echo[s][i] * 0.5;
    await breathe();
  }

  const roll = dice(`${id}:aria`);
  for (const [air, level] of Object.entries(track.air) as [AirId, number][]) {
    const layer = AIRS[air](length, roll);
    for (const s of [0, 1]) for (let i = 0; i < length; i++) mix[s][i] += layer[s][i] * level;
    await breathe();
  }
  focus(mix, track);
  return master(mix);
}
