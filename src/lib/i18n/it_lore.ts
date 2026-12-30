/** Le storie dei mostri, che si sbloccano una sconfitta alla volta. */

import { IT_LORE_BOSS } from './it_lore_boss';
import { IT_LORE_COMMON } from './it_lore_common';
import { IT_LORE_SEASON } from './it_lore_season';
import { IT_LORE_UNCOMMON } from './it_lore_uncommon';

export const IT_LORE = {
  ...IT_LORE_COMMON,
  ...IT_LORE_UNCOMMON,
  ...IT_LORE_BOSS,
  ...IT_LORE_SEASON,
} as const;
