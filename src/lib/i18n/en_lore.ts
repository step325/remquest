/** Monster lore, unlocked one defeat at a time. */

import { EN_LORE_BOSS } from './en_lore_boss';
import { EN_LORE_COMMON } from './en_lore_common';
import { EN_LORE_SEASON } from './en_lore_season';
import { EN_LORE_UNCOMMON } from './en_lore_uncommon';

export const EN_LORE = {
  ...EN_LORE_COMMON,
  ...EN_LORE_UNCOMMON,
  ...EN_LORE_BOSS,
  ...EN_LORE_SEASON,
} as const;
