/** Gli attrezzi per fare i rumori: fruscii, spruzzate di eventi, strati. Tutto ad anello. */

import { RATE, type Stereo, filter, run, stereo } from './dsp';

export const TAU = 2 * Math.PI;
export type Roll = () => number;
export type Air = (length: number, roll: Roll) => Stereo;

export const white = (length: number, roll: Roll): Float32Array =>
  Float32Array.from({ length }, () => roll() * 2 - 1);

/** Due orecchie con due rumori diversi: e' cosi' che l'aria sembra larga */
export const wide = (make: (side: number) => Float32Array): Stereo => [make(0), make(1)];

export const times = (data: Float32Array, level: (i: number) => number): Float32Array => {
  for (let i = 0; i < data.length; i++) data[i] *= level(i);
  return data;
};

/** Un filtro a un polo, col giro di riscaldamento come tutti gli altri */
function leak(data: Float32Array, keep: number, take: number): Float32Array {
  const out = new Float32Array(data.length);
  let last = 0;
  for (let i = Math.max(0, data.length - RATE); i < data.length; i++) last = last * keep + data[i] * take;
  for (let i = 0; i < data.length; i++) out[i] = last = last * keep + data[i] * take;
  return out;
}

/** Rumore bruno: ogni campione ricorda quello prima, e gli acuti spariscono */
export const brown = (length: number, roll: Roll): Float32Array =>
  run(leak(white(length, roll), 0.985, 0.1), filter('high', 35));

/** Rosa: la via di mezzo, con la ricetta a tre poli di Paul Kellet */
export function pink(length: number, roll: Roll): Float32Array {
  const raw = white(length, roll);
  const poles = [leak(raw, 0.99765, 0.099046), leak(raw, 0.963, 0.2965164), leak(raw, 0.57, 1.0526913)];
  return run(raw.map((x, i) => (poles[0][i] + poles[1][i] + poles[2][i] + x * 0.1848) * 0.12), filter('high', 30));
}

export interface Sprinkle {
  /** Quanti al secondo */
  rate: number;
  seconds: number;
  /** Un evento: riceve i secondi passati e un numero a caso tutto suo */
  wave: (t: number, dice: number, roll: Roll) => number;
}

/** Sparge eventi brevi a caso sul cerchio; quelli a cavallo della fine rientrano dall'inizio */
export function sprinkle(length: number, roll: Roll, { rate, seconds, wave }: Sprinkle): Stereo {
  const out = stereo(length);
  const size = Math.round(seconds * RATE);
  for (let n = Math.round((length / RATE) * rate); n > 0; n--) {
    const at = Math.floor(roll() * length);
    const [own, side, force] = [roll(), roll(), 0.25 + roll() ** 2 * 0.75];
    for (let i = 0; i < size; i++) {
      const x = wave(i / RATE, own, roll) * force;
      out[0][(at + i) % length] += x * (1 - side * 0.7);
      out[1][(at + i) % length] += x * (0.3 + side * 0.7);
    }
  }
  return out;
}

export function join(...layers: readonly Stereo[]): Stereo {
  const out = stereo(layers[0][0].length);
  for (const layer of layers) for (const side of [0, 1]) layer[side].forEach((x, i) => { out[side][i] += x; });
  return out;
}

/** Posa un suono breve sul cerchio, a sinistra o a destra (`side` da 0 a 1) */
export function drop(out: Stereo, at: number, seconds: number, side: number, wave: (t: number) => number): void {
  const { length } = out[0];
  const start = Math.round(at * RATE);
  for (let i = 0; i < seconds * RATE; i++) {
    const x = wave(i / RATE);
    out[0][(start + i) % length] += x * (1 - side * 0.7);
    out[1][(start + i) % length] += x * (0.3 + side * 0.7);
  }
}
