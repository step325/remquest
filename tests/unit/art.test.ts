import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MONSTER_COUNT, TIERS } from '../../src/lib/bestiary';
import { CATALOG } from '../../src/lib/shop';
import { rampColor, parseRamp } from '../../src/lib/sprite_ramp';
import { type ColorName, COLORS, artDataUrl, artSvg, colorVar } from '../../src/ui/art/art';
import { COMPANION_ART, companionArt } from '../../src/ui/art/companions';
import { ITEM_ART } from '../../src/ui/art/items';
import { SIDEBAR_ART } from '../../src/ui/art/icon';
import { MONSTER_ART } from '../../src/ui/art/monsters';

const themes = ['themes.css', 'themes_art.css'].map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('');

test('ogni mostro del bestiario ha la sua figura', () => {
  for (const tier of TIERS) assert.equal(MONSTER_ART[tier].length, MONSTER_COUNT[tier], tier);
});

test('ogni articolo dell\'emporio ha la sua figura', () => {
  for (const item of CATALOG) {
    if (item.kind === 'companion') {
      const pose = COMPANION_ART[item.id];
      assert.ok(pose?.idle && pose.asleep && pose.happy, item.id);
    } else assert.ok(ITEM_ART[item.id], item.id);
  }
  assert.equal(companionArt('pet:inesistente'), null);
});

test('le figure usano tracciati validi e coordinate corte', () => {
  const figure = [...Object.values(MONSTER_ART).flat(), ...Object.values(ITEM_ART)];
  for (const f of figure) {
    for (const s of f.shapes) assert.match(s.d, /^[Mm][\d\s.,\-a-zA-Z]+$/);
    assert.ok(!artSvg(f).includes('undefined'));
  }
});

test('l\'icona della barra sta in un url() senza virgolette libere', () => {
  assert.doesNotMatch(artDataUrl(SIDEBAR_ART), /["\s]/);
});

test('il tema Game Boy ridipinge ogni colore con la sua rampa', () => {
  // Le figure prendono il colore da una variabile: se ne manca una, sullo
  // schermo a quattro verdi resta una macchia a colori.
  const ramp = parseRamp(/--px-sprite-ramp:([^;]+);/.exec(themes)?.[1] ?? '');
  assert.equal(ramp.length, 4);
  for (const name of Object.keys(COLORS) as ColorName[]) {
    assert.ok(themes.includes(`${colorVar(name)}: ${rampColor(COLORS[name], ramp)};`), name);
  }
});
