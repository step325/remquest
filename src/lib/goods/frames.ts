/** Le cornici attorno allo stemma del livello, e quanto sono rare. */

import type { Rarity } from '../theme_catalog';

export const FRAMES: Readonly<Record<string, Rarity>> = {
  'frame:vines': 'common',
  'frame:bones': 'common',
  'frame:gears': 'common',
  'frame:roses': 'rare',
  'frame:ice': 'rare',
  'frame:flames': 'epic',
  'frame:dragons': 'epic',
  'frame:stars': 'legendary',
};
