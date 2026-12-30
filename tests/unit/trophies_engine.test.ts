/*
 * I trofei col motore acceso. Fratello di engine.test.ts: stesso RemNote finto,
 * diviso solo per non farlo crescere oltre misura.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { COINS_PER_GOLDEN } from '../../src/lib/wallet';
import { clock, createWorld, playSession } from '../../scripts/balance/world';

const { startEngine } = await import('../../src/lib/engine');
const { normalizeTotals } = await import('../../src/lib/feats');
const S = await import('../../src/lib/storage');
const { encounterForDay } = await import('../../src/lib/encounters');
const { isGolden, isSeasonal } = await import('../../src/lib/bestiary');
const { monsterId } = await import('../../src/lib/collection');
const { normalizeFxState } = await import('../../src/lib/fx');
const { dayKeyOf } = await import('../../src/lib/dates');

const SERA = new Date(2027, 2, 1, 20).getTime();
const GIORNO = 86_400_000;

/** La sera del primo giorno in cui capita un incontro cosi' */
function seraCon(cerca: (foe: ReturnType<typeof encounterForDay>) => boolean): number {
  let sera = SERA;
  while (!cerca(encounterForDay(dayKeyOf(new Date(sera)), 30, 30))) sera += GIORNO;
  return sera;
}

test('un dorato battuto lascia il segno, paga e lo dice', async () => {
  const world = createWorld();
  // L'anello degli effetti tiene gli ultimi otto: la caduta si coglie al volo
  let annuncio = '';
  const scrivi = world.plugin.storage.setLocal;
  world.plugin.storage.setLocal = async (key: string, value: unknown) => {
    const ultimo = key === S.KEY_FX ? normalizeFxState(value).events.at(-1) : undefined;
    if (ultimo?.kind === 'bossdown') annuncio = ultimo.label ?? '';
    return scrivi(key, value);
  };
  const engine = startEngine(world.plugin);
  clock.now = seraCon(isGolden);
  await playSession(world, 30, 'oro');
  engine.stop();
  const { monster } = await S.readBoss(world.plugin, dayKeyOf(new Date(clock.now)));
  const id = monsterId(monster);
  const trofei = await S.readTrophies(world.plugin);
  assert.ok(id in trofei.golden, 'segno permanente');
  assert.equal(trofei.defeats[id], 1);
  assert.deepEqual((await S.readCollection(world.plugin)).defeated, [id], 'nel bestiario vale come gli altri');
  assert.match(annuncio, new RegExp(String(COINS_PER_GOLDEN)));
});

test('un boss di stagione va fra i trofei e non tocca i 46', async () => {
  const world = createWorld();
  const engine = startEngine(world.plugin);
  clock.now = seraCon(isSeasonal);
  await playSession(world, 30, 'stagione');
  engine.stop();
  const { monster } = await S.readBoss(world.plugin, dayKeyOf(new Date(clock.now)));
  const trofei = await S.readTrophies(world.plugin);
  assert.ok(isSeasonal(monster));
  assert.deepEqual([trofei.defeats, trofei.met], [{ [monsterId(monster)]: 1 }, [monsterId(monster)]]);
  assert.deepEqual(await S.readCollection(world.plugin), { seen: [], defeated: [] });
  const totali = normalizeTotals(world.get(S.KEY_TOTALS));
  assert.deepEqual([totali.bosses, totali.monstersDefeated], [1, 0]);
});

test('chi aggiorna dalla 0.3.1 in una giornata speciale finisce col mostro che aveva', async () => {
  for (const cerca of [isGolden, isSeasonal]) {
    const world = createWorld();
    clock.now = seraCon(cerca);
    const today = dayKeyOf(new Date(clock.now));
    const mostro = { tier: 'common', index: 3 };
    // Com'era scritto dalla 0.3.1: niente rq_trophies, niente `golden`
    world.set(S.KEY_BOSS, { format: 7, dayKey: today, remaining: 50, maxHp: 50, cardsPlanned: 10, queueRead: 10, monster: mostro });
    world.set(S.KEY_COLLECTION, { seen: ['common:3', 'boss:1'], defeated: ['common:3'] });
    world.set(S.KEY_TOTALS, { cards: 100, bosses: 1, bestCombo: 1, bestStreak: 1, monstersDefeated: 1 });
    const engine = startEngine(world.plugin);
    await playSession(world, 10, 'agg');
    engine.stop();
    assert.deepEqual((await S.readBoss(world.plugin, today)).monster, mostro);
    const trofei = await S.readTrophies(world.plugin);
    assert.deepEqual(trofei, { defeats: { 'common:3': 2 }, days: {}, golden: {}, met: [] });
    assert.deepEqual(await S.readCollection(world.plugin), { seen: ['common:3', 'boss:1'], defeated: ['common:3'] });
    assert.equal(normalizeTotals(world.get(S.KEY_TOTALS)).monstersDefeated, 1);
  }
});

test('un dispositivo fermo alla 0.3.1 non cancella i trofei', async () => {
  const world = createWorld();
  const engine = startEngine(world.plugin);
  clock.now = seraCon(isGolden);
  await playSession(world, 30, 'x');
  const prima = await S.readTrophies(world.plugin);
  // Riscrive la raccolta coi soli campi che conosce, e ci aggiunge una vittoria sua
  const { seen, defeated } = await S.readCollection(world.plugin);
  world.set(S.KEY_COLLECTION, { seen: [...seen, 'boss:9'], defeated: [...defeated, 'boss:9'] });
  clock.now += GIORNO;
  await playSession(world, 30, 'y');
  engine.stop();
  assert.deepEqual((await S.readTrophies(world.plugin)).golden, prima.golden);
});
