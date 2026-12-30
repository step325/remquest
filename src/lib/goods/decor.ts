/** Gli arredi del Rifugio: quanto sono rari e in che punto della stanza vanno. */

import type { Rarity } from '../theme_catalog';

/** I punti della stanza: uno per ogni cosa che si puo' cambiare */
export const SPOTS = ['wall', 'window', 'rug', 'bed', 'desk', 'shelf', 'lamp', 'plant'] as const;
export type Spot = (typeof SPOTS)[number];

export const DECOR: Readonly<Record<string, { rarity: Rarity; spot: Spot }>> = {
  'decor:map': { rarity: 'common', spot: 'wall' },
  'decor:tapestry': { rarity: 'rare', spot: 'wall' },
  'decor:clock': { rarity: 'epic', spot: 'wall' },
  'decor:roundwindow': { rarity: 'common', spot: 'window' },
  'decor:porthole': { rarity: 'rare', spot: 'window' },
  'decor:stained': { rarity: 'epic', spot: 'window' },
  'decor:persian': { rarity: 'common', spot: 'rug' },
  'decor:bearrug': { rarity: 'rare', spot: 'rug' },
  'decor:starrug': { rarity: 'epic', spot: 'rug' },
  'decor:nest': { rarity: 'common', spot: 'bed' },
  'decor:hammock': { rarity: 'common', spot: 'bed' },
  'decor:canopy': { rarity: 'legendary', spot: 'bed' },
  'decor:scholardesk': { rarity: 'common', spot: 'desk' },
  'decor:alchemydesk': { rarity: 'rare', spot: 'desk' },
  'decor:maproom': { rarity: 'epic', spot: 'desk' },
  'decor:bookcase': { rarity: 'common', spot: 'shelf' },
  'decor:potions': { rarity: 'rare', spot: 'shelf' },
  'decor:relics': { rarity: 'legendary', spot: 'shelf' },
  'decor:lantern': { rarity: 'common', spot: 'lamp' },
  'decor:lavalamp': { rarity: 'rare', spot: 'lamp' },
  'decor:crystal': { rarity: 'epic', spot: 'lamp' },
  'decor:cactus': { rarity: 'common', spot: 'plant' },
  'decor:bonsai': { rarity: 'rare', spot: 'plant' },
  'decor:flytrap': { rarity: 'rare', spot: 'plant' },
};
