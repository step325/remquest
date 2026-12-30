/** Gli scrigni in vendita: chiusi mentre cadono, aperti a boss sconfitto. */

import type { Art } from './art';
import { COFFIN } from './goods_chest_coffin';
import { DRAGON_EGG } from './goods_chest_egg';
import { GEODE } from './goods_chest_geode';
import { PIRATE } from './goods_chest_pirate';
import { PRESENT } from './goods_chest_present';
import { TOME } from './goods_chest_tome';
import { CHEST_CLOSED_ART, CHEST_OPEN_ART } from './props';

export interface ChestArt {
  closed: Art;
  open: Art;
}

const CHESTS: Readonly<Record<string, ChestArt>> = {
  'chest:coffin': COFFIN,
  'chest:pirate': PIRATE,
  'chest:present': PRESENT,
  'chest:geode': GEODE,
  'chest:tome': TOME,
  'chest:dragonegg': DRAGON_EGG,
};

/** In vetrina si vedono chiusi: cosa c'e' dentro lo scopre chi batte il boss */
export const CHEST_ITEM_ART: Readonly<Record<string, Art>> = Object.fromEntries(
  Object.entries(CHESTS).map(([id, { closed }]) => [id, closed])
);

/** Lo scrigno scelto; quello di sempre se non se n'e' scelto nessuno */
export const chestArt = (id: string): ChestArt =>
  CHESTS[id] ?? { closed: CHEST_CLOSED_ART, open: CHEST_OPEN_ART };
