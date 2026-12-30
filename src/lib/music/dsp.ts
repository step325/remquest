/**
 * I ferri del mestiere: filtri, eco e nastro su un suono ad anello.
 *
 * Il brano e' un cerchio: quello che esce dalla fine rientra dall'inizio. Per
 * questo ogni filtro fa due giri, uno per scaldarsi e uno per scrivere: al punto
 * di giunzione trova la memoria che avrebbe suonando da sempre, e lo stacco non
 * c'e' proprio, invece di essere nascosto da una dissolvenza.
 */

/** Trentaduemila campioni al secondo: gli acuti oltre i quindicimila qui non servono */
export const RATE = 32_000;

export type Stereo = readonly [Float32Array, Float32Array];

export const stereo = (length: number): Stereo => [new Float32Array(length), new Float32Array(length)];

type Coefficients = readonly [b0: number, b1: number, b2: number, a1: number, a2: number];

/** Le formule di Robert Bristow-Johnson per i filtri a due poli */
export function filter(kind: 'low' | 'high' | 'band', hz: number, q = 0.707): Coefficients {
  const w = (2 * Math.PI * Math.min(hz, RATE * 0.45)) / RATE;
  const cos = Math.cos(w);
  const alpha = Math.sin(w) / (2 * q);
  const a0 = 1 + alpha;
  const [b0, b1, b2] =
    kind === 'low' ? [(1 - cos) / 2, 1 - cos, (1 - cos) / 2]
    : kind === 'high' ? [(1 + cos) / 2, -(1 + cos), (1 + cos) / 2]
    : [alpha, 0, -alpha];
  return [b0 / a0, b1 / a0, b2 / a0, (-2 * cos) / a0, (1 - alpha) / a0];
}

/** Applica un filtro sul posto. `loop` fa il giro di riscaldamento */
export function run(data: Float32Array, [b0, b1, b2, a1, a2]: Coefficients, loop = true): Float32Array {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  const step = (x: number): number => {
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
  // Bastano gli ultimi due secondi: prima di allora il filtro ha gia' dimenticato
  if (loop) for (let i = Math.max(0, data.length - RATE * 2); i < data.length; i++) step(data[i]);
  for (let i = 0; i < data.length; i++) data[i] = step(data[i]);
  return data;
}

/** Un'onda lenta che nel giro del brano ci sta un numero intero di volte */
export function cycle(length: number, hz: number): (i: number) => number {
  const turns = Math.max(1, Math.round((hz * length) / RATE));
  const k = (2 * Math.PI * turns) / length;
  return (i) => Math.sin(k * i);
}

/** Il nastro che non gira mai alla stessa velocita': l'altezza ondeggia appena */
export function wow(data: Float32Array, depth: number): Float32Array {
  const { length } = data;
  const [slow, fast] = [cycle(length, 0.45), cycle(length, 5.3)];
  const out = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const at = i + length - (slow(i) + 1) * depth - (fast(i) + 1) * depth * 0.045;
    const whole = Math.floor(at);
    const rest = at - whole;
    out[i] = data[whole % length] * (1 - rest) + data[(whole + 1) % length] * rest;
  }
  return out;
}

/** Lunghezze prime fra loro, in campioni: cosi' gli echi non si sommano mai in coro */
const LINES = [1427, 1783, 2011, 2399, 2741, 3163, 3557, 3931];

/**
 * La stanza: otto linee di ritardo che si passano il suono, sempre piu' piano e
 * sempre piu' cupo. `decay` e' in secondi, `dark` toglie gli acuti a ogni giro.
 */
export function room(send: Float32Array, decay: number, dark = 0.45): Stereo {
  const out = stereo(send.length);
  const lines = LINES.map((n) => new Float32Array(n));
  const feed = LINES.map((n) => 10 ** ((-3 * n) / (decay * RATE)));
  const tails = LINES.map(() => 0);
  const heads = LINES.map(() => 0);
  const turn = (i: number, write: boolean) => {
    let sum = 0;
    for (let l = 0; l < 8; l++) sum += tails[l] = lines[l][heads[l]] * (1 - dark) + tails[l] * dark;
    if (write) {
      out[0][i] = (tails[0] - tails[2] + tails[4] - tails[6]) * 0.5;
      out[1][i] = (tails[1] - tails[3] + tails[5] - tails[7]) * 0.5;
    }
    for (let l = 0; l < 8; l++) {
      lines[l][heads[l]] = send[i] + (tails[l] - sum * 0.25) * feed[l];
      if (++heads[l] === LINES[l]) heads[l] = 0;
    }
  };
  for (let i = Math.max(0, send.length - Math.ceil(decay * RATE * 1.5)); i < send.length; i++) turn(i, false);
  for (let i = 0; i < send.length; i++) turn(i, true);
  return out;
}

/** Quanto suona forte, all'orecchio e non sul righello: la misura LUFS, senza soglie */
export function loudness([left, right]: Stereo): number {
  let power = 0;
  for (const channel of [left, right]) {
    const heard = run(run(Float32Array.from(channel), filter('high', 60, 0.5)), filter('high', 1500, 0.707));
    // Lo scaffale di K: gli acuti contano quattro decibel in piu'
    const base = run(Float32Array.from(channel), filter('high', 60, 0.5));
    for (let i = 0; i < base.length; i++) power += (base[i] + heard[i] * 0.585) ** 2;
  }
  return -0.691 + 10 * Math.log10(power / left.length + 1e-12);
}
