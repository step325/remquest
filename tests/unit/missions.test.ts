import test from 'node:test';
import assert from 'node:assert/strict';
import { IT } from '../../src/lib/i18n/it';
import {
  ALL_MISSIONS_BONUS,
  MISSION_POOL,
  MISSION_REWARD,
  MISSIONS_PER_DAY,
  missionReward,
  missionsForDay,
} from '../../src/lib/missions';
import { applyReview, freshDayState } from '../../src/lib/gamification';

const giorni = (mese: string, quanti: number) =>
  Array.from({ length: quanti }, (_, i) => `${mese}-${String(i + 1).padStart(2, '0')}`);

test('missionsForDay', async (t) => {
  await t.test('ne assegna sempre tre', () => {
    for (const day of giorni('2026-08', 31)) {
      assert.equal(missionsForDay(day).length, MISSIONS_PER_DAY);
    }
  });

  await t.test('lo stesso giorno da\' sempre le stesse', () => {
    const a = missionsForDay('2026-08-02').map((m) => m.id);
    const b = missionsForDay('2026-08-02').map((m) => m.id);
    assert.deepEqual(a, b, 'le missioni non possono cambiare a meta\' giornata');
  });

  await t.test('mai due volte la stessa nello stesso giorno', () => {
    for (const day of giorni('2026-09', 30)) {
      const ids = missionsForDay(day).map((m) => m.id);
      assert.equal(new Set(ids).size, ids.length, `doppione il ${day}: ${ids.join(', ')}`);
    }
  });

  await t.test('in un mese girano parecchie missioni diverse', () => {
    const viste = new Set<string>();
    for (const day of giorni('2026-10', 31)) {
      for (const m of missionsForDay(day)) viste.add(m.id);
    }
    assert.ok(viste.size >= 8, `solo ${viste.size} missioni diverse in un mese`);
  });

  await t.test('nessun giorno resta senza una missione facile', () => {
    // Tre obiettivi tosti insieme scoraggiano invece di invogliare.
    for (const day of giorni('2026-11', 30)) {
      const facili = missionsForDay(day).filter((m) => m.easy);
      assert.ok(facili.length >= 1, `il ${day} non ha nessuna missione abbordabile`);
    }
  });

  await t.test('ogni missione sa leggere il proprio progresso', () => {
    const day = freshDayState('2026-08-02');
    for (const mission of MISSION_POOL) {
      const valore = mission.progress(day);
      assert.equal(typeof valore, 'number', `${mission.id} non restituisce un numero`);
      assert.equal(valore, 0, `${mission.id} parte gia' avviata su una giornata vuota`);
      assert.ok(mission.target > 0, `${mission.id} ha un obiettivo non positivo`);
      assert.ok(IT[mission.key], `${mission.id} non ha una frase nel dizionario`);
    }
  });

  await t.test('gli identificativi sono unici in tutto il mazzo', () => {
    const ids = MISSION_POOL.map((m) => m.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});

test('missioni su misura', async (t) => {
  const tutte = (usual: number) => {
    const viste = new Map<string, number>();
    for (const day of giorni('2027-01', 31).concat(giorni('2027-03', 31), giorni('2027-05', 31))) {
      for (const m of missionsForDay(day, usual)) viste.set(m.id, m.target);
    }
    return viste;
  };

  await t.test('senza storico restano quelle fisse', () => {
    // Anche per chi aggiorna a giornata cominciata: gli obiettivi gia' a
    // schermo non devono cambiare sotto gli occhi.
    for (const day of giorni('2026-08', 31)) {
      for (const m of missionsForDay(day)) {
        assert.equal(m.target, MISSION_POOL.find((p) => p.id === m.id)!.target);
      }
    }
  });

  await t.test('il carico cambia i numeri, non quali missioni escono', () => {
    for (const day of giorni('2026-08', 31)) {
      const fisse = missionsForDay(day).map((m) => m.id);
      assert.deepEqual(missionsForDay(day, 10).map((m) => m.id), fisse);
      assert.deepEqual(missionsForDay(day, 200).map((m) => m.id), fisse);
    }
  });

  await t.test('chi fa dieci card non si vede chiedere cento card', () => {
    const m = tutte(10);
    assert.ok(m.get('cards_20')! <= 6);
    assert.ok(m.get('cards_100')! <= 12);
  });

  await t.test('chi ne fa duecento non le trova regalate', () => {
    const m = tutte(200);
    assert.ok(m.get('cards_20')! >= 80);
    assert.ok(m.get('cards_100')! > 200);
  });

  await t.test('le facili riescono anche a chi preme sempre Partially', () => {
    // Fatta la sua giornata solita, senza critici e senza nemmeno un "Easily":
    // punti vita, card e XP facili devono tornare lo stesso.
    for (const usual of [10, 30, 80, 200]) {
      let day = freshDayState('2027-01-01');
      for (let i = 0; i < usual; i++) {
        day = applyReview(day, { cardId: String(i), score: 0.5 }, 0.99).day;
      }
      const viste = tutte(usual);
      for (const id of ['cards_20', 'xp_150', 'boss_damage', 'first_wins_10']) {
        const m = MISSION_POOL.find((p) => p.id === id)!;
        assert.ok(m.progress(day) >= viste.get(id)!, `${id} fuori portata a ${usual} card`);
      }
    }
  });

  await t.test('lo stesso giorno non chiede due volte la stessa cosa', () => {
    // Arrotondando, "facile" e "media" potrebbero finire sullo stesso numero.
    for (let usual = 1; usual <= 300; usual++) {
      for (const day of giorni('2027-01', 31)) {
        const frasi = missionsForDay(day, usual).map((m) => `${m.key}:${m.target}`);
        assert.equal(new Set(frasi).size, frasi.length, `${day} a ${usual} card: ${frasi.join(', ')}`);
      }
    }
  });
});

test('missionReward', async (t) => {
  await t.test('nessuna missione completata non paga niente', () => {
    assert.equal(missionReward(0, 0), 0);
    assert.equal(missionReward(-1, 0), 0);
  });

  await t.test('ogni missione vale il suo premio', () => {
    assert.equal(missionReward(1, 1), MISSION_REWARD);
    assert.equal(missionReward(2, 2), MISSION_REWARD * 2);
  });

  await t.test('il tris aggiunge il suo extra', () => {
    // La terza cade da sola: base piu' bonus
    assert.equal(missionReward(1, 3), MISSION_REWARD + ALL_MISSIONS_BONUS);
    // Tutte e tre insieme: tre premi piu' un solo bonus
    assert.equal(missionReward(3, 3), MISSION_REWARD * 3 + ALL_MISSIONS_BONUS);
  });

  await t.test('il tris non si paga due volte', () => {
    // Le tre erano gia' completate prima: qui non ne cade nessuna nuova
    assert.equal(missionReward(0, 3), 0);
  });
});
