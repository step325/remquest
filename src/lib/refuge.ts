/**
 * Le regole del Rifugio — logica pura.
 *
 * La stanza non chiede niente e non si rovina: mostra quello che c'e' gia'
 * (cose comprate, boss battuti, com'e' andata oggi) e basta.
 */

import type { Collection } from './collection';
import type { DayState } from './day_state';
import type { Spot } from './goods/index';
import { CATALOG, type Item } from './shop';
import { type Trophies, type Trophy, trophiesWon } from './trophies';
import type { Wallet } from './wallet';

export type Phase = 'morning' | 'day' | 'evening' | 'night';

/** Che luce c'e' a quell'ora, sull'orologio di chi guarda */
export function phaseAt(hour: number): Phase {
  if (hour < 6 || hour >= 22) return 'night';
  if (hour < 11) return 'morning';
  return hour < 18 ? 'day' : 'evening';
}

/** `bed` dorme, `roam` gira per la stanza, `party` festeggia sul tappeto */
export type Stay = 'bed' | 'roam' | 'party';

export function petStay(day: DayState): Stay {
  if (day.queueCleared > 0) return 'party';
  return day.cardsDone > 0 ? 'roam' : 'bed';
}

/** Di che cosa e' fatta la targa */
export type Metal = 'plain' | 'gold' | 'season';

export interface Hung extends Trophy {
  metal: Metal;
}

/**
 * Tutte le targhe da appendere, la piu' recente per prima.
 *
 * Le vittorie di prima che si segnasse il giorno stanno in fondo, nell'ordine
 * in cui erano. Lo stesso boss puo' averne due, una di legno e una d'oro: per
 * questo il materiale entra nell'identificativo.
 */
export function trophiesOf(trophies: Trophies, collection: Collection): Hung[] {
  const won = trophiesWon(trophies, collection);
  const hang = (list: readonly Trophy[], metal: Metal): Hung[] =>
    list.map((x) => ({ ...x, metal, id: `${metal}/${x.id}` }));
  return [...hang(won.golden, 'gold'), ...hang(won.seasons, 'season'), ...hang(won.bosses, 'plain')].sort(
    (a, b) => (b.day ?? '').localeCompare(a.day ?? '')
  );
}

/** Quante targhe stanno sulla mensola */
export const TROPHIES_PER_PAGE = 4;

/** Una pagina di trofei; un numero fuori posto si riporta dentro */
export function pageOf<T>(list: readonly T[], page: number, size = TROPHIES_PER_PAGE) {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const at = Math.min(pages - 1, Math.max(0, page));
  return { items: list.slice(at * size, (at + 1) * size), page: at, pages };
}

/** Cosa si puo' mettere in quel punto, e quanta roba resta da comprare */
export function goodsFor(spot: Spot, wallet: Wallet): { owned: Item[]; more: number } {
  const all = CATALOG.filter((i) => i.kind === 'decor' && i.spot === spot);
  const owned = all.filter((i) => wallet.owned.includes(i.id));
  return { owned, more: all.length - owned.length };
}
