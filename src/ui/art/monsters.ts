/**
 * Il bestiario, messo insieme.
 *
 * La regola di chi tocca oggi sta in src/lib/bestiary.ts; qui c'e' solo quale
 * figura corrisponde. L'ordine degli elenchi e' salvato nei bestiari degli
 * utenti: si aggiunge in fondo, non si riordina.
 */

import { TIER_BOSS, TIER_COMMON, TIER_UNCOMMON, type Monster, type Tier } from '../../lib/bestiary';
import type { Art } from './art';
import { BOSS_ART } from './monsters_boss';
import { COMMON_ART } from './monsters_common';
import { UNCOMMON_ART } from './monsters_uncommon';

export const MONSTER_ART: Readonly<Record<Tier, readonly Art[]>> = {
  [TIER_COMMON]: COMMON_ART,
  [TIER_UNCOMMON]: UNCOMMON_ART,
  [TIER_BOSS]: BOSS_ART,
};

/** L'indice si riporta nell'elenco: chi disegna non deve mai ricevere `undefined` */
export function monsterArt(monster: Monster): Art {
  const list = MONSTER_ART[monster.tier] ?? COMMON_ART;
  return list[monster.index % list.length];
}
