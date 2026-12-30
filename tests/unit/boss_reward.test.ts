import test from 'node:test';
import assert from 'node:assert/strict';
import type { RNPlugin } from '@remnote/plugin-sdk';
import { type BossDeps, applyBossDamage, measureBoss } from '../../src/lib/boss';
import { type DayState, freshDayState } from '../../src/lib/gamification';
import { KEY_DAY, normalizeBossState, KEY_BOSS } from '../../src/lib/storage';
import { todayKey } from '../../src/lib/dates';
import { isGoldenDay } from '../../src/lib/encounters';
import { COINS_PER_BOSS, COINS_PER_GOLDEN } from '../../src/lib/wallet';

/** Il test gira col giorno vero: se oggi e' una giornata d'oro il premio e' piu' alto */
const PREMIO = COINS_PER_BOSS + (isGoldenDay(todayKey()) ? COINS_PER_GOLDEN : 0);

function scena(day: Partial<DayState>, rimaste: number) {
  const store = new Map<string, unknown>([[KEY_DAY, { ...freshDayState(todayKey()), ...day }]]);
  const get = async (k: string) => store.get(k);
  const set = async (k: string, v: unknown) => void store.set(k, v);
  const eventi: string[] = [];
  let monete = 0;
  const deps = {
    plugin: {
      queue: { getNumRemainingCards: async () => rimaste },
      storage: { getSynced: get, setSynced: set, getLocal: get, setLocal: set },
    } as unknown as RNPlugin,
    currentDay: async () => store.get(KEY_DAY) as DayState,
    notifier: { now: () => undefined },
    emit: async (e: { kind: string }) => void eventi.push(e.kind),
    bumpTotals: async () => undefined,
    payCoins: async (n: number) => void (monete += n),
  } as unknown as BossDeps;
  return { deps, eventi, monete: () => monete, boss: () => normalizeBossState(store.get(KEY_BOSS)) };
}

test('il premio del boss', async (t) => {
  await t.test('arriva anche se la misura lo trova gia\' a terra', async () => {
    // Boss misurato tardi (coda muta alla prima card, azzeramento a mano,
    // danno arrivato da un altro dispositivo): zero punti vita al primo colpo.
    const s = scena({ cardsDone: 4, bossDamage: 40 }, 1);
    await measureBoss(s.deps);
    assert.equal(s.boss().remaining, 0);
    await applyBossDamage(s.deps);
    assert.ok(s.eventi.includes('bossdown'));
    assert.equal(s.monete(), PREMIO);
  });

  await t.test('arriva una volta sola', async () => {
    const s = scena({ cardsDone: 4, bossDamage: 40 }, 1);
    await measureBoss(s.deps);
    await applyBossDamage(s.deps);
    await applyBossDamage(s.deps);
    await measureBoss(s.deps);
    await applyBossDamage(s.deps);
    assert.equal(s.eventi.filter((k) => k === 'bossdown').length, 1);
    assert.equal(s.monete(), PREMIO);
  });

  await t.test('non arriva finche\' il boss e\' in piedi', async () => {
    const s = scena({ cardsDone: 1, bossDamage: 5 }, 9);
    await measureBoss(s.deps);
    await applyBossDamage(s.deps);
    assert.deepEqual(s.eventi, []);
  });
});
