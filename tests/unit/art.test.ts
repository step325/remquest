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
import { STRIKES } from '../../src/lib/goods/strikes';
import { STRIKE_ART, strikeArt } from '../../src/ui/art/strikes';
import { ANCHORS } from '../../src/ui/art/anchors';
import { HAT_PARTS, dressedArt } from '../../src/ui/art/hats_worn';
import { HATS } from '../../src/lib/goods/hats';
import { DECOR, SPOTS } from '../../src/lib/goods/decor';
import { SEASON_ART } from '../../src/ui/art/monsters_season';

const themes = ['themes.css', 'themes_art.css'].map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('');

test('ogni mostro del bestiario ha la sua figura', () => {
  for (const tier of TIERS) assert.equal(MONSTER_ART[tier].length, MONSTER_COUNT[tier], tier);
});

test('ogni boss di stagione ha una figura ricca ma entro il peso', () => {
  assert.equal(SEASON_ART.length, 6);
  for (const [i, f] of SEASON_ART.entries()) {
    assert.ok(f.shapes.length >= 25, `${i}: ${f.shapes.length} tracciati`);
    assert.ok(artSvg(f).length <= 11 * 1024, `${i}: ${artSvg(f).length} byte`);
  }
});

test('ogni articolo dell\'emporio ha la sua figura', () => {
  for (const item of CATALOG) {
    if (item.kind === 'companion') {
      const pose = COMPANION_ART[item.id];
      assert.ok(pose?.idle && pose.asleep && pose.happy, item.id);
      // Senza punti d'appoggio un accessorio comprato non si vedrebbe addosso
      const points = ANCHORS[item.id];
      assert.ok(points?.idle && points.asleep && points.happy, `${item.id} senza punti d'appoggio`);
    } else assert.ok(ITEM_ART[item.id], item.id);
  }
  assert.equal(companionArt('pet:inesistente'), null);
});

test('ogni accessorio in vendita si indossa, su ogni compagno e in ogni posa', () => {
  assert.deepEqual(Object.keys(HAT_PARTS).sort(), Object.keys(HATS).sort());
  for (const hat of Object.keys(HATS)) {
    const shown = ITEM_ART[hat];
    assert.ok(shown.shapes.length >= 25, `${hat}: ${shown.shapes.length} tracciati`);
    assert.ok(artSvg(shown).length <= 9 * 1024, `${hat}: ${artSvg(shown).length} byte`);
    for (const pet of Object.keys(COMPANION_ART)) {
      for (const mood of ['idle', 'asleep', 'happy'] as const) {
        const bare = companionArt(pet, mood)!;
        const worn = dressedArt(pet, mood, hat)!;
        assert.ok(worn.shapes.length > bare.shapes.length, `${hat} su ${pet} ${mood}`);
        assert.doesNotMatch(artSvg(worn), /NaN|Infinity|undefined/, `${hat} su ${pet} ${mood}`);
      }
    }
  }
});

test('ogni punto del Rifugio ha arredi fra cui scegliere, uno alla portata di tutti', () => {
  for (const spot of SPOTS) {
    const here = Object.entries(DECOR).filter(([, d]) => d.spot === spot);
    assert.ok(here.length >= 3, `${spot}: ${here.length} arredi`);
    assert.ok(here.some(([, d]) => d.rarity === 'common'), `${spot} senza un arredo comune`);
    for (const [id] of here) {
      const shown = ITEM_ART[id];
      assert.ok(shown.shapes.length >= 25, `${id}: ${shown.shapes.length} tracciati`);
      assert.ok(artSvg(shown).length <= 9 * 1024, `${id}: ${artSvg(shown).length} byte`);
    }
  }
});

test('un accessorio sconosciuto o nessuno lascia il compagno com\'e\'', () => {
  for (const hat of ['', 'hat:inesistente', 'toString']) {
    assert.equal(dressedArt('pet:cat', 'idle', hat), companionArt('pet:cat', 'idle'));
  }
  assert.equal(dressedArt('pet:inesistente', 'idle', 'hat:crown'), null);
});

test('le figure usano tracciati validi e coordinate corte', () => {
  const figure = [...Object.values(MONSTER_ART).flat(), ...SEASON_ART, ...Object.values(ITEM_ART)];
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

test('ogni stile di colpo ha tutti i pezzi, e il suo movimento', () => {
  assert.deepEqual(Object.keys(STRIKE_ART).sort(), Object.keys(STRIKES).sort());
  const css = readFileSync('src/styles/hud_styles.css', 'utf8');
  for (const [id, { slash, cross, contact, shards, detail }] of Object.entries(STRIKE_ART)) {
    assert.deepEqual([slash.length, cross.length, shards.length], [3, 3, 3], id);
    assert.ok(detail.length > 0, id);
    for (const f of [...slash, ...cross, contact, ...shards, ...detail]) {
      assert.ok(artSvg(f).length < 9 * 1024, id);
      for (const s of f.shapes) assert.match(s.d, /^M[\d\s.\-MLQCZ]+$/, id);
    }
    assert.ok(css.includes(`.rq-st-${id.split(':')[1]} `), id);
  }
  // Uno stile tolto dal catalogo non lascia il colpo invisibile
  assert.equal(strikeArt('strike:inesistente').slash.length, 3);
});

test('gli stili di colpo cambiano il movimento, mai i tempi di serie', () => {
  const css = readFileSync('src/styles/hud_styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (/rq-aftermath/.test(selector)) continue;
    assert.doesNotMatch(body, /animation(-duration|-delay|-iteration-count)?:|--rq-hit/, selector.trim());
  }
  assert.doesNotMatch(css, /infinite|alternate/);
});
