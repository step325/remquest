/** Le figure in vetrina per gli scrigni, per identificativo d'articolo. */

import type { Art } from './art';
import { CHEST_CLOSED_ART, CHEST_OPEN_ART } from './props';

export const CHEST_ITEM_ART: Readonly<Record<string, Art>> = {};

export interface ChestArt {
  closed: Art;
  open: Art;
}

const CHESTS: Readonly<Record<string, ChestArt>> = {};

/** Lo scrigno scelto; quello di sempre se non se n'e' scelto nessuno */
export const chestArt = (id: string): ChestArt =>
  CHESTS[id] ?? { closed: CHEST_CLOSED_ART, open: CHEST_OPEN_ART };
