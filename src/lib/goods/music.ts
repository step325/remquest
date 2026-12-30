/** I brani, e quanto sono rari. */

import type { Rarity } from '../theme_catalog';

export const MUSIC: Readonly<Record<string, Rarity>> = {
  'music:rooftop': 'common',
  'music:library': 'common',
  'music:cat': 'common',
  'music:tavern': 'common',
  'music:minstrel': 'common',
  'music:market': 'common',
  'music:valley': 'common',
  'music:shepherd': 'common',
  'music:storm': 'common',
  'music:train': 'rare',
  'music:lamp': 'rare',
  'music:snow': 'rare',
  'music:coffee': 'rare',
  'music:scriptorium': 'rare',
  'music:castle': 'rare',
  'music:faun': 'rare',
  'music:forest': 'rare',
  'music:arcade': 'epic',
  'music:campfire': 'epic',
  'music:moonpond': 'epic',
  'music:shore': 'epic',
  'music:bamboo': 'legendary',
  'music:hearth': 'legendary',
  'music:cocoon': 'legendary',
};
