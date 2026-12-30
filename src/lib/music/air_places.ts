/** I suoni dei luoghi: ognuno serve a un brano, e si riconosce in due secondi. */

import { type Air, type Roll, TAU, drop, join, pink, sprinkle, times, white, wide } from './air_kit';
import { RATE, type Stereo, cycle, filter, run, stereo } from './dsp';
import type { PlaceId } from './types';

const noise = (roll: Roll): number => roll() * 2 - 1;

/** Quanto e' vicino chi passa: arriva, c'e', se ne va. `at` va da 0 a 1 */
const passing = (at: number): number => Math.sin(Math.PI * at) ** 1.4;

/** Un viandante che attraversa la scena a passo costante */
function walk(n: number, passes: number, pace: number, steps: number, step: (out: Stereo, at: number, force: number, side: number) => void): Stereo {
  const out = stereo(n);
  const seconds = n / RATE;
  for (let p = 0; p < passes; p++) {
    const start = ((p + 0.35) / passes) * seconds;
    for (let s = 0; s < steps; s++) {
      const along = (s + 0.5) / steps;
      step(out, (start + s * pace) % seconds, passing(along), p % 2 ? 1 - along : along);
    }
  }
  return out;
}

/** Legno cavo: la nota e un filo di armonica storta, subito spenta */
const wood = (hz: number, life: number) => (t: number): number =>
  Math.min(1, t / 0.001) * (Math.sin(TAU * hz * t) * Math.exp(-t / life) + 0.3 * Math.sin(TAU * hz * 2.76 * t) * Math.exp(-t / (life * 0.3)));

/** Le canne del bambu', accordate col brano: la minore a cinque note, col la a 432 */
const CANES = [432, 513.7, 576.7, 647.3, 769.7, 864];
/** Le note dei cabinati lontani: si minore, come il brano */
const BLIPS = [493.9, 587.3, 659.3, 740, 880, 987.8];

export const PLACES: Readonly<Record<PlaceId, Air>> = {
  // Un ronfo e' un motorino lento, piu' forte quando il gatto inspira
  purr: (n, roll) => {
    const [motor, breath] = [cycle(n, 25), cycle(n, 0.42)];
    return wide((side) => times(run(run(pink(n, roll), filter('low', 260)), filter('high', 60)),
      (i) => 1.5 * Math.max(0, 0.25 + motor(i + side * 60)) * (0.55 + 0.4 * breath(i))));
  },
  // La fiammella di una lampada: niente scoppi, solo aria che tremola
  flame: (n, roll) => {
    const [a, b, c] = [cycle(n, 2.3), cycle(n, 5.1), cycle(n, 0.31)];
    return wide((side) => times(run(pink(n, roll), filter('band', 300, 0.9)),
      (i) => 0.6 + 0.25 * a(i + side * 3000) * c(i) + 0.18 * b(i + side * 1500)));
  },
  // Qualcuno passeggia senza fretta, lontano: la neve attutisce ogni passo
  steps: (n, roll) => {
    const out = walk(n, 2, 1.35, 12, (to, at, force, side) => {
      for (let g = 0; g < 60; g++) {
        const late = roll() * 0.34;
        const press = Math.sin((Math.PI * late) / 0.34);
        drop(to, at + late, 0.02, side, (t) => 0.3 * force * press * noise(roll) * Math.exp(-t / 0.004));
      }
    });
    for (const side of out) run(run(side, filter('band', 1100, 0.7)), filter('low', 1900));
    return out;
  },
  // Trasformatori che ronzano, e qualcuno che gioca due file piu' in la'
  arcade: (n, roll) => {
    const hum = [cycle(n, 100), cycle(n, 200), cycle(n, 0.07)];
    const far = sprinkle(n, roll, { rate: 0.3, seconds: 0.7, wave: (t, own) => {
      const step = Math.floor(t / 0.085);
      if (step > 3 + own * 4) return 0;
      const hz = BLIPS[Math.floor(own * 97 + step * (own > 0.5 ? 1 : 5)) % BLIPS.length];
      return 0.09 * Math.sign(Math.sin(TAU * hz * t)) * Math.exp(-(t % 0.085) / 0.05);
    } });
    for (const side of far) run(side, filter('low', 1500));
    return join(far, wide(() => Float32Array.from({ length: n }, (_, i) =>
      0.012 * (hum[0](i) + 0.5 * hum[1](i)) * (1 + 0.2 * hum[2](i)))));
  },
  // Tazze sui piattini, e ogni tanto la macchina che soffia
  cups: (n, roll) => join(
    sprinkle(n, roll, { rate: 0.28, seconds: 0.5, wave: (t, own) => {
      const hz = 1900 + own * 1500;
      const ring = (at: number) => (at < 0 ? 0 : Math.sin(TAU * hz * at) * Math.exp(-at / 0.07) + 0.4 * Math.sin(TAU * hz * 2.31 * at) * Math.exp(-at / 0.03));
      return 0.07 * (ring(t) + 0.6 * ring(t - 0.09 - own * 0.05));
    } }),
    sprinkle(n, roll, { rate: 0.03, seconds: 3.2, wave: (t, _own, r) => 0.03 * noise(r) * Math.sin((Math.PI * t) / 3.2) ** 2 }),
  ),
  // Il pendolo batte un colpo per tempo del brano; una pagina gira quando vuole
  clock: (n, roll) => {
    const out = sprinkle(n, roll, { rate: 0.07, seconds: 0.6, wave: (t, own, r) =>
      0.07 * noise(r) * Math.sin(Math.PI * Math.min(1, t / (0.35 + own * 0.25))) ** 2 * (0.6 + 0.4 * Math.sin(TAU * 21 * t)) });
    for (const side of out) run(side, filter('band', 2400, 0.5));
    const beats = Math.round(n / RATE / 0.88);
    for (let b = 0; b < beats; b++) {
      drop(out, (b * n) / RATE / beats, 0.08, 0.7, (t) => 0.11 * wood(b % 2 ? 1150 : 1480, 0.012)(t));
    }
    return out;
  },
  // La pioggia sentita da sotto: il tetto si tiene gli acuti e restano i tonfi
  roof: (n, roll) => {
    const [gust, slow] = [cycle(n, 0.06), cycle(n, 0.021)];
    const bed = wide((side) => times(run(run(pink(n, roll), filter('low', 1500)), filter('high', 220)),
      (i) => 0.8 + 0.16 * gust(i + side * 12000) + 0.12 * slow(i)));
    const taps = (rate: number, low: number, span: number, force: number, life: number) =>
      sprinkle(n, roll, { rate, seconds: 0.06, wave: (t, own) =>
        force * Math.min(1, t / 0.0015) * Math.sin(TAU * (low + own * span) * t) * Math.exp(-t / life) });
    // Fitte e leggere sulle tegole; piu' rade e piene quelle che cadono dal bordo
    return join(bed, taps(60, 480, 900, 0.24, 0.005), taps(7, 300, 260, 0.36, 0.012));
  },
  // La penna d'oca: tratti brevi, a gruppi, con le pause per intingere
  quill: (n, roll) => {
    const out = sprinkle(n, roll, { rate: 0.32, seconds: 1.5, wave: (t, own, r) => {
      const stroke = 0.12 + own * 0.09;
      return t > 0.7 + own * 0.8 ? 0 : 0.1 * noise(r) * Math.sin((Math.PI * (t % stroke)) / stroke) ** 2;
    } });
    for (const side of out) run(side, filter('band', 3800, 0.8));
    return out;
  },
  // Il vento muove le foglie, e le canne appese si toccano mentre passa
  bamboo: (n, roll) => {
    const gusts = [cycle(n, 0.07), cycle(n, 0.11)];
    const gust = (i: number) => Math.max(0, 0.35 + 0.45 * gusts[0](i) + 0.3 * gusts[1](i));
    const leaves = wide((side) => times(run(run(white(n, roll), filter('high', 2400)), filter('low', 7000)), (i) => 0.075 * gust(i + side * 8000) ** 1.5));
    const chimes = stereo(n);
    for (let at = 0; at < n / RATE; at += 0.16) {
      if (roll() > gust(at * RATE) * 0.42) continue;
      const hz = CANES[Math.floor(roll() * CANES.length)];
      const force = 0.05 + roll() * 0.07;
      drop(chimes, at + roll() * 0.1, 0.5, roll(), (t) => force * wood(hz, 0.09)(t));
    }
    return join(leaves, chimes);
  },
};
