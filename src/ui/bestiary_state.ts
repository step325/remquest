/** A che punto si e' con una creatura — logica pura. */

import { type Foe, TIERS, isSeasonal, monstersOf } from '../lib/bestiary';
import { type Collection, monsterId } from '../lib/collection';
import type { Lang, StringKey, Translate } from '../lib/i18n/index';
import { SEASONS } from '../lib/seasons';
import { type Trophies, defeatsOf, hasGolden } from '../lib/trophies';
import { maybeText } from './monster_name';

export { monstersOf };

export type MonsterState = 'unknown' | 'seen' | 'defeated';

export function stateOf(monster: Foe, collection: Collection): MonsterState {
  const id = monsterId(monster);
  if (collection.defeated.includes(id)) return 'defeated';
  return collection.seen.includes(id) ? 'seen' : 'unknown';
}

/** Tutti i mostri, scaglione per scaglione; i boss di stagione stanno a parte */
export const allMonsters = () => TIERS.flatMap(monstersOf);

/** Quello che la vetrina e la griglia devono sapere di una creatura */
export interface Card {
  foe: Foe;
  state: MonsterState;
  defeats: number;
  /** Abbattuta almeno una volta d'oro */
  golden: boolean;
}

export function cardOf(foe: Foe, collection: Collection, trophies: Trophies): Card {
  const defeats = defeatsOf(trophies, collection, foe);
  const met = isSeasonal(foe) && trophies.met.includes(monsterId(foe));
  const state = defeats > 0 ? 'defeated' : met ? 'seen' : stateOf(foe, collection);
  return { foe, state, defeats, golden: hasGolden(trophies, foe) };
}

export const STATE_KEY: Record<MonsterState, StringKey> = {
  unknown: 'bestiary.unseen',
  seen: 'bestiary.seen',
  defeated: 'bestiary.defeated',
};

/** Quante pagine ha la storia di ogni creatura: una per sconfitta */
const LORE_PAGES = 3;

export interface LorePage {
  /** Numero della pagina, e delle sconfitte che servono ad aprirla */
  n: number;
  text: string;
  open: boolean;
}

/** Le pagine scritte per questa creatura; vuoto se nessuno l'ha ancora raccontata */
export function lorePages(t: Translate, { foe, defeats }: Card): LorePage[] {
  return Array.from({ length: LORE_PAGES }, (_, i) => i + 1).flatMap((n) => {
    const text = maybeText(t, `lore.${monsterId(foe)}.${n}`);
    return text === null ? [] : [{ n, text, open: defeats >= n }];
  });
}

/**
 * Le due date di una stagione, scritte come si leggono.
 *
 * Si ricavano dalle regole invece di stare nel dizionario: spostando una
 * finestra il testo non puo' restare indietro. L'anno e' uno qualunque.
 */
export function seasonDates(index: number, lang: Lang): { a: string; b: string } {
  const read = (date: string) => {
    const [month, day] = date.split('-').map(Number);
    return new Date(2027, month - 1, day).toLocaleDateString(lang, { day: 'numeric', month: 'long' });
  };
  return { a: read(SEASONS[index].from), b: read(SEASONS[index].to) };
}
