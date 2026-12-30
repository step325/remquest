/** Attrezzi per le chiamate lente verso RemNote — logica pura. */

/**
 * Come `Promise.all(items.map(fn))`, ma con al massimo `limit` giri insieme.
 *
 * Una per volta centinaia di chiamate si sommano; tutte insieme intaserebbero
 * il canale con l'applicazione proprio mentre si sta scrivendo o ripassando.
 */
export async function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

/** Chi chiama mentre un giro e' in corso riceve l'esito di quello */
export function singleFlight<A extends unknown[], R>(
  fn: (...args: A) => Promise<R>
): (...args: A) => Promise<R> {
  let running: Promise<R> | null = null;
  return (...args) => {
    running ??= fn(...args).finally(() => {
      running = null;
    });
    return running;
  };
}
