/**
 * I deck vicini a quelli trovati: gli esami stanno spesso nella stessa cartella.
 *
 * Ogni cartella si apre una volta sola e ogni rem si controlla una volta sola:
 * con venti deck nella stessa cartella, prima se ne rileggeva il contenuto
 * venti volte. Il controllo arriva da fuori, cosi' si puo' provare senza SDK.
 */

import type { RemObject } from '@remnote/plugin-sdk/dist/name_spaces/rem';
import { mapLimit } from './async';

export async function withSiblings(
  decks: readonly RemObject[],
  /** Rem gia' controllati: non vanno chiesti di nuovo */
  known: ReadonlySet<string>,
  isDeck: (rem: RemObject) => Promise<boolean>,
  limit: number
): Promise<RemObject[]> {
  const parents = new Map<string, RemObject>();
  await mapLimit(decks, limit, async (deck) => {
    // Deck senza genitore accessibile: si tiene solo lui
    const parent = await deck.getParentRem().catch(() => undefined);
    if (parent) parents.set(parent._id, parent);
  });

  const nuovi = new Map<string, RemObject>();
  await mapLimit([...parents.values()], limit, async (parent) => {
    const children = await parent.getChildrenRem().catch(() => []);
    for (const child of children) if (!known.has(child._id)) nuovi.set(child._id, child);
  });

  const candidati = [...nuovi.values()];
  const esiti = await mapLimit(candidati, limit, isDeck);
  return [...decks, ...candidati.filter((_, i) => esiti[i])];
}
