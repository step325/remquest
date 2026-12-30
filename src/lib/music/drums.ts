/** I tamburi, tutti attutiti: segnano il tempo senza chiedere attenzione. */

import type { DrumPart } from './beats';
import { RATE, filter, run } from './dsp';

const TAU = 2 * Math.PI;

function skin(from: number, to: number, drop: number, life: number, seconds: number): Float32Array {
  let phase = 0;
  return Float32Array.from({ length: Math.round(seconds * RATE) }, (_, i) => {
    const t = i / RATE;
    phase += (TAU * (to + (from - to) * Math.exp(-t / drop))) / RATE;
    return Math.sin(phase) * Math.exp(-t / life) * Math.min(1, t / 0.002);
  });
}

function hiss(kind: 'low' | 'high' | 'band', hz: number, q: number, attack: number, life: number, seconds: number): Float32Array {
  const raw = Float32Array.from({ length: Math.round(seconds * RATE) }, () => Math.random() * 2 - 1);
  return run(raw, filter(kind, hz, q), false).map((x, i) => {
    const t = i / RATE;
    return x * Math.min(1, t / attack) * Math.exp(-Math.max(0, t - attack) / life);
  });
}

/** Somma i pezzi di un tamburo, ognuno col suo volume */
function layer(...parts: readonly (readonly [Float32Array, number])[]): Float32Array {
  const out = new Float32Array(Math.max(...parts.map(([data]) => data.length)));
  for (const [data, level] of parts) data.forEach((x, i) => { out[i] += x * level; });
  return out;
}

export const drumKit = (): Readonly<Record<DrumPart, Float32Array>> => ({
  kick: layer([skin(120, 48, 0.035, 0.16, 0.6), 0.95], [hiss('low', 900, 0.7, 0.001, 0.008, 0.05), 0.25]),
  snare: layer([skin(210, 170, 0.02, 0.07, 0.3), 0.3], [hiss('band', 1700, 0.6, 0.002, 0.085, 0.4), 0.55]),
  rim: layer([skin(820, 760, 0.01, 0.018, 0.12), 0.35], [hiss('band', 2300, 1.4, 0.001, 0.014, 0.1), 0.4]),
  brush: hiss('band', 3000, 0.5, 0.03, 0.08, 0.4).map((x) => x * 0.42),
  hat: hiss('high', 6500, 0.7, 0.001, 0.026, 0.16).map((x) => x * 0.2),
  shaker: hiss('band', 5200, 0.8, 0.018, 0.028, 0.18).map((x) => x * 0.3),
  frame: layer([skin(125, 82, 0.03, 0.2, 0.8), 0.75], [hiss('band', 420, 0.8, 0.002, 0.03, 0.15), 0.4]),
  tap: layer([skin(390, 330, 0.01, 0.035, 0.2), 0.28], [hiss('band', 1900, 1, 0.001, 0.016, 0.1), 0.35]),
  jingle: hiss('high', 7200, 1.2, 0.002, 0.07, 0.35).map((x) => x * 0.1),
});
