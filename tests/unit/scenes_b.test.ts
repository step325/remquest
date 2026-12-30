import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { type Shape, artSvg } from '../../src/ui/art/art';
import { BIG, MID, SMALL, type Wheel } from '../../src/ui/art/scenes_b_gears';
import { SCENES_B } from '../../src/ui/art/scenes_b';

// Il test vicino, scenes.test.ts, misura solo tracciati assoluti e gruppi non
// annidati: queste scene usano timbri relativi, archi e pezzi per campata.

const css = ['hud_scenes_b_halls.css', 'hud_scenes_b.css'].map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('');
const LENGTH: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7, Z: 0 };

/** Le ascisse toccate da un tracciato, seguendo la penna anche sui comandi relativi */
function abscissas(d: string): number[] {
  const seen: number[] = [];
  let [x, start] = [0, 0];
  for (const [, cmd, args] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const kind = cmd.toUpperCase();
    const size = LENGTH[kind];
    assert.notEqual(size, undefined, `comando ${cmd}`);
    const nums = (args.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (kind === 'Z') x = start;
    else assert.equal(nums.length % size, 0, d);
    if (kind === 'V' || kind === 'Z') continue;
    for (let i = 0; i < nums.length; i += size) {
      const base = cmd === kind ? 0 : x;
      const xs = kind === 'A' ? [nums[i + 5]] : nums.slice(i, i + size).filter((_, k) => k % 2 === 0);
      seen.push(...xs.map((n) => base + n));
      x = seen[seen.length - 1];
      if (kind === 'M' && i === 0) start = x;
    }
  }
  return seen;
}

const reach = (shapes: readonly Shape[]) => {
  const all = shapes.flatMap((s) => abscissas(s.d));
  return [all.reduce((a, b) => Math.min(a, b)), all.reduce((a, b) => Math.max(a, b))];
};

/** Tutte le classi che una scena mette sui pezzi mobili, a qualunque profondita' */
function classes(node: unknown): string[] {
  if (Array.isArray(node)) return node.flatMap(classes);
  if (typeof node !== 'object' || node === null || !('props' in node)) return [];
  const { className, children } = node.props as { className?: string; children?: unknown };
  return [...(className?.split(' ').slice(0, 1) ?? []), ...classes(children)];
}

test('campata e centro restano nei loro bordi e sotto i 30 KB', () => {
  for (const [id, { tile, center = [] }] of Object.entries(SCENES_B)) {
    const [low, high] = reach(tile);
    assert.ok(low >= -1 && high <= 401, `${id}: campata ${low}..${high}`);
    const [left, right] = reach(center);
    assert.ok(left >= -201 && right <= 201, `${id}: centro ${left}..${right}`);
    const kb = artSvg({ size: 400, shapes: [...tile, ...center] }).length / 1024;
    assert.ok(kb <= 30, `${id}: ${kb.toFixed(1)} KB`);
  }
});

test('ogni pezzo mobile ha la sua regola, e nessuna tocca l\'opacita\'', () => {
  for (const [id, { live }] of Object.entries(SCENES_B)) {
    const used = new Set(classes(live?.()));
    assert.ok(used.size > 0, id);
    for (const name of used) assert.ok(name === 'rq-sb-part' || css.includes(`.${name}`), `${id}: ${name}`);
  }
  assert.doesNotMatch(css, /opacity\s*:/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*animation: none !important/);
});

test('le ruote della torre girano nel rapporto dei loro denti', () => {
  const seconds = (rule: string) => Number(new RegExp(`${rule} \\{[^}]*?(\\d+)s`).exec(css)?.[1]);
  const pace = (w: Wheel, rule: string) => seconds(rule) / w.teeth;
  assert.equal(pace(MID, '\\.rq-sb-gear\\.is-mid'), pace(BIG, '\\.rq-sb-gear'));
  assert.equal(pace(SMALL, '\\.rq-sb-gear\\.is-small'), pace(BIG, '\\.rq-sb-gear'));
});
