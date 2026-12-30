/*
 * Dorati e boss di stagione. Il piu' vicino e' bestiary.test.ts, ma prova chi
 * esce fra i 46: qui quella scelta deve restare identica, sotto le novita'.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { isSeasonal, monsterForDay } from '../../src/lib/bestiary';
import { shiftDay } from '../../src/lib/dates';
import { encounterForDay, isGoldenDay } from '../../src/lib/encounters';
import { SEASONS, seasonOn } from '../../src/lib/seasons';

/** Ogni giorno da `from` compreso a `to` escluso */
function* giorni(from: string, to: string) {
  for (let day = from; day < to; day = shiftDay(day, 1)) yield day;
}
const DECENNIO = [...giorni('2027-01-01', '2037-01-01')];

test('le giornate d\'oro', async (t) => {
  await t.test('sono circa una su quaranta, e nessun anno resta a secco', () => {
    const oro = DECENNIO.filter(isGoldenDay);
    const uno = DECENNIO.length / oro.length;
    assert.ok(uno > 34 && uno < 46, `una su ${uno.toFixed(1)}`);
    for (let y = 2027; y < 2037; y++) {
      const n = oro.filter((d) => d.startsWith(String(y))).length;
      assert.ok(n >= 6 && n <= 13, `${y}: ${n}`);
    }
  });

  await t.test('cambiano l\'aspetto, non chi si affronta, e non dipendono dal carico', () => {
    const day = DECENNIO.find(isGoldenDay)!;
    for (const cards of [0, 5, 40, 300]) {
      assert.deepEqual(encounterForDay(day, cards, 40), { ...monsterForDay(day, cards, 40), golden: true });
    }
  });
});

test('le stagioni', async (t) => {
  await t.test('cominciano e finiscono nei giorni scritti, gelo compreso', () => {
    const atteso: [string, number | null][] = [
      ['10-14', null], ['10-15', 0], ['11-05', 0], ['11-06', null],
      ['12-09', null], ['12-10', 1], ['12-31', 1], ['01-01', 1], ['01-06', 1], ['01-07', null],
      ['01-31', null], ['02-01', 2], ['02-28', 2], ['02-29', null], ['03-19', null], ['03-20', 3], ['04-20', 3],
      ['04-21', null], ['07-14', null], ['07-15', 4], ['08-20', 4], ['08-21', null],
      ['09-09', null], ['09-10', 5], ['10-05', 5], ['10-06', null],
    ];
    for (const [data, index] of atteso) assert.equal(seasonOn(`2028-${data}`)?.index ?? null, index, data);
  });

  await t.test('un giorno malformato non e\' mai di stagione', () => {
    for (const day of ['', 'boh', '2027-1-1']) assert.equal(seasonOn(day), null);
  });

  await t.test('ogni boss torna ogni anno, ma non tutti i giorni', () => {
    for (const [i, { from, to }] of SEASONS.entries()) {
      for (let y = 2027; y < 2036; y++) {
        const fine = shiftDay(`${from <= to ? y : y + 1}-${to}`, 1);
        const finestra = [...giorni(`${y}-${from}`, fine)];
        const usciti = finestra.filter((d) => isSeasonal(encounterForDay(d, 40, 40))).length;
        assert.ok(usciti >= 2, `stagione ${i}, ${y}: ${usciti} volte`);
        assert.ok(usciti <= finestra.length / 2, `stagione ${i}, ${y}: ${usciti} volte su ${finestra.length}`);
      }
    }
  });

  await t.test('fuori stagione esce il mostro di sempre', () => {
    for (const day of giorni('2027-05-01', '2027-07-01')) {
      if (!isGoldenDay(day)) assert.deepEqual(encounterForDay(day, 40, 40), monsterForDay(day, 40, 40));
    }
  });
});
