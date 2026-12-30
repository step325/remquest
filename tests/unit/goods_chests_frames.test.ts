/*
 * Scrigni e cornici. art.test.ts prova che ogni articolo abbia una figura; qui
 * si prova quello che l'articolo diventa una volta indossato, che li' non c'e'.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHESTS } from '../../src/lib/goods/chests';
import { FRAMES } from '../../src/lib/goods/frames';
import { type Art, artSvg } from '../../src/ui/art/art';
import { chestArt } from '../../src/ui/art/goods_chests';
import { frameArt } from '../../src/ui/art/goods_frames';
import { move } from '../../src/ui/art/goods_frames_kit';

const KB = 1024;

function sana(figura: Art, id: string): void {
  assert.ok(artSvg(figura).length <= 9 * KB, `${id}: ${(artSvg(figura).length / KB).toFixed(1)} KB`);
  for (const s of figura.shapes) {
    assert.match(s.d, /^M[\d\s.,\-a-zA-Z]+$/, id);
    assert.doesNotMatch(s.d, /NaN|undefined|e-|\.\d\d/, id);
  }
}

test('ogni scrigno in vendita ha le sue due figure, diverse da quelle di serie', () => {
  const serie = chestArt('');
  for (const id of Object.keys(CHESTS)) {
    const { closed, open } = chestArt(id);
    assert.notEqual(closed, serie.closed, id);
    assert.notEqual(open, serie.open, id);
    sana(closed, `${id} chiuso`);
    sana(open, `${id} aperto`);
  }
  assert.deepEqual(chestArt('chest:boh'), serie);
});

test('ogni cornice in vendita si vede attorno allo stemma', () => {
  for (const id of Object.keys(FRAMES)) {
    const figura = frameArt(id);
    assert.ok(figura, id);
    sana(figura, id);
  }
  assert.equal(frameArt(''), null);
});

test('spostare, girare e scalare un tracciato', () => {
  assert.equal(move('M1 0H3V2Z', { x: 10, y: 10, scale: 2 }), 'M12 10L16 10L16 14Z');
  assert.equal(move('M0 -4L2 0Z', { x: 0, y: 0, turn: 90 }), 'M4 0L0 2Z');
});
