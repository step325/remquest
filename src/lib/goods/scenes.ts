/** I campi di battaglia: il fondale della striscia, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const SCENES: Readonly<Record<string, Rarity>> = {
  'scene:forest': 'common',
  'scene:graveyard': 'common',
  'scene:desert': 'common',
  'scene:harbor': 'common',
  'scene:library': 'rare',
  'scene:seabed': 'rare',
  'scene:snowpeak': 'rare',
  'scene:garden': 'rare',
  'scene:volcano': 'epic',
  'scene:clocktower': 'epic',
  'scene:throne': 'epic',
  'scene:space': 'legendary',
};
