import test from 'node:test';
import assert from 'node:assert/strict';
import { mapLimit, singleFlight } from '../../src/lib/async';

const giro = () => new Promise((r) => setTimeout(r, 2));

test('mapLimit', async (t) => {
  await t.test('tiene l\'ordine e non supera il limite', async () => {
    let attivi = 0;
    let picco = 0;
    const esito = await mapLimit([1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
      picco = Math.max(picco, ++attivi);
      await giro();
      attivi--;
      return n * 10;
    });
    assert.deepEqual(esito, [10, 20, 30, 40, 50, 60, 70]);
    assert.equal(picco, 3);
  });

  await t.test('lista vuota', async () => {
    assert.deepEqual(await mapLimit([], 3, async (n) => n), []);
  });
});

test('singleFlight', async (t) => {
  await t.test('chi arriva durante il giro aspetta quello, dopo riparte', async () => {
    let giri = 0;
    const leggi = singleFlight(async () => {
      await giro();
      return ++giri;
    });
    assert.deepEqual(await Promise.all([leggi(), leggi(), leggi()]), [1, 1, 1]);
    assert.equal(await leggi(), 2);
  });

  await t.test('un giro fallito non blocca il successivo', async () => {
    let giri = 0;
    const leggi = singleFlight(async () => {
      if (++giri === 1) throw new Error('no');
      return giri;
    });
    await assert.rejects(leggi());
    assert.equal(await leggi(), 2);
  });
});
