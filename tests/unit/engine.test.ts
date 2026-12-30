import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import type { DayState } from '../../src/lib/gamification';
import { COINS_PER_FEAT, type Wallet } from '../../src/lib/wallet';
import { clock, createWorld } from '../../scripts/balance/world';

/*
 * Il motore intero su un RemNote finto. Il test piu' vicino e' boss_reward, che
 * prova solo il boss: qui interessa che ogni strada che cambia la giornata passi
 * dalla cassa, e non si puo' vedere senza accendere tutto.
 */
const { startEngine } = await import('../../src/lib/engine');
const { completedMissions } = await import('../../src/lib/mission_payout');
const { normalizeTotals } = await import('../../src/lib/feats');
const S = await import('../../src/lib/storage');

const SERA = new Date(2027, 2, 1, 20).getTime();
const GIORNO = 86_400_000;

/** Ripassa `cards` card di fila, tutte sapute, a cinque secondi l'una */
async function sessione(world: ReturnType<typeof createWorld>, cards: number, prefisso: string) {
  for (let i = 0; i < cards; i++) {
    world.remaining = cards - i;
    await world.fire('QueueLoadCard', {});
    clock.now += 5_000;
    await world.fire('QueueCompleteCard', { cardId: `${prefisso}-${i}`, score: 1 });
  }
  await world.fire('QueueExit');
}

test('ogni missione completa a fine giornata e\' stata pagata', async () => {
  // Serie di colpi e coda svuotata non pagavano mai: si scrivevano fuori dal
  // giro degli XP, e nessuno le guardava.
  const world = createWorld();
  const engine = startEngine(world.plugin);
  const pagate = new Set<string>();
  for (let d = 0; d < 40; d++) {
    clock.now = SERA + d * GIORNO;
    await sessione(world, 30, String(d));
    const day = world.get<DayState>(S.KEY_DAY);
    assert.deepEqual([...day.missionsPaid].sort(), completedMissions(day).map((m) => m.id).sort(), day.dayKey);
    for (const id of day.missionsPaid) pagate.add(id);
  }
  for (const id of ['queue_clear', 'combo_10', 'combo_25', 'combo_50']) assert.ok(pagate.has(id), id);
  assert.equal(normalizeTotals(world.get(S.KEY_TOTALS)).days, 40);
  engine.stop();
});

test('chi aggiorna a meta\' giornata non perde niente', async () => {
  const world = createWorld();
  clock.now = SERA;
  // Lo stato com'era scritto dalla 0.3.1: niente usualCards, missionsPaid, days
  const vecchioGiorno = {
    dayKey: '2027-03-01', totalXp: 700, cardsDone: 20, queueCleared: 0,
    firstWinIds: Array.from({ length: 20 }, (_, i) => `v-${i}`), editingXpToday: 0,
    bestCombo: 12, crits: 4, easyCards: 5, halfwayDone: 1, bossDamage: 110,
  };
  const mostro = { tier: 'common', index: 3 };
  world.set(S.KEY_DAY, vecchioGiorno);
  world.set(S.KEY_BOSS, {
    format: 7, dayKey: '2027-03-01', remaining: 90, maxHp: 200, cardsPlanned: 40, queueRead: 20, monster: mostro,
  });
  world.set(S.KEY_STREAK, { lastActiveDay: '2027-03-01', currentStreak: 60, bestStreak: 60, lifetimeXp: 45_000, tokens: 2 });
  world.set(S.KEY_WALLET, { coins: 120, earned: 1700, owned: ['theme:gameboy', 'pet:cat'], theme: 'theme:gameboy', companion: 'pet:cat' });
  world.set(S.KEY_TOTALS, { cards: 2600, bosses: 58, bestCombo: 30, bestStreak: 60, monstersDefeated: 26 });

  const engine = startEngine(world.plugin);
  world.remaining = 20;
  await world.fire('QueueLoadCard', {});
  let boss = S.normalizeBossState(world.get(S.KEY_BOSS), '2027-03-01');
  assert.deepEqual([boss.maxHp, boss.remaining, boss.monster], [200, 90, mostro], 'stesso boss, stessi punti vita');

  await world.fire('QueueCompleteCard', { cardId: 'nuova', score: 1 });
  boss = S.normalizeBossState(world.get(S.KEY_BOSS), '2027-03-01');
  assert.equal(boss.maxHp, 200);
  assert.ok(boss.remaining! < 90 && boss.remaining! > 0);

  const wallet = world.get<Wallet>(S.KEY_WALLET);
  assert.ok(wallet.coins >= 120);
  assert.deepEqual(wallet.owned, ['theme:gameboy', 'pet:cat']);
  assert.equal(wallet.theme, 'theme:gameboy');
  assert.ok(world.get<{ lifetimeXp: number }>(S.KEY_STREAK).lifetimeXp > 45_000);
  assert.equal(world.get<DayState>(S.KEY_DAY).usualCards, 0, 'missioni fisse fino a domani');
  assert.ok(normalizeTotals(world.get(S.KEY_TOTALS)).days >= 60);
  engine.stop();
});

test('le imprese nuove gia\' superate si pagano una volta sola', async () => {
  const nuove = ['cards_500', 'cards_2500', 'days_10', 'days_50', 'streak_14', 'streak_60', 'combo_25'];
  /** Le monete di chi aggiorna dopo due card, con o senza arretrati gia' saldati */
  const monete = async (saldate?: string[]) => {
    const world = createWorld();
    clock.now = SERA;
    world.set(S.KEY_TOTALS, { cards: 2600, bosses: 58, bestCombo: 30, bestStreak: 60, monstersDefeated: 26 });
    if (saldate) world.set(S.KEY_FEATS_PAID, saldate);
    const engine = startEngine(world.plugin);
    await world.fire('QueueCompleteCard', { cardId: 'a', score: 1 });
    const annunci = (await S.readFx(world.plugin)).events.filter((e) => e.kind === 'feat').length;
    await world.fire('QueueCompleteCard', { cardId: 'b', score: 1 });
    engine.stop();
    assert.deepEqual([...world.get<string[]>(S.KEY_FEATS_PAID)].sort(), [...nuove].sort());
    return { coins: (await S.readWallet(world.plugin)).coins, annunci };
  };
  const primo = await monete();
  const dopo = await monete(nuove);
  assert.equal(primo.coins - dopo.coins, nuove.length * COINS_PER_FEAT);
  assert.deepEqual([primo.annunci, dopo.annunci], [1, 0], 'un annuncio solo per tutte');
});

test('il pannello mostra gli stessi obiettivi che il motore paga', () => {
  // Senza il carico abituale il pannello chiede 100 card a chi, per il motore,
  // ne deve fare 11.
  for (const file of readdirSync('src/ui').filter((f) => f.endsWith('.tsx'))) {
    const code = readFileSync(`src/ui/${file}`, 'utf8');
    if (code.includes('missionsForDay(')) assert.ok(code.includes('usualCardsFor('), `${file}: missioni senza il carico abituale`);
  }
});
