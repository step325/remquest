import test from 'node:test';
import assert from 'node:assert/strict';
import { currentDayKey, dateOfKey, normalizeDayStart, shiftDay } from '../../src/lib/dates';
import { liveDay } from '../../src/lib/state';
import { freshDayState, updateStreak, freshStreakState } from '../../src/lib/gamification';

/** 2 agosto 2026, all'ora data */
const alle = (ore: number, minuti = 0) => new Date(2026, 7, 2, ore, minuti);

test('currentDayKey', async (t) => {
  await t.test('prima dell\'ora scelta e\' ancora ieri', () => {
    assert.equal(currentDayKey('', 4, alle(3, 59)), '2026-08-01');
    assert.equal(currentDayKey('', 4, alle(4)), '2026-08-02');
    assert.equal(currentDayKey('', 0, alle(0)), '2026-08-02');
  });

  await t.test('attraversa mese e anno', () => {
    assert.equal(currentDayKey('', 4, new Date(2027, 0, 1, 2)), '2026-12-31');
  });

  await t.test('spostare l\'ora di notte non riporta indietro la giornata', () => {
    // Alle 2 si passa da mezzanotte alle 4: oggi diventerebbe ieri, e quello
    // che si e' fatto dopo mezzanotte sparirebbe.
    assert.equal(currentDayKey('2026-08-02', 4, alle(2)), '2026-08-02');
    // Poi riparte da solo, all'ora nuova del giorno dopo
    assert.equal(currentDayKey('2026-08-02', 4, new Date(2026, 7, 3, 3)), '2026-08-02');
    assert.equal(currentDayKey('2026-08-02', 4, new Date(2026, 7, 3, 4)), '2026-08-03');
  });

  await t.test('una giornata lontana nel futuro non blocca il gioco', () => {
    assert.equal(currentDayKey('2030-01-01', 0, alle(12)), '2026-08-02');
  });
});

test('shiftDay e dateOfKey', () => {
  assert.equal(shiftDay('2026-08-01', -1), '2026-07-31');
  assert.equal(shiftDay('2026-12-31', 1), '2027-01-01');
  // Cambio dell'ora: il giorno dura 23 ore, ma resta uno
  assert.equal(shiftDay('2026-03-30', -1), '2026-03-29');
  assert.deepEqual(dateOfKey('2026-08-02'), new Date(2026, 7, 2));
});

test('normalizeDayStart', () => {
  assert.equal(normalizeDayStart(4), 4);
  // Mezzanotte scelta a mano resta mezzanotte, non vale come «non scelta»
  assert.equal(normalizeDayStart(0), 0);
  for (const storto of [undefined, null, '4', -1, 7, 2.5, NaN]) {
    assert.equal(normalizeDayStart(storto), 4);
  }
});

test('liveDay', async (t) => {
  const sera = { ...freshDayState('2026-08-01'), cardsDone: 30 };

  await t.test('chi studia all\'una tiene il boss e le card della sera', () => {
    assert.equal(liveDay(sera, 4, alle(1)).cardsDone, 30);
    assert.equal(liveDay(sera, 0, alle(1)).cardsDone, 0);
  });

  await t.test('all\'ora scelta si riparte', () => {
    assert.deepEqual(liveDay(sera, 4, alle(4)), freshDayState('2026-08-02'));
  });

  await t.test('la serie sopravvive al cambio di ora fatto di notte', () => {
    const streak = { ...freshStreakState(), lastActiveDay: '2026-08-02', currentStreak: 40 };
    const giorno = liveDay({ ...sera, dayKey: '2026-08-02' }, 4, alle(2)).dayKey;
    const dopo = updateStreak(streak, giorno, shiftDay(giorno, -1), shiftDay(giorno, -2));
    assert.equal(dopo.currentStreak, 40);
  });
});
