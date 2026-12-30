/**
 * I reparti dell'Emporio: quali scaffali si vedono insieme.
 *
 * Centoquaranta articoli in una pagina sola sarebbero tremila pixel da scorrere.
 * Divisi per «a cosa serve», ogni reparto sta in un paio di schermate.
 */

import { type Spot, SPOTS } from '../lib/goods/decor';
import { CATALOG, type Item, type ItemKind } from '../lib/shop';
import type { Wallet } from '../lib/wallet';

export const DEPARTMENTS = [
  { id: 'compagno', kinds: ['companion', 'hat'] },
  { id: 'battaglia', kinds: ['scene', 'strike', 'chest'] },
  { id: 'aspetto', kinds: ['theme', 'frame', 'sound'] },
  { id: 'rifugio', kinds: ['decor'] },
  { id: 'musica', kinds: ['music'] },
] as const satisfies readonly { id: string; kinds: readonly ItemKind[] }[];

export type DepartmentId = (typeof DEPARTMENTS)[number]['id'];
/** Quello che sta su uno scaffale: tutto tranne il gettone, che sta alla cassa */
export type ShelfKind = (typeof DEPARTMENTS)[number]['kinds'][number];

export interface ShelfGroup {
  /** Solo per gli arredi: il punto della stanza che si contendono */
  spot: Spot | null;
  items: readonly Item[];
}

export interface Shelf {
  kind: ShelfKind;
  groups: readonly ShelfGroup[];
}

export function departmentOf(kind: ItemKind): DepartmentId | null {
  return DEPARTMENTS.find((d) => (d.kinds as readonly ItemKind[]).includes(kind))?.id ?? null;
}

/** Il reparto da aprire: quello ricordato, se esiste ancora */
export function validDepartment(value: unknown): DepartmentId {
  return DEPARTMENTS.find((d) => d.id === value)?.id ?? DEPARTMENTS[0].id;
}

function groupsOf(kind: ShelfKind, items: readonly Item[]): readonly ShelfGroup[] {
  if (kind !== 'decor') return [{ spot: null, items }];
  return SPOTS.map((spot) => ({ spot, items: items.filter((i) => i.spot === spot) })).filter(
    (g) => g.items.length > 0
  );
}

/** Gli scaffali di un reparto; quelli senza merce non si mostrano */
export function shelvesOf(id: DepartmentId, catalog: readonly Item[] = CATALOG): readonly Shelf[] {
  const kinds: readonly ShelfKind[] = DEPARTMENTS.find((d) => d.id === id)?.kinds ?? [];
  return kinds
    .map((kind) => ({ kind, items: catalog.filter((i) => i.kind === kind) }))
    .filter(({ items }) => items.length > 0)
    .map(({ kind, items }) => ({ kind, groups: groupsOf(kind, items) }));
}

/**
 * Quello che si puo' comprare adesso.
 *
 * `kept` sono le caselle toccate da quando il filtro e' acceso: una cosa appena
 * comprata non deve sparire da sotto il dito, col fuoco dentro.
 */
export function reachable(
  items: readonly Item[],
  wallet: Wallet,
  kept: readonly string[]
): readonly Item[] {
  return items.filter(
    (i) =>
      i.kind !== 'token' &&
      (kept.includes(i.id) || (!wallet.owned.includes(i.id) && i.price <= wallet.coins))
  );
}
