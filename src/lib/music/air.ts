/** Il tempo che fa: pioggia, fuoco, mare, vento, bosco. I luoghi sono in air_places.ts. */

import { type Air, type Sprinkle, TAU, brown, join, pink, sprinkle, times, white, wide } from './air_kit';
import { PLACES } from './air_places';
import { RATE, cycle, filter, run } from './dsp';
import type { AirId } from './types';

const raindrop: Sprinkle = {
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
  ...PLACES,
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
      sprinkle(n, roll, raindrop),
    );
  },
  drops: (n, roll) => sprinkle(n, roll, { ...raindrop, rate: 5, wave: (t, own, r) => raindrop.wave(t, own, r) * 1.7 }),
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
    const [a, b, c] = [cycle(n, 0.6), cycle(n, 0.23), cycle(n, 2.7)];
    return join(
      wide((side) => times(run(brown(n, roll), filter('low', 360)),
        (i) => 0.75 + 0.2 * a(i + side * 4000) + 0.2 * b(i) + 0.08 * c(i + side * 7000))),
      sprinkle(n, roll, crackle),
      // Ogni tanto cede un ceppo: uno schiocco piu' grave, con la sua coda
      sprinkle(n, roll, { rate: 0.5, seconds: 0.12, wave: (t, own, r) =>
        0.8 * (r() * 2 - 1) * Math.exp(-t / 0.006) + 0.3 * Math.sin(TAU * (160 + own * 220) * t) * Math.exp(-t / 0.03) }),
    );
  },
  wind: (n, roll) => {
    // Tre fischi stretti che si danno il cambio: un soffio largo e fermo pareva un camino
    const howl = (hz: number, turn: number, late: number) => {
      const [gust, sigh] = [cycle(n, turn), cycle(n, turn * 2.7)];
      return wide((side) => times(run(run(pink(n, roll), filter('band', hz, 5)), filter('band', hz, 3)), (i) => {
        const at = i + late * RATE + side * 9000;
        return 4 * Math.max(0, 0.35 + 0.5 * gust(at) + 0.2 * sigh(at)) ** 1.6;
      }));
    };
    return join(howl(330, 0.06, 0), howl(520, 0.083, 5), howl(840, 0.047, 11));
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
  vinyl: 2, rain: 1.6, drops: 2.6, thunder: 4.5, crickets: 2, birds: 1.8,
};

export const AIRS = Object.fromEntries(
  Object.entries(RAW).map(([id, air]) => [id, loud(GAINS[id as AirId] ?? 1, air)])
) as Readonly<Record<AirId, Air>>;
