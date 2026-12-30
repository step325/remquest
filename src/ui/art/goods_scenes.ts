/** Le figure in vetrina per i campi di battaglia, per identificativo d'articolo. */

import type { Art } from './art';
import { SCENE_ITEMS_A } from './goods_scenes_a';
import { SCENE_ITEMS_B } from './goods_scenes_b';

export const SCENE_ITEM_ART: Readonly<Record<string, Art>> = {
  ...SCENE_ITEMS_A,
  ...SCENE_ITEMS_B,
};
