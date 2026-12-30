/**
 * Un RemNote finto attorno al motore vero.
 *
 * La simulazione non riscrive nessuna regola: accende `startEngine` con uno
 * storage in memoria, un orologio finto e gli stessi eventi che manda la coda.
 * Cosi' misura anche i difetti del motore, non solo le intenzioni.
 */

import { register } from 'node:module';
import type { RNPlugin } from '@remnote/plugin-sdk';

// L'SDK e' un pacchetto CommonJS che Node non sa importare per nome. Al motore
// servono solo i nomi degli eventi: qui ogni nome vale se' stesso.
const FINTO_SDK = `data:text/javascript,${encodeURIComponent(
  'const nomi = new Proxy({}, { get: (_, k) => String(k) });' +
    'export { nomi as AppEvents, nomi as BuiltInPowerupCodes };'
)}`;
register(
  `data:text/javascript,${encodeURIComponent(
    `export const resolve = (s, c, next) => s === '@remnote/plugin-sdk'
      ? { url: ${JSON.stringify(FINTO_SDK)}, shortCircuit: true } : next(s, c);`
  )}`
);

/** L'orologio che il motore crede vero */
export const clock = { now: 0 };
const RealDate = Date;
globalThis.Date = class extends RealDate {
  constructor(...args: unknown[]) {
    if (args.length === 0) super(clock.now);
    else super(...(args as [number]));
  }
  static override now(): number {
    return clock.now;
  }
} as DateConstructor;

export interface World {
  plugin: RNPlugin;
  get: <T>(key: string) => T;
  set: (key: string, value: unknown) => void;
  /** Manda un evento e aspetta che il motore abbia finito di digerirlo */
  fire: (event: string, payload?: unknown) => Promise<void>;
  /** Card ancora in coda, come le direbbe RemNote */
  remaining: number;
}

export function createWorld(): World {
  const store = new Map<string, unknown>();
  const listeners = new Map<string, (payload: unknown) => void>();
  const get = async (key: string) => store.get(key);
  const set = async (key: string, value: unknown) => void store.set(key, value);
  const world: World = {
    remaining: 0,
    get: <T>(key: string) => store.get(key) as T,
    set: (key, value) => void store.set(key, value),
    fire: (event, payload) => {
      listeners.get(event)?.(payload);
      // Lo storage finto risponde subito: a fine giro la coda del motore e' vuota
      return new Promise((done) => setImmediate(done));
    },
    plugin: {
      queue: { getNumRemainingCards: async () => world.remaining },
      storage: { getSynced: get, setSynced: set, getLocal: get, setLocal: set },
      search: { search: async () => [] },
      window: { openFloatingWidget: async () => 'toast', closeFloatingWidget: async () => undefined },
      event: {
        addListener: (event: string, _key: unknown, fn: (p: unknown) => void) => listeners.set(event, fn),
        removeListener: () => undefined,
      },
    } as unknown as RNPlugin,
  };
  return world;
}

/** Ripassa `cards` card di fila, tutte sapute, a cinque secondi l'una */
export async function playSession(world: World, cards: number, prefix: string): Promise<void> {
  for (let i = 0; i < cards; i++) {
    world.remaining = cards - i;
    await world.fire('QueueLoadCard', {});
    clock.now += 5_000;
    await world.fire('QueueCompleteCard', { cardId: `${prefix}-${i}`, score: 1 });
  }
  await world.fire('QueueExit');
}
