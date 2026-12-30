/**
 * Il bestiario, messo insieme.
 *
 * La regola di chi tocca oggi sta in src/lib/bestiary.ts; qui c'e' solo quale
 * figura corrisponde. L'ordine degli elenchi e' salvato nei bestiari degli
 * utenti: si aggiunge in fondo, non si riordina.
 */

import { type Foe, TIER_BOSS, TIER_COMMON, TIER_UNCOMMON, type Tier, isSeasonal } from '../../lib/bestiary';
import type { Art } from './art';
import { goldenArt } from './golden';
import { BOSS_ART } from './monsters_boss';
import { COMMON_ART } from './monsters_common';
import { SEASON_ART } from './monsters_season';
import { UNCOMMON_ART } from './monsters_uncommon';

export const MONSTER_ART: Readonly<Record<Tier, readonly Art[]>> = {
  [TIER_COMMON]: COMMON_ART,
  [TIER_UNCOMMON]: UNCOMMON_ART,
  [TIER_BOSS]: BOSS_ART,
};

/**
 * La figura di chiunque, gia' d'oro se e' la versione dorata.
 *
 * L'indice si riporta nell'elenco: chi disegna non deve mai ricevere
 * `undefined`. Una stagione ancora senza disegno prende in prestito un boss.
 */
export function monsterArt(foe: Foe): Art {
  if (isSeasonal(foe)) return SEASON_ART[foe.index] ?? BOSS_ART[foe.index % BOSS_ART.length];
  const list = MONSTER_ART[foe.tier] ?? COMMON_ART;
  const figure = list[foe.index % list.length];
  return foe.golden ? goldenArt(figure) : figure;
}
