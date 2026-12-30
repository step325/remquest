/** Le imprese raccolte per famiglia: card, giorni, colpi... — logica pura. */

import { FEATS, type Feat } from '../lib/feats';
import type { StringKey } from '../lib/i18n/index';
import type { MedalMetal } from './art/ui_medals';

const TITLE: Record<string, StringKey> = {
  cards: 'feats.family.cards',
  days: 'feats.family.days',
  streak: 'feats.family.streak',
  combo: 'feats.family.combo',
  boss: 'feats.family.boss',
  bestiary: 'feats.family.bestiary',
};

export interface FeatFamily {
  id: string;
  /** Manca solo se nasce una famiglia nuova senza titolo: resta il medagliere */
  title: StringKey | null;
  /** Dal traguardo piu' vicino al piu' lontano */
  feats: readonly Feat[];
}

/** La famiglia sta nell'identificativo: `cards_100` e `cards_500` sono sorelle */
const familyOf = (feat: Feat): string => feat.id.split('_')[0];

export function featFamilies(feats: readonly Feat[] = FEATS): FeatFamily[] {
  const ids = [...new Set(feats.map(familyOf))];
  return ids.map((id) => ({
    id,
    title: TITLE[id] ?? null,
    feats: feats.filter((f) => familyOf(f) === id).sort((a, b) => a.target - b.target),
  }));
}

/** Il metallo dice quanto e' lontano il traguardo: l'ultimo e' sempre d'oro */
export function metalAt(index: number, count: number): MedalMetal {
  const fromTop = count - 1 - index;
  if (fromTop === 0) return 'gold';
  return fromTop < count / 2 ? 'silver' : 'bronze';
}
