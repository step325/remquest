/** A che punto si e' con una creatura — logica pura. */

import { MONSTER_COUNT, TIERS, type Monster } from '../lib/bestiary';
import { type Collection, monsterId } from '../lib/collection';
import type { StringKey } from '../lib/i18n/index';

export type MonsterState = 'unknown' | 'seen' | 'defeated';

export function stateOf(monster: Monster, collection: Collection): MonsterState {
  const id = monsterId(monster);
  if (collection.defeated.includes(id)) return 'defeated';
  return collection.seen.includes(id) ? 'seen' : 'unknown';
}

export const monstersOf = (tier: Monster['tier']): Monster[] =>
  Array.from({ length: MONSTER_COUNT[tier] }, (_, index) => ({ tier, index }));

/** Tutti i mostri, scaglione per scaglione */
export const allMonsters = (): Monster[] => TIERS.flatMap(monstersOf);

export const STATE_KEY: Record<MonsterState, StringKey> = {
  unknown: 'bestiary.unseen',
  seen: 'bestiary.seen',
  defeated: 'bestiary.defeated',
};
