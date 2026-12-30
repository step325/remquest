/** Gli stili di colpo: taglio, contatto e schegge, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const STRIKES: Readonly<Record<string, Rarity>> = {
  'strike:ink': 'common',
  'strike:petals': 'common',
  'strike:pixel': 'common',
  'strike:fire': 'rare',
  'strike:ice': 'rare',
  'strike:lightning': 'epic',
  'strike:shadow': 'epic',
  'strike:stars': 'legendary',
};
