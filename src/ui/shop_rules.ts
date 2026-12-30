/**
 * Le regole della vetrina: cosa dice un articolo, cosa fa il suo pulsante, come
 * si dividono gli scaffali. Niente disegno, cosi' si prova senza browser.
 */

import { CATALOG, type Item, type ItemKind, itemRarity, slotOf, wornIn } from '../lib/shop';
import { GEAR_KINDS } from '../lib/goods/index';
import { RARITIES, type Rarity } from '../lib/theme_catalog';
import type { Wallet } from '../lib/wallet';

/** A che punto si e' con un articolo */
export type Status = 'buy' | 'short' | 'full' | 'owned' | 'worn';

export interface Standing {
  status: Status;
  /** Monete che mancano; zero se la questione non sono le monete */
  missing: number;
}

export function standing(item: Item, wallet: Wallet, tokens: number, maxTokens: number): Standing {
  if (item.kind === 'token') {
    if (tokens >= maxTokens) return { status: 'full', missing: 0 };
  } else if (wallet.owned.includes(item.id)) {
    const slot = slotOf(item);
    const worn = slot !== null && wornIn(wallet, slot) === item.id;
    return { status: worn ? 'worn' : 'owned', missing: 0 };
  }
  const missing = Math.max(0, item.price - wallet.coins);
  return { status: missing > 0 ? 'short' : 'buy', missing };
}

/** L'articolo vuoto: indossarlo vuol dire togliersi quello che si ha */
export const bareItem = ({ kind, spot }: Pick<Item, 'kind' | 'spot'>): Item => ({ id: '', kind, spot, price: 0 });

export type Gesture = { kind: 'buy'; id: string } | { kind: 'wear'; item: Item };

/** Cosa succede premendo il pulsante; niente se non c'e' niente da fare */
export function press(item: Item, { status }: Standing): Gesture | null {
  if (status === 'buy') return { kind: 'buy', id: item.id };
  if (status === 'owned') return { kind: 'wear', item };
  if (status === 'worn') return { kind: 'wear', item: bareItem(item) };
  return null;
}

export interface ShelfGroup {
  /** Assente dove dividere non serve: otto compagni si guardano tutti insieme */
  rarity: Rarity | null;
  items: readonly Item[];
}

export interface Shelf {
  kind: ItemKind;
  groups: readonly ShelfGroup[];
}

const ofKind = (kind: ItemKind) => CATALOG.filter((i) => i.kind === kind);

/** Nell'ordine in cui si incontrano: i temi in fondo, che sono i tre quarti della merce */
const ALL: readonly Shelf[] = [
  { kind: 'token', groups: [{ rarity: null, items: ofKind('token') }] },
  { kind: 'companion', groups: [{ rarity: null, items: ofKind('companion') }] },
  ...[...GEAR_KINDS, 'decor' as const].map((kind) => ({
    kind,
    groups: [{ rarity: null, items: ofKind(kind) }],
  })),
  {
    kind: 'theme',
    groups: RARITIES.map((rarity) => ({
      rarity,
      items: ofKind('theme').filter((i) => itemRarity(i.id) === rarity),
    })),
  },
];

/** Uno scaffale vuoto non si mostra */
export const SHELVES = ALL.filter((s) => s.groups.some((g) => g.items.length > 0));

/**
 * La casella accanto, nella direzione della freccia.
 *
 * Su e giu' si decidono dalla posizione a schermo e non dal numero: le colonne
 * cambiano con la larghezza e le righe non sono tutte piene.
 */
export function neighbour(
  spots: readonly { x: number; y: number }[],
  from: number,
  key: string
): number | null {
  if (key === 'ArrowLeft') return from > 0 ? from - 1 : null;
  if (key === 'ArrowRight') return from < spots.length - 1 ? from + 1 : null;
  if (key !== 'ArrowUp' && key !== 'ArrowDown') return null;

  const way = key === 'ArrowDown' ? 1 : -1;
  const { x, y } = spots[from];
  let best: number | null = null;
  const far = (i: number) => [(spots[i].y - y) * way, Math.abs(spots[i].x - x)] as const;
  spots.forEach((_, i) => {
    const [row, side] = far(i);
    if (row <= 1) return; // stessa riga, o dalla parte sbagliata
    const [bestRow, bestSide] = best === null ? [Infinity, Infinity] : far(best);
    if (row < bestRow - 1 || (row <= bestRow + 1 && side < bestSide)) best = i;
  });
  return best;
}
