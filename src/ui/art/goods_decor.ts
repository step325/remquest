/** Le figure in vetrina per gli arredi, per identificativo d'articolo. */

import type { Art } from './art';
import { BED_ART } from './decor_bed';
import { DESK_ART } from './decor_desk';
import { LAMP_ART } from './decor_lamp';
import { PLANT_ART } from './decor_plant';
import { RUG_ART } from './decor_rug';
import { SHELF_ART } from './decor_shelf';
import { WALL_ART } from './decor_wall';
import { WINDOW_ART } from './decor_window';

export const DECOR_ITEM_ART: Readonly<Record<string, Art>> = {
  ...WALL_ART,
  ...WINDOW_ART,
  ...RUG_ART,
  ...BED_ART,
  ...DESK_ART,
  ...SHELF_ART,
  ...LAMP_ART,
  ...PLANT_ART,
};
