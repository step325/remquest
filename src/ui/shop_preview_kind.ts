/** Cosa serve a un'anteprima, e quali vogliono tutta la larghezza. */

import type { Item, ItemKind } from '../lib/shop';
import type { ShopProps } from './shop_parts';

export interface Preview {
  item: Item;
  worn: boolean;
  shop: ShopProps;
}

/** Una scena in una nicchia da novanta pixel non e' una scena */
const WIDE: ReadonlySet<ItemKind> = new Set<ItemKind>(['scene', 'strike', 'decor']);

export const isWidePreview = (kind: ItemKind): boolean => WIDE.has(kind);
