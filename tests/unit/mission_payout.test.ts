import test from 'node:test';
import assert from 'node:assert/strict';
import { type DayState, freshDayState } from '../../src/lib/gamification';
import { settleMissions } from '../../src/lib/mission_payout';
import { ALL_MISSIONS_BONUS, MISSION_REWARD, MISSIONS_PER_DAY, missionsForDay } from '../../src/lib/missions';

const giorni = (mese: string, quanti: number) =>
  Array.from({ length: quanti }, (_, i) => `${mese}-${String(i + 1).padStart(2, '0')}`);

test('settleMissions', async (t) => {
  /** Il primo giorno in cui escono tutte queste missioni */
  const giornoCon = (...ids: string[]) => {
    for (let mese = 1; mese <= 12; mese++) {
      for (let anno = 2027; anno < 2040; anno++) {
        for (const day of giorni(`${anno}-${String(mese).padStart(2, '0')}`, 28)) {
          const oggi = missionsForDay(day).map((m) => m.id);
          if (ids.every((id) => oggi.includes(id))) return day;
        }
      }
    }
    throw new Error(`mai insieme: ${ids.join(', ')}`);
  };

  await t.test('paga anche quello che si completa fuori dagli XP', () => {
    // La serie di colpi e la coda svuotata si scrivono a parte: confrontando
    // prima e dopo ogni card, queste missioni risultavano gia' fatte e non
    // pagavano mai.
    for (const [id, patch] of [['combo_10', { bestCombo: 10 }], ['queue_clear', { queueCleared: 1 }]] as const) {
      const esito = settleMissions({ ...freshDayState(giornoCon(id)), ...patch });
      assert.deepEqual(esito.completed.map((m) => m.id), [id]);
      assert.equal(esito.xp, MISSION_REWARD);
      assert.equal(esito.day.totalXp, MISSION_REWARD);
      assert.ok(esito.coins > 0);
    }
  });

  await t.test('una missione si paga una volta sola', () => {
    const primo = settleMissions({ ...freshDayState(giornoCon('combo_10')), bestCombo: 10 });
    const secondo = settleMissions(primo.day);
    assert.equal(secondo.xp + secondo.coins + secondo.completed.length, 0);
    assert.equal(secondo.day, primo.day, 'senza novita\' non serve riscrivere lo stato');
  });

  await t.test('il premio di una missione puo\' completarne un\'altra', () => {
    // 120 XP piu' i 40 della serie fanno 160: la missione dei 150 e' caduta, e
    // al giro dopo sarebbe sembrata gia' pagata.
    const day = { ...freshDayState(giornoCon('combo_10', 'xp_150')), bestCombo: 10, totalXp: 120 };
    const ids = settleMissions(day).completed.map((m) => m.id).sort();
    assert.ok(ids.includes('combo_10') && ids.includes('xp_150'), ids.join(', '));
  });

  await t.test('il tris arriva con l\'ultima, qualunque sia', () => {
    const dayKey = giornoCon('combo_10');
    const pieno: DayState = {
      ...freshDayState(dayKey),
      cardsDone: 500, totalXp: 5000, queueCleared: 1, bossDamage: 5000, easyCards: 100,
      firstWinIds: Array.from({ length: 100 }, (_, i) => String(i)), crits: 100, editingXpToday: 60,
    };
    const prima = settleMissions(pieno);
    assert.equal(prima.completed.length, MISSIONS_PER_DAY - 1);
    const ultima = settleMissions({ ...prima.day, bestCombo: 50 });
    assert.equal(ultima.xp, MISSION_REWARD + ALL_MISSIONS_BONUS);
  });
});
