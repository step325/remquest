import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEATS,
  earnedFeats,
  freshTotals,
  newlyEarned,
  normalizeTotals,
} from '../../src/lib/feats';
import { TOTAL_MONSTERS } from '../../src/lib/bestiary';

test('FEATS', async (t) => {
  await t.test('gli identificativi sono unici', () => {
    const ids = FEATS.map((f) => f.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  await t.test('nessuna impresa e\' gia\' meritata appena si comincia', () => {
    assert.deepEqual(earnedFeats(freshTotals()), []);
  });

  await t.test('l\'ultimo volume chiede tutti i mostri che esistono', () => {
    const volumi = FEATS.filter((f) => f.id.startsWith('bestiary_')).map((f) => f.target);
    assert.equal(Math.max(...volumi), TOTAL_MONSTERS, 'nuovi mostri vogliono un volume nuovo');
  });

  await t.test('chi aveva completato i ventisei tiene la sua impresa', () => {
    // Prima seguiva la misura del bestiario: passando a 46 sarebbe sparita a
    // chi l'aveva gia' presa. I traguardi pubblicati non si spostano piu'.
    const ids = earnedFeats({ ...freshTotals(), monstersDefeated: 26 }).map((f) => f.id);
    assert.ok(ids.includes('bestiary_all'));
    assert.ok(!ids.includes('bestiary_46'));
  });

  await t.test('i traguardi gia\' pubblicati non si spostano', () => {
    const pubblicati = {
      cards_100: 100, cards_1000: 1000, cards_5000: 5000, streak_7: 7, streak_30: 30, streak_100: 100,
      combo_50: 50, combo_100: 100, boss_1: 1, boss_10: 10, boss_50: 50, bestiary_10: 10, bestiary_all: 26,
    };
    for (const [id, target] of Object.entries(pubblicati)) {
      assert.equal(FEATS.find((f) => f.id === id)?.target, target, id);
    }
  });
});

test('earnedFeats', async (t) => {
  await t.test('scattano al raggiungimento esatto', () => {
    const ids = earnedFeats({ ...freshTotals(), cards: 100 }).map((f) => f.id);
    assert.ok(ids.includes('cards_100'));
    assert.ok(!ids.includes('cards_1000'));
  });

  await t.test('i traguardi piu' + '\'' + ' bassi restano presi', () => {
    const ids = earnedFeats({ ...freshTotals(), bosses: 50 }).map((f) => f.id);
    assert.ok(ids.includes('boss_1'));
    assert.ok(ids.includes('boss_10'));
    assert.ok(ids.includes('boss_50'));
  });
});

test('newlyEarned', async (t) => {
  await t.test('riporta solo quelle cadute adesso', () => {
    const prima = { ...freshTotals(), cards: 99 };
    const dopo = { ...freshTotals(), cards: 100 };
    assert.deepEqual(
      newlyEarned(prima, dopo).map((f) => f.id),
      ['cards_100']
    );
  });

  await t.test('chi aggiorna non incassa in blocco le imprese nuove', () => {
    // Compaiono gia' meritate, ma il passaggio non e' avvenuto adesso.
    const veterano = { ...freshTotals(), cards: 3000, bosses: 120, days: 160 };
    assert.deepEqual(newlyEarned(veterano, { ...veterano, cards: 3001 }), []);
  });

  await t.test('senza passi avanti non scatta niente', () => {
    const totals = { ...freshTotals(), cards: 500 };
    assert.deepEqual(newlyEarned(totals, totals), []);
  });

  await t.test('un balzo grosso ne fa cadere piu\' di una insieme', () => {
    const ids = newlyEarned(freshTotals(), { ...freshTotals(), bosses: 10 }).map((f) => f.id);
    assert.deepEqual(ids, ['boss_1', 'boss_10']);
  });
});

test('normalizeTotals', async (t) => {
  await t.test('uno storage vuoto parte da zero', () => {
    for (const value of [undefined, null, 'boh', 7]) {
      assert.deepEqual(normalizeTotals(value), freshTotals());
    }
  });

  await t.test('i valori impossibili tornano a zero', () => {
    const t2 = normalizeTotals({ cards: -5, bosses: Number.NaN, bestCombo: 'tanti' });
    assert.equal(t2.cards, 0);
    assert.equal(t2.bosses, 0);
    assert.equal(t2.bestCombo, 0);
  });

  await t.test('i giorni di ripasso si ricostruiscono da quello che si sa', () => {
    // Chi aggiorna non ha il conteggio: un boss abbattuto vale un giorno, e la
    // serie migliore pure. E' il minimo certo, mai un numero inventato.
    assert.equal(normalizeTotals({ bosses: 40, bestStreak: 12 }).days, 40);
    assert.equal(normalizeTotals({ bosses: 3, bestStreak: 12 }).days, 12);
    assert.equal(normalizeTotals({ bosses: 3, bestStreak: 12, days: 50 }).days, 50);
  });

  await t.test('i decimali si troncano: mezza card non esiste', () => {
    assert.equal(normalizeTotals({ cards: 12.7 }).cards, 12);
  });
});
