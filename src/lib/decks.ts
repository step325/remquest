/**
 * Come si arriva ai deck.
 *
 * Verificato su una knowledge base vera: `card.getAll` e `rem.getAll` sono
 * deprecati e non piu' disponibili, `taggedRem()` sui powerup restituisce
 * sempre 0 e i loro figli sono gli slot, non i rem che li usano. L'unica via
 * rimasta e' `plugin.search.search()`, che risponde in decine di millisecondi:
 * si cercano parole molto comuni, si tiene chi ha il powerup Deck e da li' si
 * guardano anche i fratelli, cosi' i deck archiviati insieme vengono presi
 * tutti.
 */

import { BuiltInPowerupCodes, type RNPlugin } from '@remnote/plugin-sdk';
import type { RemObject } from '@remnote/plugin-sdk/dist/name_spaces/rem';
import { mapLimit } from './async';
import { withSiblings } from './deck_siblings';

/** Parole cosi' frequenti da comparire in quasi ogni titolo */
const SEED_TERMS = ['a', 'e', 'i', 'o', 'di', 'la', 'il', 'the', 'of', 'esame', 'exam'];

const RESULTS_PER_TERM = 50;

/** Chiamate a RemNote in corso nello stesso momento */
const PARALLEL_CALLS = 8;

async function collectBySearch(plugin: RNPlugin): Promise<Map<string, RemObject>> {
  const found = new Map<string, RemObject>();

  await mapLimit(SEED_TERMS, PARALLEL_CALLS, async (term) => {
    try {
      const results = await plugin.search.search([term], undefined, {
        numResults: RESULTS_PER_TERM,
      });
      for (const rem of results) found.set(rem._id, rem);
    } catch {
      // Un termine che non da' risultati non deve fermare gli altri
    }
  });

  return found;
}

/** Un rem che non risponde vale come «non e' un deck»: gli altri proseguono */
const isDeck = (rem: RemObject): Promise<boolean> =>
  rem.hasPowerup(BuiltInPowerupCodes.Deck).catch(() => false);

export interface DeckSearch {
  decks: RemObject[];
  /** Quanti rem sono stati esaminati, per distinguere "non trovati" da "non cercati" */
  remsSearched: number;
}

export async function findDecks(plugin: RNPlugin): Promise<DeckSearch> {
  const candidates = await collectBySearch(plugin);
  const rems = [...candidates.values()];
  const esiti = await mapLimit(rems, PARALLEL_CALLS, isDeck);
  const decks = rems.filter((_, i) => esiti[i]);

  return {
    decks: await withSiblings(decks, new Set(candidates.keys()), isDeck, PARALLEL_CALLS),
    remsSearched: candidates.size,
  };
}
