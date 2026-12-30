/**
 * Le regole della vetrina: cosa dice un articolo e cosa fa il suo pulsante.
 *
 * Il test piu' vicino e' shop.test.ts, che prova catalogo e portafoglio: qui si
 * prova quello che ci sta davanti, e quel file e' gia' lungo il doppio del
 * limite.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_STREAK_TOKENS } from '../../src/lib/gamification';
import { CATALOG, type Item, itemById, itemRarity, wear } from '../../src/lib/shop';
import { nextGoal } from '../../src/lib/next_unlock';
import { type Wallet, freshWallet } from '../../src/lib/wallet';
import { DEPARTMENTS, departmentOf, reachable, shelvesOf, validDepartment } from '../../src/ui/shop_departments';
import { bareItem, neighbour, press, standing } from '../../src/ui/shop_rules';

const wallet = (over: Partial<Wallet>): Wallet => ({ ...freshWallet(), ...over });
const cat = itemById('pet:cat')!;
const crypt = itemById('theme:crypt')!;
const token = itemById('token')!;

/** Il portafoglio dopo il clic, come lo calcola use_panel_state */
function click(item: Item, w: Wallet): Wallet {
  const gesture = press(item, standing(item, w, 0, MAX_STREAK_TOKENS));
  return gesture?.kind === 'wear' ? wear(w, gesture.item) : w;
}

test('togliersi le cose', async (t) => {
  const dressed = wallet({ owned: [cat.id, crypt.id], theme: crypt.id, companion: cat.id });

  await t.test('il pulsante di un compagno in uso lo toglie, e resta posseduto', () => {
    const after = click(cat, dressed);
    assert.equal(after.companion, '');
    assert.equal(after.theme, crypt.id, 'il tema non c\'entra');
    assert.ok(after.owned.includes(cat.id));
  });

  await t.test('il pulsante del tema in uso riporta a quello di serie', () => {
    const after = click(crypt, dressed);
    assert.equal(after.theme, '');
    assert.equal(after.companion, cat.id);
  });

  await t.test('un secondo clic lo rimette', () => {
    assert.equal(click(crypt, click(crypt, dressed)).theme, crypt.id);
  });

  await t.test('la voce «di serie» dello scaffale fa lo stesso', () => {
    assert.equal(wear(dressed, bareItem({ kind: 'theme' })).theme, '');
    assert.equal(wear(dressed, bareItem({ kind: 'companion' })).companion, '');
  });
});

test('standing', async (t) => {
  const at = (item: Item, w: Wallet, tokens = 0) => standing(item, w, tokens, MAX_STREAK_TOKENS);

  await t.test('dice quanto manca', () => {
    const s = at(cat, wallet({ coins: cat.price - 90 }));
    assert.equal(s.status, 'short');
    assert.equal(s.missing, 90);
  });

  await t.test('con le monete giuste si puo\' comprare', () => {
    assert.deepEqual(at(cat, wallet({ coins: cat.price })), { status: 'buy', missing: 0 });
  });

  await t.test('distingue posseduto e in uso', () => {
    assert.equal(at(cat, wallet({ owned: [cat.id] })).status, 'owned');
    assert.equal(at(cat, wallet({ owned: [cat.id], companion: cat.id })).status, 'worn');
  });

  await t.test('coi gettoni al massimo non parla di monete', () => {
    assert.equal(at(token, wallet({ coins: 0 }), MAX_STREAK_TOKENS).status, 'full');
  });
});

test('press', async (t) => {
  await t.test('compra solo cio\' che si puo\' comprare', () => {
    assert.deepEqual(press(cat, { status: 'buy', missing: 0 }), { kind: 'buy', id: cat.id });
    assert.equal(press(cat, { status: 'short', missing: 5 }), null);
    assert.equal(press(token, { status: 'full', missing: 0 }), null);
  });
});

/** Un catalogo in piccolo: la merce vera arriva reparto per reparto */
const SMALL: Item[] = [
  { id: 'hat:a', kind: 'hat', price: 40 },
  { id: 'decor:a', kind: 'decor', spot: 'rug', price: 40 },
  { id: 'decor:b', kind: 'decor', spot: 'wall', price: 70 },
  { id: 'decor:c', kind: 'decor', spot: 'rug', price: 110 },
  { id: 'scene:a', kind: 'scene', price: 40 },
  { id: 'strike:a', kind: 'strike', price: 40 },
  { id: 'strike:b', kind: 'strike', price: 70 },
  { id: 'theme:a', kind: 'theme', price: 250 },
  { id: 'theme:b', kind: 'theme', price: 500 },
  { id: 'pet:a', kind: 'companion', price: 250 },
  { id: 'token', kind: 'token', price: 350 },
];

test('i reparti', async (t) => {
  await t.test('insieme al gettone espongono tutto il catalogo, una volta sola', () => {
    for (const catalog of [CATALOG, SMALL]) {
      const shown = DEPARTMENTS.flatMap((d) =>
        shelvesOf(d.id, catalog).flatMap((s) => s.groups.flatMap((g) => g.items.map((i) => i.id)))
      );
      assert.deepEqual([...shown, 'token'].sort(), catalog.map((i) => i.id).sort());
    }
  });

  await t.test('gli arredi stanno divisi per punto della stanza, e i punti vuoti non si vedono', () => {
    const [{ groups }] = shelvesOf('rifugio', SMALL);
    assert.deepEqual(groups.map((g) => [g.spot, g.items.length]), [['wall', 1], ['rug', 2]]);
  });

  await t.test('uno scaffale senza merce non si mostra', () => {
    assert.deepEqual(shelvesOf('battaglia', SMALL).map((s) => s.kind), ['scene', 'strike']);
  });

  await t.test('di ogni articolo si sa il reparto, e il gettone non ne ha', () => {
    assert.equal(departmentOf('hat'), 'compagno');
    assert.equal(departmentOf('decor'), 'rifugio');
    assert.equal(departmentOf('token'), null);
  });

  await t.test('un reparto ricordato che non esiste piu\' riporta al primo', () => {
    assert.equal(validDepartment('aspetto'), 'aspetto');
    assert.equal(validDepartment('cantina'), 'compagno');
    assert.equal(validDepartment(undefined), 'compagno');
  });

  await t.test('il filtro tiene cio\' che si puo\' prendere, piu\' quello appena toccato', () => {
    const w = wallet({ coins: 45, owned: ['scene:a'] });
    const ids = (kept: string[]) => reachable(SMALL, w, kept).map((i) => i.id);
    assert.deepEqual(ids([]), ['hat:a', 'decor:a', 'strike:a']);
    assert.ok(ids(['scene:a']).includes('scene:a'), 'comprato adesso, non sparisce sotto il fuoco');
  });

  await t.test('il gettone non ha rarita\', tutto il resto si\'', () => {
    for (const i of CATALOG) assert.equal(itemRarity(i.id) === null, i.kind === 'token', i.id);
  });
});

test('il prossimo traguardo', async (t) => {
  const goal = (coins: number, owned: string[] = []) => nextGoal(SMALL, wallet({ coins, owned }))?.item.id;

  await t.test('senza un compagno non propone di vestirlo', () => {
    assert.equal(goal(0), 'scene:a');
    assert.equal(goal(0, ['scene:a', 'strike:a', 'decor:a', 'theme:a']), 'strike:b');
  });

  await t.test('gira fra i reparti: prima quello di cui si ha meno', () => {
    assert.equal(goal(0, ['scene:a']), 'strike:a');
    assert.equal(goal(0, ['scene:a', 'strike:a']), 'decor:a');
    assert.equal(goal(0, ['pet:a', 'scene:a', 'strike:a', 'decor:a']), 'hat:a');
  });

  await t.test('dopo tre cose piccole punta a una grande', () => {
    assert.equal(goal(0, ['scene:a', 'strike:a', 'decor:a']), 'pet:a');
    assert.equal(goal(200, ['scene:a', 'strike:a', 'decor:a']), 'pet:a', 'e non cambia idea risparmiando');
  });

  await t.test('con monete per tutto mostra il pezzo piu\' prezioso, non il meno caro', () => {
    assert.equal(goal(9999), 'theme:b');
  });

  await t.test('il gettone solo quando il resto e\' finito', () => {
    assert.equal(goal(260), 'theme:b');
    assert.equal(goal(0, SMALL.map((i) => i.id)), 'token');
    assert.equal(nextGoal([], wallet({})), null);
  });
});

test('le frecce sulla griglia', async (t) => {
  // Due righe da tre, poi una riga con un articolo solo
  const spots = [0, 1, 2, 3, 4, 5, 6].map((n) => ({ x: (n % 3) * 80, y: Math.floor(n / 3) * 80 }));

  await t.test('di lato e su e giu\'', () => {
    assert.equal(neighbour(spots, 1, 'ArrowRight'), 2);
    assert.equal(neighbour(spots, 1, 'ArrowLeft'), 0);
    assert.equal(neighbour(spots, 1, 'ArrowDown'), 4);
    assert.equal(neighbour(spots, 4, 'ArrowUp'), 1);
  });

  await t.test('sotto a una riga corta va sul piu\' vicino', () => {
    assert.equal(neighbour(spots, 5, 'ArrowDown'), 6);
  });

  await t.test('ai bordi e con gli altri tasti resta dov\'e\'', () => {
    assert.equal(neighbour(spots, 0, 'ArrowUp'), null);
    assert.equal(neighbour(spots, 0, 'ArrowLeft'), null);
    assert.equal(neighbour(spots, 6, 'ArrowDown'), null);
    assert.equal(neighbour(spots, 0, 'a'), null);
  });
});
