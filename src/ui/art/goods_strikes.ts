/** Le figure in vetrina per gli stili di colpo, per identificativo d'articolo. */

import type { Art } from './art';
import { INK_ITEM, PETALS_ITEM, PIXEL_ITEM } from './strikes_goods_a';
import { FIRE_ITEM, ICE_ITEM, LIGHTNING_ITEM } from './strikes_goods_b';
import { SHADOW_ITEM, STARS_ITEM } from './strikes_goods_c';

export const STRIKE_ITEM_ART: Readonly<Record<string, Art>> = {
  'strike:ink': INK_ITEM,
  'strike:petals': PETALS_ITEM,
  'strike:pixel': PIXEL_ITEM,
  'strike:fire': FIRE_ITEM,
  'strike:ice': ICE_ITEM,
  'strike:lightning': LIGHTNING_ITEM,
  'strike:shadow': SHADOW_ITEM,
  'strike:stars': STARS_ITEM,
};
