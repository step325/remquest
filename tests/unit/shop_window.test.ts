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
import { RARITIES } from '../../src/lib/theme_catalog';
import { type Wallet, freshWallet } from '../../src/lib/wallet';
import { SHELVES, bareItem, neighbour, press, standing } from '../../src/ui/shop_rules';

const wallet = (over: Partial<Wallet>): Wallet => ({ ...freshWallet(), ...over });
const cat = itemById('pet:cat')!;
const crypt = itemById('theme:crypt')!;
const token = itemById('token')!;

/** Il portafoglio dopo il clic, come lo calcola use_panel_state */
function click(item: Item, w: Wallet): Wallet {
  const gesture = press(item, standing(item, w, 0, MAX_STREAK_TOKENS));
  return gesture?.kind === 'wear' ? wear(w, gesture.item.kind, gesture.item.id) : w;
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
    const { kind, id } = bareItem('theme');
    assert.equal(wear(dressed, kind, id).theme, '');
    assert.equal(wear(dressed, 'companion', bareItem('companion').id).companion, '');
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

test('gli scaffali', async (t) => {
  await t.test('espongono tutto il catalogo, una volta sola', () => {
    const shown = SHELVES.flatMap((s) => s.groups.flatMap((g) => g.items.map((i) => i.id)));
    assert.deepEqual([...shown].sort(), CATALOG.map((i) => i.id).sort());
  });

  await t.test('i temi sono divisi per rarita\', dalla piu\' comune', () => {
    const { groups } = SHELVES.find((s) => s.kind === 'theme')!;
    assert.deepEqual(groups.map((g) => g.rarity), [...RARITIES]);
    for (const g of groups) for (const i of g.items) assert.equal(itemRarity(i.id), g.rarity, i.id);
  });

  await t.test('il gettone non ha rarita\', tutto il resto si\'', () => {
    for (const i of CATALOG) assert.equal(itemRarity(i.id) === null, i.kind === 'token', i.id);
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
