/*
 * Le regole del Rifugio. Il piu' vicino e' shop_window.test.ts, che pero' prova
 * scaffali e prezzi: qui ci sono ora, compagno, trofei e cose da sistemare.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { freshDayState } from '../../src/lib/day_state';
import { SPOTS } from '../../src/lib/goods/decor';
import { LANGS, translator } from '../../src/lib/i18n/index';
import { TROPHIES_PER_PAGE, goodsFor, pageOf, petStay, phaseAt, trophiesOf } from '../../src/lib/refuge';
import { CATALOG } from '../../src/lib/shop';
import { freshTrophies } from '../../src/lib/trophies';
import { freshWallet } from '../../src/lib/wallet';
import { type Art, artSvg } from '../../src/ui/art/art';
import { DECOR_ITEM_ART } from '../../src/ui/art/goods_decor';
import { windowAt } from '../../src/ui/art/refuge_skies';
import { STARTER_ART } from '../../src/ui/art/refuge_starters';
import { restIn } from '../../src/ui/refuge_layout';
import { TABS, validTab } from '../../src/ui/tab_ids';

test('la luce segue l\'orologio e copre tutte le ore', () => {
  const ore = Array.from({ length: 24 }, (_, h) => phaseAt(h));
  assert.deepEqual([5, 6, 10, 11, 17, 18, 21, 22].map((h) => ore[h]), [
    'night', 'morning', 'morning', 'day', 'day', 'evening', 'evening', 'night',
  ]);
  assert.ok(ore.every(Boolean));
});

test('il compagno dorme, gira o festeggia', () => {
  const day = freshDayState('2027-01-01');
  assert.equal(petStay(day), 'bed');
  assert.equal(petStay({ ...day, cardsDone: 1 }), 'roam');
  // Contento per le tante card, ma il boss e' ancora in piedi: niente festa
  assert.equal(petStay({ ...day, cardsDone: 90 }), 'roam');
  assert.equal(petStay({ ...day, cardsDone: 90, queueCleared: 1 }), 'party');
});

test('i trofei', async (t) => {
  await t.test('boss, dorati e stagionali insieme, il piu\' recente per primo', () => {
    const vinti = {
      ...freshTrophies(),
      defeats: { 'season:1': 1, 'boss:2': 3 },
      days: { 'season:1': '2027-01-02', 'boss:2': '2026-12-01' },
      golden: { 'boss:2': '2027-01-05', 'common:4': '2026-12-20' },
    };
    const trofei = trophiesOf(vinti, { seen: [], defeated: ['boss:7', 'common:0', 'boss:2', 'boss:99'] });
    // Il drago due volte, di legno e d'oro: gli identificativi non si pestano
    assert.deepEqual(trofei.map((x) => x.id), [
      'gold/boss:2', 'season/season:1', 'gold/common:4', 'plain/boss:2', 'plain/boss:7',
    ]);
    assert.deepEqual(trofei.map((x) => x.metal), ['gold', 'season', 'gold', 'plain', 'plain']);
    // Battuto prima che si segnasse il giorno: in fondo, senza una data inventata
    assert.equal(trofei.at(-1)!.day, undefined);
  });

  await t.test('si sfogliano senza uscire dalle pagine', () => {
    const lista = Array.from({ length: TROPHIES_PER_PAGE + 1 }, (_, i) => i);
    assert.deepEqual(pageOf(lista, 0), { items: lista.slice(0, TROPHIES_PER_PAGE), page: 0, pages: 2 });
    assert.deepEqual(pageOf(lista, 9), { items: [TROPHIES_PER_PAGE], page: 1, pages: 2 });
    assert.deepEqual(pageOf([], 3), { items: [], page: 0, pages: 1 });
  });
});

test('per ogni punto: le cose tue, e quante ne restano all\'emporio', () => {
  const arredi = CATALOG.filter((i) => i.kind === 'decor');
  const nudo = SPOTS.map((s) => goodsFor(s, freshWallet()));
  assert.equal(nudo.reduce((n, g) => n + g.more, 0), arredi.length);
  assert.ok(nudo.every((g) => g.owned.length === 0));

  const tutto = { ...freshWallet(), owned: arredi.map((i) => i.id) };
  for (const spot of SPOTS) {
    const { owned, more } = goodsFor(spot, tutto);
    assert.equal(more, 0);
    assert.ok(owned.every((i) => i.spot === spot));
  }
});

test('ogni punto ha il suo arredo di partenza, disegnato e con un nome', () => {
  for (const spot of SPOTS) {
    const figura = STARTER_ART[spot];
    assert.ok(figura.shapes.length >= 25, `${spot}: ${figura.shapes.length} tracciati`);
    assert.ok(artSvg(figura).length < 9 * 1024, spot);
    for (const s of figura.shapes) assert.match(s.d, /^[Mm][\d\s.,\-a-zA-Z]+$/);
    for (const lang of LANGS) assert.notEqual(translator(lang)(`refuge.start.${spot}`), `refuge.start.${spot}`);
  }
});

test('la scheda salvata si riapre, una sconosciuta torna al Diario', () => {
  for (const { id } of TABS) assert.equal(validTab(id), id);
  assert.ok(TABS.some((x) => x.id === 'rifugio'));
  for (const v of ['', 'cantina', null, 3]) assert.equal(validTab(v), 'diario');
});

test('le finestre seguono l\'ora senza cambiare telaio', async (t) => {
  const finestre: [string, Art][] = [
    ['', STARTER_ART.window],
    ...CATALOG.filter((i) => i.spot === 'window').map((i): [string, Art] => [i.id, DECOR_ITEM_ART[i.id]]),
  ];
  assert.equal(finestre.length, 4);
  for (const [id, figura] of finestre) {
    await t.test(id || 'di serie', () => {
      assert.equal(windowAt(figura, id, 'morning'), figura);
      assert.equal(windowAt(figura, id, 'day'), figura);
      const sera = windowAt(figura, id, 'evening');
      const notte = windowAt(figura, id, 'night');
      assert.notDeepEqual(sera, figura);
      assert.notDeepEqual(notte, sera);
      for (const s of notte.shapes) assert.match(s.d, /^[Mm][\d\s.,\-a-zA-Z]+$/);
      // Quello che viene dopo il paesaggio e' telaio: identico a tutte le ore
      const telaio = (a: Art) => a.shapes.slice(-6);
      assert.deepEqual(telaio(sera), telaio(figura));
      assert.deepEqual(telaio(notte), telaio(figura));
      // Subito dietro il vetro non resta azzurro: era il difetto
      const cielo = notte.shapes.slice(1, 12).map((s) => s.fill);
      assert.ok(!cielo.includes('sky') && !cielo.includes('skyLight'), String(cielo));
    });
  }
});

test('ogni letto ha il suo modo di dormirci', () => {
  const letti = CATALOG.filter((i) => i.spot === 'bed').map((i) => i.id);
  assert.equal(letti.length, 3);
  for (const id of letti) assert.notEqual(restIn(id), restIn(''), id);
  assert.equal(restIn('decor:mai-visto'), restIn(''));
  // Sotto il baldacchino un cappello alto finirebbe dietro la mantovana
  assert.ok(restIn('decor:canopy', 'hat:chef').scale < restIn('decor:canopy').scale);
  assert.equal(restIn('decor:nest', 'hat:chef').scale, restIn('decor:nest').scale);
});
