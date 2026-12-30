/**
 * Leggibilita' dei dieci temi piu' rari, misurata.
 *
 * Il test piu' vicino e' themes.test.ts, che conta le variabili dei soli temi a
 * catalogo: qui si guarda il loro valore, e anche quello delle trame di fondo.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { THEME_RARITY, type ThemeId } from '../../src/lib/theme_catalog';
import { THEME_ART_B } from '../../src/ui/art/items_themes_b';

const IDS = Object.keys(THEME_ART_B) as ThemeId[];
const FILES = readdirSync('src/styles').filter((f) => /^themes_b_.*\.css$/.test(f));
const css = FILES.map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('\n');

type Rgb = readonly [number, number, number];
const TEXT = ['ink', 'soft'];
const ACCENTS = ['dim', 'gold', 'mana'];
const GROUNDS = ['void', 'panel', 'panel-up'];
const BARS = ['blood', 'leaf', 'gold', 'mana', 'sky', 'flame'];

/** Le variabili di un blocco, per nome; un blocco che manca non ne ha */
function vars(source: string, selector: string, prefix: string): Record<string, string> {
  const start = source.indexOf(`${selector} {`);
  if (start < 0) return {};
  const block = source.slice(start, source.indexOf('}', start));
  const found = block.matchAll(new RegExp(`--${prefix}-([\\w-]+):\\s*(#[0-9a-f]{6}|rgba?\\([^)]*\\));`, 'g'));
  return Object.fromEntries([...found].map(([, name, value]) => [name, value]));
}

const linear = (hex: string): Rgb => {
  const at = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return [at(1), at(3), at(5)];
};

const luminance = ([r, g, b]: Rgb) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(linear(a)), luminance(linear(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Distanza fra due tinte in OKLab: tiene conto di chiarezza e tinta insieme */
function distance(a: string, b: string): number {
  const lab = (hex: string) => {
    const [r, g, bl] = linear(hex);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const [p, q] = [lab(a), lab(b)];
  return Math.hypot(...p.map((v, i) => v - q[i]));
}

const expected = Object.keys(vars(readFileSync('src/styles/pixel.css', 'utf8'), '.px', 'px')).sort();
const atLeast = (value: number, min: number, what: string) =>
  assert.ok(value >= min, `${what}: ${value.toFixed(2)} < ${min}`);

for (const id of IDS) {
  const name = id.replace(':', '-');
  const px = vars(css, `.px.${name}`, 'px');

  test(`${name}: tutte le tinte, leggibili su ogni fondo`, () => {
    assert.deepEqual(Object.keys(px).sort(), expected);
    for (const ground of GROUNDS) {
      for (const v of TEXT) atLeast(contrast(px[v], px[ground]), 4.5, `${v} su ${ground}`);
      for (const v of ACCENTS) atLeast(contrast(px[v], px[ground]), 3, `${v} su ${ground}`);
    }
    // Il pulsante «compra» scrive col colore del fondo sopra l'oro
    atLeast(contrast(px.void, px.gold), 4.5, 'void su gold');
    atLeast(contrast(px.blood, px.panel), 3, 'blood su panel');
  });

  test(`${name}: le barre si distinguono`, () => {
    BARS.forEach((a, i) => {
      for (const b of BARS.slice(i + 1)) atLeast(distance(px[a], px[b]), 0.08, `${a} e ${b}`);
    });
  });

  test(`${name}: la trama non mangia il testo`, () => {
    const weave = vars(css, `.px.${name}.rq`, 'tx');
    if (THEME_RARITY[id] !== 'rare') assert.ok(Object.keys(weave).length > 0, 'manca la trama');
    for (const [key, color] of Object.entries(weave)) {
      // Scintille di pochi pixel e fregi nel margine: li' sopra non si legge
      if (/^(spark|edge)-/.test(key)) continue;
      for (const v of TEXT) atLeast(contrast(px[v], color), 4.5, `${v} su ${key}`);
      for (const v of ACCENTS) atLeast(contrast(px[v], color), 3, `${v} su ${key}`);
    }
  });
}

test('il movimento e\' solo dei leggendari, solo nel pannello, e si spegne', () => {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const moving = [...rules.matchAll(/([^{}]+)\{[^{}]*animation:(?!\s*none)[^;]+;/g)].map(([, s]) => s.trim());
  const legends = IDS.filter((id) => THEME_RARITY[id] === 'legendary').map((id) => id.replace(':', '-'));
  assert.deepEqual(moving.sort(), legends.map((n) => `.px.${n}.rq::before`).sort());

  const still = rules.slice(rules.indexOf('prefers-reduced-motion'));
  for (const selector of moving) assert.ok(still.includes(selector), selector);
  assert.match(still, /animation: none/);
  assert.ok(!rules.includes('rq-hud-host'));
});
