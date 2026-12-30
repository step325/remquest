/** Gli accessori del compagno, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const HATS: Readonly<Record<string, Rarity>> = {
  'hat:scarf': 'common',
  'hat:bow': 'common',
  'hat:beanie': 'common',
  'hat:flower': 'common',
  'hat:glasses': 'common',
  'hat:chef': 'common',
  'hat:headphones': 'common',
  'hat:pirate': 'rare',
  'hat:graduate': 'rare',
  'hat:monocle': 'rare',
  'hat:helmet': 'rare',
  'hat:horns': 'rare',
  'hat:wizard': 'epic',
  'hat:cape': 'epic',
  'hat:halo': 'epic',
  'hat:crown': 'legendary',
};
