import type { StreakState } from '../../src/lib/gamification';
import type { Wallet } from '../../src/lib/wallet';
import type { Lib, Source } from './life';
import type { World } from './world';

/** Chi tiene i conti: attribuisce XP e monete a quello che li ha fruttati */
export class Ledger {
  readonly xpBy: Partial<Record<Source, number>> = {};
  readonly coinsBy: Partial<Record<Source, number>> = {};
  missions = 0;
  goldenDown = 0;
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

  private facingGolden(): boolean {
    const boss = this.world.get<{ monster?: { golden?: boolean } } | undefined>(this.lib.KEY_BOSS);
    return boss?.monster?.golden === true;
  }

  private countCoins(gained: number): void {
    const { lib, coinsBy } = this;
    let rest = gained;
    for (const e of lib.unseenFx(lib.normalizeFxState(this.world.get(lib.KEY_FX)), this.lastSeq)) {
      this.lastSeq = e.seq;
      if (e.kind === 'mission') this.missions++;
      const feat = e.kind === 'feat' ? lib.COINS_PER_FEAT : 0;
      const golden = e.kind === 'bossdown' && this.facingGolden() ? (lib.COINS_PER_GOLDEN ?? 0) : 0;
      if (golden > 0) this.goldenDown++;
      const boss = e.kind === 'halfway' ? lib.COINS_HALFWAY : e.kind === 'bossdown' ? lib.COINS_PER_BOSS : 0;
      coinsBy.imprese = (coinsBy.imprese ?? 0) + feat;
      coinsBy.boss = (coinsBy.boss ?? 0) + boss;
      coinsBy.dorati = (coinsBy.dorati ?? 0) + golden;
      rest -= feat + boss + golden;
    }
    coinsBy.missioni = (coinsBy.missioni ?? 0) + rest;
  }
}
