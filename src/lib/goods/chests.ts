/** Gli scrigni che restano quando il boss cade, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const CHESTS: Readonly<Record<string, Rarity>> = {
  'chest:coffin': 'common',
  'chest:pirate': 'common',
  'chest:present': 'rare',
  'chest:geode': 'rare',
  'chest:tome': 'epic',
  'chest:dragonegg': 'legendary',
};
