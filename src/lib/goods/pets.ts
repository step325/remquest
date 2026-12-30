/** I compagni della seconda covata, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const PETS: Readonly<Record<string, Rarity>> = {
  'pet:frog': 'common',
  'pet:fox': 'rare',
  'pet:raven': 'rare',
  'pet:phoenix': 'legendary',
  'pet:hedgehog': 'common',
  'pet:octopus': 'rare',
  'pet:axolotl': 'epic',
  'pet:mimic': 'epic',
};
