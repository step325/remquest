/**
 * Scheda di prova delle figure: ogni disegno grande, alle misure vere, come
 * sagoma e con i quattro verdi del tema Game Boy.
 *
 * Uso: node --import ./tests/loader/register.mjs scripts/art_sheet.ts <modulo.ts> <uscita.png>
 * Serve `rsvg-convert`. Disegna tutti gli `Art` esportati dal modulo, anche
 * dentro elenchi e oggetti.
 */

import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { type Art, COLORS, artSvg } from '../src/ui/art/art';
import { rampColor } from '../src/lib/sprite_ramp';

const RAMP = ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'];
const isArt = (v: unknown): v is Art => typeof v === 'object' && v !== null && 'shapes' in v;

function collect(value: unknown, name: string, out: Map<Art, string>): void {
  if (isArt(value)) {
    if (!out.has(value)) out.set(value, name);
  } else if (typeof value === 'object' && value !== null) {
    for (const [key, inner] of Object.entries(value)) collect(inner, `${name}.${key}`, out);
  }
}

const [source, target] = process.argv.slice(2);
const found = new Map<Art, string>();
for (const [key, value] of Object.entries(await import(pathToFileURL(resolve(source)).href))) {
  collect(value, key, found);
}

const W = 330;
const H = 190;
const COLS = 4;
const at = (svg: string, x: number, y: number, side: number) =>
  svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${side}" height="${side}" `);

const cells = [...found].map(([figure, name], i) => {
  const x = (i % COLS) * W;
  const y = Math.floor(i / COLS) * H;
  const gb = artSvg(figure, (n) => rampColor(COLORS[n], RAMP));
  return [
    `<text x="${x + 8}" y="${y + 14}" fill="#8794b8" font-size="11" font-family="monospace">${name} ${(artSvg(figure).length / 1024).toFixed(1)}K</text>`,
    at(artSvg(figure), x + 8, y + 22, 160),
    at(artSvg(figure), x + 180, y + 22, 48),
    at(artSvg(figure), x + 240, y + 30, 32),
    at(artSvg(figure, () => '#232f52'), x + 180, y + 80, 48),
    `<rect x="${x + 236}" y="${y + 80}" width="56" height="56" fill="#9bbc0f"/>`,
    at(gb, x + 240, y + 84, 48),
  ].join('');
});

const width = Math.min(found.size, COLS) * W;
const height = Math.ceil(found.size / COLS) * H;
execFileSync('rsvg-convert', ['-o', resolve(target)], {
  input: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#0b0f1a"/>${cells.join('')}</svg>`,
});
console.log(`${found.size} figure -> ${target}`);
