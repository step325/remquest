/** Un anno di vita di un profilo, giocato sul motore vero. */

import { type Profile, dueToday, leftBehind, pressButton, seeded } from './profiles';
import type { StreakState } from '../../src/lib/gamification';
import type { Wallet } from '../../src/lib/wallet';
import { type World, clock, createWorld } from './world';

const DAY_MS = 86_400_000;
const START = new Date(2027, 0, 4, 20).getTime();

/** Le regole vere, caricate dalla cartella scelta: vedi balance_sim.ts */
export type Lib = typeof import('../../src/lib/gamification') &
  typeof import('../../src/lib/levels') &
  typeof import('../../src/lib/wallet') &
  typeof import('../../src/lib/shop') &
  typeof import('../../src/lib/collection') &
  typeof import('../../src/lib/feats') &
  typeof import('../../src/lib/prestige') &
  typeof import('../../src/lib/state') &
  typeof import('../../src/lib/storage') &
  typeof import('../../src/lib/fx') &
  typeof import('../../src/lib/engine') & {
    /** Esisteva prima dei premi a scaglioni; serve a misurare le versioni vecchie */
    XP_FIRST_WIN_BONUS?: number;
  };
export type Source = 'risposte' | 'bonus' | 'missioni' | 'appunti' | 'boss' | 'imprese';

export interface Snapshot {
  day: number;
  level: number;
  xp: number;
  coins: number;
  owned: number;
  catalog: number;
  bosses: number;
  active: number;
  seen: number;
  defeated: number;
  feats: number;
  prestige: number;
  /** Missioni completate, su tre per giorno di studio */
  missions: number;
  xpBy: Partial<Record<Source, number>>;
  coinsBy: Partial<Record<Source, number>>;
}

export interface Life {
  snapshots: Snapshot[];
  /** Giorno di ogni acquisto, in ordine */
  purchases: { day: number; id: string; price: number }[];
}

/** Compra il pezzo piu' economico che manca, finche' ci sono monete */
function goShopping(lib: Lib, world: World, day: number, life: Life): void {
  for (;;) {
    const wallet = lib.normalizeWallet(world.get(lib.KEY_WALLET));
    const next = lib.CATALOG.filter((i) => i.kind !== 'token' && !wallet.owned.includes(i.id))
      .sort((a, b) => a.price - b.price)[0];
    if (!next) return;
    const outcome = lib.buy(wallet, next.id, 0);
    if (!('wallet' in outcome)) return;
    world.set(lib.KEY_WALLET, outcome.wallet);
    life.purchases.push({ day, id: next.id, price: next.price });
  }
}

/** Chi tiene i conti: attribuisce XP e monete a quello che li ha fruttati */
class Ledger {
  readonly xpBy: Partial<Record<Source, number>> = {};
  readonly coinsBy: Partial<Record<Source, number>> = {};
  missions = 0;
  private lastSeq = 0;
  private readonly lib: Lib;
  private readonly world: World;

  constructor(lib: Lib, world: World) {
    this.lib = lib;
    this.world = world;
  }

  get xp(): number {
    return this.world.get<StreakState | undefined>(this.lib.KEY_STREAK)?.lifetimeXp ?? 0;
  }

  get coins(): number {
    return this.world.get<Wallet | undefined>(this.lib.KEY_WALLET)?.earned ?? 0;
  }

  /** Manda un evento; `own` sono gli XP di cui si sa gia' la fonte, il resto e' missioni */
  async step(event: string, payload: unknown, own: Partial<Record<Source, number>> = {}): Promise<void> {
    const { xp, coins } = this;
    await this.world.fire(event, payload);
    let known = 0;
    for (const [source, n] of Object.entries(own) as [Source, number][]) {
      this.xpBy[source] = (this.xpBy[source] ?? 0) + n;
      known += n;
    }
    this.xpBy.missioni = (this.xpBy.missioni ?? 0) + this.xp - xp - known;
    this.countCoins(this.coins - coins);
  }

  private countCoins(gained: number): void {
    const { lib, coinsBy } = this;
    let rest = gained;
    for (const e of lib.unseenFx(lib.normalizeFxState(this.world.get(lib.KEY_FX)), this.lastSeq)) {
      this.lastSeq = e.seq;
      if (e.kind === 'mission') this.missions++;
      const feat = e.kind === 'feat' ? lib.COINS_PER_FEAT : 0;
      const boss = e.kind === 'halfway' ? lib.COINS_HALFWAY : e.kind === 'bossdown' ? lib.COINS_PER_BOSS : 0;
      coinsBy.imprese = (coinsBy.imprese ?? 0) + feat;
      coinsBy.boss = (coinsBy.boss ?? 0) + boss;
      rest -= feat + boss;
    }
    coinsBy.missioni = (coinsBy.missioni ?? 0) + rest;
  }
}

/** Una serata: prima gli appunti, poi la coda */
async function studyDay(lib: Lib, world: World, ledger: Ledger, profile: Profile, d: number, random: () => number) {
  const today = () => lib.liveDay(world.get(lib.KEY_DAY), 0);
  for (let b = 0; b < profile.noteBlocks; b++) {
    clock.now += lib.EDITING_BLOCK_MS;
    const appunti = lib.clampXp(lib.XP_EDITING_BLOCK, today().editingXpToday, lib.EDITING_XP_DAILY_CAP);
    await ledger.step('EditorTextEdited', {}, { appunti });
  }

  const deck = Array.from({ length: dueToday(profile, random) }, (_, i) => `${d}-${i}`);
  const left = leftBehind(profile, deck.length, random);
  while (deck.length > left) {
    world.remaining = deck.length;
    await ledger.step('QueueLoadCard', {});
    // Un minuto di distrazione ogni tanto: spezza la serie di colpi
    clock.now += random() < 0.03 ? 60_000 : 4_000 + random() * 10_000;
    const cardId = deck.shift() as string;
    const payload = { cardId, score: pressButton(profile, random) };
    const day = today();
    let bonus = 0;
    if (lib.countsAsDone(lib.reviewOutcome(payload))) {
      // Prima della riforma il premio era fisso: la funzione non c'era ancora
      bonus = lib.firstWinBonus?.(day.firstWinIds.length) ?? lib.XP_FIRST_WIN_BONUS ?? 0;
      if (day.cardsDone === 0) bonus += lib.XP_DAY_BONUS ?? 0;
    } else deck.push(cardId);
    await ledger.step('QueueCompleteCard', payload, { risposte: lib.xpFromCardReview(payload), bonus });
  }
  await world.fire('QueueExit');
}

function snapshot(lib: Lib, world: World, ledger: Ledger, life: Life, day: number, active: number): Snapshot {
  const totals = lib.normalizeTotals(world.get(lib.KEY_TOTALS));
  const collection = lib.normalizeCollection(world.get(lib.KEY_COLLECTION));
  const level = lib.levelFromXp(ledger.xp);
  return {
    day, level, active, xp: ledger.xp, coins: ledger.coins, bosses: totals.bosses,
    owned: life.purchases.length, catalog: lib.CATALOG.filter((i) => i.kind !== 'token').length,
    missions: ledger.missions / Math.max(1, active * 3),
    seen: collection.seen.length, defeated: collection.defeated.length,
    feats: lib.earnedFeats(totals).length, prestige: lib.prestigeFor(level).rank,
    xpBy: { ...ledger.xpBy }, coinsBy: { ...ledger.coinsBy },
  };
}

export async function live(lib: Lib, profile: Profile, days: number, horizons: readonly number[]): Promise<Life> {
  const random = seeded(profile.cards * 1000 + Math.round(profile.presence * 100));
  Math.random = random;
  clock.now = START;
  const world = createWorld();
  const engine = lib.startEngine(world.plugin);
  const ledger = new Ledger(lib, world);
  const life: Life = { snapshots: [], purchases: [] };
  let active = 0;

  for (let d = 1; d <= days; d++) {
    clock.now = START + (d - 1) * DAY_MS;
    if (random() < profile.presence) {
      active++;
      await studyDay(lib, world, ledger, profile, d, random);
      goShopping(lib, world, d, life);
    }
    if (horizons.includes(d)) life.snapshots.push(snapshot(lib, world, ledger, life, d, active));
  }
  engine.stop();
  return life;
}
