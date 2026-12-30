/** I pacchetti di suoni, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const SOUNDS: Readonly<Record<string, Rarity>> = {
  'sound:typewriter': 'common',
  'sound:flute': 'common',
  'sound:bells': 'rare',
  'sound:synth': 'epic',
};
