/** Gli arredi del Rifugio: quanto sono rari e in che punto della stanza vanno. */

import type { Rarity } from '../theme_catalog';

/** I punti della stanza: uno per ogni cosa che si puo' cambiare */
export const SPOTS = ['wall', 'window', 'rug', 'bed', 'desk', 'shelf', 'lamp', 'plant'] as const;
export type Spot = (typeof SPOTS)[number];

export const DECOR: Readonly<Record<string, { rarity: Rarity; spot: Spot }>> = {};
