/** I rumori d'ambiente: pioggia, fuoco, mare, bosco. Ad anello come il resto. */

import { RATE, type Stereo, cycle, filter, run, stereo } from './dsp';
import type { AirId } from './types';

const TAU = 2 * Math.PI;
type Roll = () => number;
type Air = (length: number, roll: Roll) => Stereo;

const white = (length: number, roll: Roll): Float32Array =>
  Float32Array.from({ length }, () => roll() * 2 - 1);

/** Due orecchie con due rumori diversi: e' cosi' che l'aria sembra larga */
const wide = (make: (side: number) => Float32Array): Stereo => [make(0), make(1)];

const times = (data: Float32Array, level: (i: number) => number): Float32Array => {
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
const brown = (length: number, roll: Roll): Float32Array =>
  run(leak(white(length, roll), 0.985, 0.1), filter('high', 35));

/** Rosa: la via di mezzo, con la ricetta a tre poli di Paul Kellet */
function pink(length: number, roll: Roll): Float32Array {
  const raw = white(length, roll);
  const poles = [leak(raw, 0.99765, 0.099046), leak(raw, 0.963, 0.2965164), leak(raw, 0.57, 1.0526913)];
  return run(raw.map((x, i) => (poles[0][i] + poles[1][i] + poles[2][i] + x * 0.1848) * 0.12), filter('high', 30));
}

interface Sprinkle {
  /** Quanti al secondo */
  rate: number;
  seconds: number;
  /** Un evento: riceve i secondi passati e un numero a caso tutto suo */
  wave: (t: number, dice: number, roll: Roll) => number;
}

/** Sparge eventi brevi a caso sul cerchio; quelli a cavallo della fine rientrano dall'inizio */
function sprinkle(length: number, roll: Roll, { rate, seconds, wave }: Sprinkle): Stereo {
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

function join(...layers: readonly Stereo[]): Stereo {
  const out = stereo(layers[0][0].length);
  for (const layer of layers) for (const side of [0, 1]) layer[side].forEach((x, i) => { out[side][i] += x; });
  return out;
}

const drop: Sprinkle = {
  rate: 26,
  seconds: 0.05,
  wave: (t, own) => 0.13 * Math.sin(TAU * (900 + own * 2600) * (1 + t * 5) * t) * Math.exp(-t / 0.008),
};
const crackle: Sprinkle = {
  rate: 7,
  seconds: 0.025,
  wave: (t, own, roll) => 0.55 * (roll() * 2 - 1) * Math.exp(-t / (0.0015 + own * 0.005)),
};
/** Un verso d'uccello: tre o quattro fischi che scivolano */
const chirp: Sprinkle = {
  rate: 0.42,
  seconds: 0.75,
  wave: (t, own) => {
    const beat = 0.11 + own * 0.08;
    const n = Math.floor(t / beat);
    const u = (t % beat) / beat;
    if (n > 2 + own * 3) return 0;
    const hz = 2300 + own * 1500 + (n % 2) * 320 + (own > 0.5 ? 700 : -600) * u;
    return 0.1 * Math.sin(TAU * hz * (t % beat)) * Math.sin(Math.PI * u) ** 2;
  },
};
/** La bolla: un sasso che parla sott'acqua, l'altezza sale mentre scoppia */
const bubble: Sprinkle = {
  rate: 34,
  seconds: 0.09,
  wave: (t, own) => 0.1 * Math.sin(TAU * (380 + own * 900) * (1 + t * 7) * t) * Math.exp(-t / 0.02) * Math.min(1, t / 0.003),
};
const rumble: Sprinkle = {
  rate: 0.035,
  seconds: 7,
  // Niente schianti: solo la coda, quella che arriva da lontano
  wave: (t, own, roll) => (roll() * 2 - 1) * Math.min(1, t / 1.4) * Math.exp(-Math.max(0, t - 1.4) / 1.8) * (0.7 + 0.3 * Math.sin(TAU * (0.7 + own) * t)),
};

/** Pareggia i volumi: a parita' di numero nello spartito, ogni ambiente pesa uguale */
const loud = (gain: number, air: Air): Air => (n, roll) => {
  const layer = air(n, roll);
  return [times(layer[0], () => gain), times(layer[1], () => gain)];
};

const RAW: Readonly<Record<AirId, Air>> = {
  brown: (n, roll) => wide(() => brown(n, roll)),
  pink: (n, roll) => wide(() => pink(n, roll)),
  vinyl: (n, roll) => join(
    wide(() => times(run(white(n, roll), filter('high', 3200)), () => 0.012)),
    sprinkle(n, roll, { ...crackle, rate: 9, wave: (t, own, r) => crackle.wave(t, own * 0.2, r) * 0.45 }),
  ),
  rain: (n, roll) => {
    const [gust, slow] = [cycle(n, 0.07), cycle(n, 0.023)];
    return join(
      wide((side) => times(run(run(pink(n, roll), filter('high', 500)), filter('low', 7800)),
        (i) => 1.05 + 0.16 * gust(i + side * 9000) + 0.12 * slow(i))),
      sprinkle(n, roll, drop),
    );
  },
  drops: (n, roll) => sprinkle(n, roll, { ...drop, rate: 5, wave: (t, own, r) => drop.wave(t, own, r) * 1.7 }),
  thunder: (n, roll) => {
    const far = sprinkle(n, roll, rumble);
    for (const side of far) run(run(side, filter('low', 130)), filter('low', 240));
    return [times(far[0], () => 3.4), times(far[1], () => 3.4)];
  },
  waves: (n, roll) => {
    // Due onde di passo diverso: la risacca non arriva mai due volte uguale
    const [a, b] = [cycle(n, 0.093), cycle(n, 0.061)];
    const swell = (i: number) => 0.34 + 0.45 * Math.max(0, a(i)) ** 2 + 0.4 * Math.max(0, b(i)) ** 2;
    return join(
      wide((side) => times(run(pink(n, roll), filter('low', 1500)), (i) => 1.5 * swell(i + side * 12000))),
      wide((side) => times(run(white(n, roll), filter('band', 3400, 0.5)), (i) => 0.13 * swell(i - RATE + side * 9000) ** 2)),
    );
  },
  stream: (n, roll) => {
    const [a, b] = [cycle(n, 0.19), cycle(n, 0.31)];
    return join(
      wide((side) => times(run(pink(n, roll), filter('band', 1100, 0.45)), (i) => 0.75 + 0.1 * a(i + side * 7000) + 0.08 * b(i))),
      sprinkle(n, roll, bubble),
    );
  },
  fire: (n, roll) => {
    const [a, b] = [cycle(n, 0.6), cycle(n, 0.23)];
    return join(
      wide(() => times(run(brown(n, roll), filter('low', 420)), (i) => 0.8 + 0.2 * a(i) + 0.2 * b(i))),
      sprinkle(n, roll, crackle),
    );
  },
  wind: (n, roll) => {
    const [a, b] = [cycle(n, 0.055), cycle(n, 0.13)];
    return wide((side) => times(run(pink(n, roll), filter('band', 420, 0.8)),
      (i) => 1.5 * (0.55 + 0.3 * a(i + side * 20000) + 0.15 * b(i))));
  },
  birds: (n, roll) => sprinkle(n, roll, chirp),
  crickets: (n, roll) => {
    const [trill, breath] = [cycle(n, 27), cycle(n, 0.9)];
    const [low, high] = [cycle(n, 3900), cycle(n, 4350)];
    void roll;
    return wide((side) => Float32Array.from({ length: n }, (_, i) =>
      0.035 * (side ? high(i) : low(i)) * Math.max(0, trill(i + side * 500)) * Math.max(0, breath(i + side * 15000)) ** 0.5));
  },
  train: (n, roll) => {
    // Il doppio colpo delle rotaie, un numero intero di volte nel giro
    const clacks = Math.round(n / RATE / 1.7);
    const gap = n / clacks;
    return wide(() => {
      const bed = times(run(brown(n, roll), filter('low', 300)), () => 0.9);
      for (let c = 0; c < clacks; c++) for (const [late, force] of [[0, 1], [0.2, 0.7]]) {
        const at = Math.floor(c * gap + late * RATE);
        for (let i = 0; i < 2600; i++) bed[(at + i) % n] += 0.16 * force * Math.exp(-i / 500) * Math.sin((TAU * 105 * i) / RATE);
      }
      return bed;
    });
  },
};

const GAINS: Partial<Record<AirId, number>> = {
  vinyl: 2, rain: 1.6, drops: 2.6, thunder: 4.5, wind: 1.7, crickets: 2, birds: 1.8,
};

export const AIRS = Object.fromEntries(
  Object.entries(RAW).map(([id, air]) => [id, loud(GAINS[id as AirId] ?? 1, air)])
) as Readonly<Record<AirId, Air>>;
