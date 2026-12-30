import test from 'node:test';
import assert from 'node:assert/strict';
import type { RNPlugin } from '@remnote/plugin-sdk';
import { Notifier } from '../../src/lib/notifier';

/** Finestra finta: aprire un riquadro richiede un giro, come nell'app vera */
function fintaFinestra() {
  const aperti = new Set<string>();
  const chiamate: unknown[][] = [];
  let n = 0;
  const giro = () => new Promise((r) => setTimeout(r, 5));
  const plugin = {
    window: {
      openFloatingWidget: async (...args: unknown[]) => {
        chiamate.push(args);
        await giro();
        const id = `w${++n}`;
        aperti.add(id);
        return id;
      },
      closeFloatingWidget: async (id: string) => {
        await giro();
        aperti.delete(id);
      },
    },
  } as unknown as RNPlugin;
  return { plugin, aperti, chiamate, quanti: () => n };
}

const attesa = (ms: number) => new Promise((r) => setTimeout(r, ms));

test('Notifier', async (t) => {
  await t.test('rispondere alla card dopo non chiude l\'avviso', async () => {
    // Senza l'ultimo argomento RemNote lo chiude al primo clic fuori, e nella
    // coda il clic fuori e' la risposta: durava meno di mezzo secondo.
    const f = fintaFinestra();
    const notifier = new Notifier(f.plugin);
    notifier.now();
    await attesa(20);
    assert.equal(f.chiamate[0][3], false);
    await notifier.close();
  });

  await t.test('due annunci ravvicinati lasciano un solo riquadro', async () => {
    // Livello e missione sulla stessa card: il primo riquadro perdeva il suo
    // identificativo e restava a schermo per sempre.
    const f = fintaFinestra();
    const notifier = new Notifier(f.plugin);
    notifier.now();
    await attesa(1);
    notifier.now();
    await attesa(60);
    assert.equal(f.aperti.size, 1);
    await notifier.close();
    assert.equal(f.aperti.size, 0);
  });

  await t.test('una raffica non apre un riquadro per annuncio', async () => {
    const f = fintaFinestra();
    const notifier = new Notifier(f.plugin);
    for (let i = 0; i < 6; i++) notifier.now();
    await attesa(60);
    assert.ok(f.quanti() <= 2, `aperti ${f.quanti()} riquadri`);
    await notifier.close();
  });

  await t.test('chiudere mentre si sta aprendo non lascia niente', async () => {
    const f = fintaFinestra();
    const notifier = new Notifier(f.plugin);
    notifier.now();
    await attesa(1);
    await notifier.close();
    await attesa(20);
    assert.equal(f.aperti.size, 0);
  });
});
