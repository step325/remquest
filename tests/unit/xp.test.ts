import test from 'node:test';
import assert from 'node:assert/strict';
import {
  XP_BY_OUTCOME,
  XP_DAY_BONUS,
  applyReview,
  expectedDayXp,
  firstWinBonus,
  freshDayState,
} from '../../src/lib/gamification';

/* Punteggi di QueueInteractionScore: vedi gamification.test.ts */
const AGAIN = 0;
const HARD = 0.5;
const GOOD = 1;

test('il premio per card cala col volume', async (t) => {
  await t.test('le prime card valgono di piu\', poi scende, e non risale mai', () => {
    for (let n = 1; n < 300; n++) assert.ok(firstWinBonus(n) <= firstWinBonus(n - 1), `risale alla ${n}`);
    assert.ok(firstWinBonus(0) > firstWinBonus(299));
  });

  await t.test('una card saputa vale sempre almeno la sua risposta', () => {
    // Il calo tocca solo il premio: dire a chi ha duecento card in coda che la
    // centesima non vale niente sarebbe una punizione per aver studiato.
    let day = freshDayState('2027-01-01');
    for (let i = 0; i < 200; i++) {
      const passo = applyReview(day, { cardId: String(i), score: HARD }, 0.99);
      assert.ok(passo.gained >= XP_BY_OUTCOME.partial);
      day = passo.day;
    }
  });

  await t.test('otto volte le card non fanno otto volte gli XP', () => {
    // Con quindici XP fissi a card l'intenso saliva otto volte piu' in fretta
    // del principiante: contava solo quanta coda uno si trova davanti.
    const rapporto = expectedDayXp(80) / expectedDayXp(10);
    assert.ok(rapporto > 2 && rapporto < 5, `rapporto ${rapporto.toFixed(1)}`);
  });
});

test('applyReview', async (t) => {
  const oggi = freshDayState('2027-01-01');

  await t.test('la prima card del giorno porta il premio di presenza, una volta', () => {
    const prima = applyReview(oggi, { cardId: 'a', score: GOOD }, 0.99);
    assert.equal(prima.gained, XP_BY_OUTCOME.effort + firstWinBonus(0) + XP_DAY_BONUS);
    const seconda = applyReview(prima.day, { cardId: 'b', score: GOOD }, 0.99);
    assert.equal(seconda.gained, XP_BY_OUTCOME.effort + firstWinBonus(1));
  });

  await t.test('una card dimenticata non apre la giornata e non e\' una vittoria', () => {
    const passo = applyReview(oggi, { cardId: 'a', score: AGAIN }, 0);
    assert.equal(passo.gained, 0);
    assert.equal(passo.day.cardsDone, 0);
    assert.deepEqual(passo.day.firstWinIds, []);
  });

  await t.test('rivedere la stessa card non ripaga il premio', () => {
    const uno = applyReview(oggi, { cardId: 'a', score: GOOD }, 0.99).day;
    assert.equal(applyReview(uno, { cardId: 'a', score: GOOD }, 0.99).gained, XP_BY_OUTCOME.effort);
  });
});
