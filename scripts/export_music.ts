/**
 * Salva i brani come WAV, per ascoltarli fuori da RemNote.
 *
 * Uso: node --import ./tests/loader/register.mjs scripts/export_music.ts <cartella> [id...]
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { RATE, type Stereo } from '../src/lib/music/dsp';
import { TRACKS } from '../src/lib/music/index';
import { render } from '../src/lib/music/render';

function wav([left, right]: Stereo): Buffer {
  const body = Buffer.alloc(left.length * 4);
  for (let i = 0; i < left.length; i++) {
    body.writeInt16LE(Math.round(left[i] * 32767), i * 4);
    body.writeInt16LE(Math.round(right[i] * 32767), i * 4 + 2);
  }
  const head = Buffer.alloc(44);
  head.write('RIFF', 0);
  head.writeUInt32LE(36 + body.length, 4);
  head.write('WAVEfmt ', 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(2, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 4, 28);
  head.writeUInt16LE(4, 32);
  head.writeUInt16LE(16, 34);
  head.write('data', 36);
  head.writeUInt32LE(body.length, 40);
  return Buffer.concat([head, body]);
}

const [folder, ...only] = process.argv.slice(2);
mkdirSync(folder, { recursive: true });
for (const [id, track] of Object.entries(TRACKS)) {
  if (only.length > 0 && !only.includes(id)) continue;
  const start = performance.now();
  const loop = await render(id, track);
  writeFileSync(join(folder, `${id.replace('music:', '')}.wav`), wav(loop));
  const peak = loop.reduce((n, side) => side.reduce((m, x) => Math.max(m, Math.abs(x)), n), 0);
  console.log(id, `${(loop[0].length / RATE).toFixed(1)}s`, `picco ${peak.toFixed(2)}`, `${Math.round(performance.now() - start)}ms`);
}
