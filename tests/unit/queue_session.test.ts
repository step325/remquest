import test from 'node:test';
import assert from 'node:assert/strict';
import { QueueSession, isCardReview } from '../../src/lib/queue_session';

test('isCardReview', async (t) => {
  await t.test('una card risposta porta punteggio e identificativo', () => {
    assert.ok(isCardReview({ score: 1, cardId: 'DfrHIxFEqfG6v90C2' }));
    assert.ok(isCardReview({ score: 0 }));
    assert.ok(isCardReview({ cardId: 'abc' }));
  });

  await t.test('traguardi e schermate di scelta non sono card', () => {
    // La coda nuova annuncia anche quelle come card completate, con un payload
    // vuoto: valevano 8 XP e un colpo al boss.
    for (const vuoto of [{}, undefined, null, 'x']) assert.equal(isCardReview(vuoto), false);
  });
});

test('QueueSession', async (t) => {
  const sessione = () => {
    let chiuse = 0;
    const s = new QueueSession(() => void chiuse++);
    return { s, chiuse: () => chiuse };
  };

  await t.test('«Done For Today» chiude la sessione anche senza QueueExit', () => {
    const { s, chiuse } = sessione();
    s.cardLoaded();
    s.urlChanged({ pathname: '/flashcards_home' });
    assert.equal(chiuse(), 1);
  });

  await t.test('la × manda sia l\'uscita sia il cambio di pagina: si chiude una volta', () => {
    const { s, chiuse } = sessione();
    s.cardLoaded();
    s.exited();
    s.urlChanged({ pathname: '/flashcards_close' });
    s.urlChanged({ pathname: '/w/null/notes~' });
    assert.equal(chiuse(), 1);
  });

  await t.test('restare nella coda o navigare fuori non chiude niente', () => {
    const { s, chiuse } = sessione();
    s.urlChanged({ pathname: '/w/null/notes~' });
    s.cardLoaded();
    s.urlChanged({ pathname: '/flashcards' });
    s.urlChanged({ pathname: '/flashcards/abc' });
    s.urlChanged({});
    assert.equal(chiuse(), 0);
  });

  await t.test('una seconda sessione si chiude di nuovo', () => {
    const { s, chiuse } = sessione();
    for (let i = 0; i < 2; i++) {
      s.cardLoaded();
      s.urlChanged({ pathname: '/flashcards_home' });
    }
    assert.equal(chiuse(), 2);
  });
});
