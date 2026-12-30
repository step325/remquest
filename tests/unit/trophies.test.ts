/* I trofei. Il piu' vicino e' collection.test.ts, che resta sulla raccolta dei 46. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeBossState } from '../../src/lib/storage';
import {
  defeatsOf, freshTrophies, hasGolden, normalizeTrophies, trophiesWon, withDefeat, withMet,
} from '../../src/lib/trophies';

const melma = { tier: 'common', index: 0 } as const;
const drago = { tier: 'boss', index: 0 } as const;
const zucca = { tier: 'season', index: 0 } as const;
const vuoto = { seen: [], defeated: [] };
const OGGI = '2027-03-01';

test('le sconfitte', async (t) => {
  await t.test('chi aggiorna parte da una per ogni mostro gia\' abbattuto', () => {
    const bestiario = { seen: ['common:0', 'boss:0'], defeated: ['common:0'] };
    assert.equal(defeatsOf(freshTrophies(), bestiario, melma), 1);
    assert.equal(defeatsOf(freshTrophies(), bestiario, drago), 0);
    // E la prossima e' la seconda, senza inventarsi la data della prima
    const dopo = withDefeat(freshTrophies(), bestiario, melma, OGGI);
    assert.equal(dopo.defeats['common:0'], 2);
    assert.deepEqual(dopo.days, {});
  });

  await t.test('la data e\' quella della prima vittoria', () => {
    const una = withDefeat(freshTrophies(), vuoto, melma, OGGI);
    const due = withDefeat(una, { seen: ['common:0'], defeated: ['common:0'] }, melma, '2027-04-01');
    assert.deepEqual([due.defeats['common:0'], due.days['common:0']], [2, OGGI]);
  });

  await t.test('l\'oro resta anche se poi si batte quello normale', () => {
    const oro = withDefeat(freshTrophies(), vuoto, { ...melma, golden: true }, OGGI);
    assert.ok(hasGolden(withDefeat(oro, vuoto, melma, OGGI), melma));
    assert.ok(!hasGolden(withDefeat(freshTrophies(), vuoto, melma, OGGI), melma));
  });

  await t.test('incontrare due volte lo stesso boss di stagione non riscrive niente', () => {
    const uno = withMet(freshTrophies(), zucca);
    assert.equal(withMet(uno, zucca), uno);
    assert.equal(defeatsOf(uno, vuoto, zucca), 0);
  });
});

test('trophiesWon da\' boss, dorati e stagionali, l\'ultimo per primo', () => {
  const bestiario = { seen: [], defeated: ['boss:0', 'common:0', 'boss:3', 'boss:99'] };
  let trofei = withDefeat(freshTrophies(), vuoto, zucca, OGGI);
  trofei = withDefeat(trofei, vuoto, { ...melma, golden: true }, OGGI);
  const vinti = trophiesWon(withMet(trofei, { tier: 'season', index: 1 }), bestiario);
  assert.deepEqual(vinti.bosses.map((x) => x.id), ['boss:3', 'boss:0']);
  assert.deepEqual(vinti.golden, [{ id: 'common:0', foe: { ...melma, golden: true }, day: OGGI }]);
  assert.deepEqual(vinti.seasons, [{ id: 'season:0', foe: zucca, day: OGGI }], 'incontrato non vuol dire vinto');
});

test('normalizeTrophies', async (t) => {
  await t.test('uno storage vuoto o rovinato diventa pulito', () => {
    for (const roba of [undefined, null, 'x', 3, [], { defeats: [1], days: 'x', golden: ['a'], met: {} }]) {
      assert.deepEqual(normalizeTrophies(roba), freshTrophies());
    }
    const misto = { defeats: { a: 2, b: 0, c: -1, d: 1.5, e: 'x' }, golden: { a: OGGI, b: 1 }, met: ['a', 'a', 2] };
    assert.deepEqual(normalizeTrophies(misto), { defeats: { a: 2 }, days: {}, golden: { a: OGGI }, met: ['a'] });
  });

  await t.test('tiene gli id di una versione piu\' nuova', () => {
    assert.equal(normalizeTrophies({ defeats: { 'boss:40': 3 } }).defeats['boss:40'], 3);
  });
});

test('il boss salvato si rilegge com\'era', () => {
  const salvato = (monster: unknown) =>
    normalizeBossState({ format: 7, dayKey: OGGI, remaining: 5, maxHp: 50, cardsPlanned: 10, queueRead: 5, monster }, OGGI).monster;
  assert.deepEqual(salvato({ ...melma, golden: true }), { ...melma, golden: true });
  assert.deepEqual(salvato(melma), melma);
  assert.deepEqual(salvato(zucca), zucca);
  assert.notDeepEqual(salvato({ tier: 'season', index: 6 }), { tier: 'season', index: 6 });
});

test('l\'azzeramento pulisce anche i trofei', () => {
  const code = readFileSync('src/ui/use_panel_state.ts', 'utf8');
  const reset = code.slice(code.indexOf('const onReset'), code.indexOf('return {', code.indexOf('const onReset')));
  assert.match(reset, /setTrophies\(freshTrophies\(\)\)/);
});
