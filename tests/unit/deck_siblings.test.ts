import test from 'node:test';
import assert from 'node:assert/strict';
import type { RemObject } from '@remnote/plugin-sdk/dist/name_spaces/rem';
import { withSiblings } from '../../src/lib/deck_siblings';

/** Una cartella con venti deck e trenta appunti, contando le chiamate */
function cartella() {
  const chiamate = { figli: 0, controlli: 0 };
  const parent = { _id: 'cartella' } as RemObject;
  const rem = (id: string) =>
    ({ _id: id, getParentRem: async () => parent }) as unknown as RemObject;
  const decks = Array.from({ length: 20 }, (_, i) => rem(`deck${i}`));
  const appunti = Array.from({ length: 30 }, (_, i) => rem(`nota${i}`));
  parent.getChildrenRem = async () => {
    chiamate.figli++;
    return [...decks, ...appunti];
  };
  const isDeck = async (r: RemObject) => {
    chiamate.controlli++;
    return r._id.startsWith('deck');
  };
  return { decks, isDeck, chiamate };
}

test('withSiblings', async (t) => {
  await t.test('trova i deck vicini aprendo la cartella una volta sola', async () => {
    const c = cartella();
    const trovati = c.decks.slice(0, 15);
    const tutti = await withSiblings(trovati, new Set(trovati.map((d) => d._id)), c.isDeck, 8);
    assert.equal(tutti.length, 20);
    assert.equal(c.chiamate.figli, 1);
    assert.equal(c.chiamate.controlli, 35); // 5 deck nuovi + 30 appunti, una volta l'uno
  });

  await t.test('un genitore che non risponde non ferma gli altri', async () => {
    const c = cartella();
    const orfano = {
      _id: 'orfano',
      getParentRem: async () => Promise.reject(new Error('no')),
    } as unknown as RemObject;
    const tutti = await withSiblings([orfano, c.decks[0]], new Set(['orfano']), c.isDeck, 8);
    assert.ok(tutti.some((r) => r._id === 'orfano'));
    assert.ok(tutti.length >= 20);
  });
});
