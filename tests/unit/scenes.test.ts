import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SCENES } from '../../src/lib/goods/scenes';
import { artSvg, type Shape } from '../../src/ui/art/art';
import { sceneArt } from '../../src/ui/art/scenes';
import { SCENES_A } from '../../src/ui/art/scenes_a';

// Il test vicino, in art.test.ts, guarda solo la vetrina: qui c'e' il fondale,
// che ha una tela sua (campata specchiata) e regole che li' non esistono.

const css = readFileSync('src/styles/hud_scenes.css', 'utf8');
const weight = (shapes: readonly Shape[]) => artSvg({ size: 400, shapes }).length / 1024;

/** Le ascisse di un tracciato, tratto compreso, per lo piu' piccolo e il piu' grande */
function span(shapes: readonly Shape[]): [number, number] {
  let [low, high] = [Infinity, -Infinity];
  for (const { d } of shapes) {
    for (const [, command, rest] of d.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)) {
      const numbers = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
      const xs = command === 'V' ? [] : command === 'H' ? numbers : numbers.filter((_, i) => i % 2 === 0);
      for (const x of xs) [low, high] = [Math.min(low, x), Math.max(high, x)];
    }
  }
  return [low, high];
}

test('ogni campo di battaglia in vendita ha il suo fondale', () => {
  for (const id of Object.keys(SCENES)) assert.ok(sceneArt(id), id);
});

test('i fondali restano nella campata, nel peso e col pavimento al suo posto', () => {
  for (const [id, { tile, center = [] }] of Object.entries(SCENES_A)) {
    const kb = weight([...tile, ...center]);
    assert.ok(kb <= 30, `${id}: ${kb.toFixed(1)} KB`);
    // Oltre i bordi un pezzo coprirebbe la campata accanto, da un lato solo
    const [low, high] = span(tile);
    assert.ok(low >= -1 && high <= 401, `${id}: campata ${low}..${high}`);
    const [left, right] = span(center);
    assert.ok(left >= -201 && right <= 201, `${id}: centro ${left}..${right}`);
    for (const { d } of [...tile, ...center]) assert.match(d, /^M[\d\s.\-MLHVQCZ]+$/, id);
  }
});

test('nei fondali si muovono gruppi con una regola, e mai l\'opacita\'', () => {
  for (const [id, { live }] of Object.entries(SCENES_A)) {
    const groups = live?.() as { props: { className: string } }[];
    assert.ok(groups.length >= 1 && groups.length <= 2, id);
    for (const { props } of groups) {
      const move = props.className.split(' ')[1];
      assert.ok(css.includes(`.${move} {`), move);
    }
  }
  assert.doesNotMatch(css, /opacity\s*:/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*animation: none !important/);
});
