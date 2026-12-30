import type { Monster, Tier } from '../lib/bestiary';
import type { StringKey, Translate } from '../lib/i18n/index';

const TIER_KEY: Record<Tier, StringKey> = {
  common: 'bestiary.tier.common',
  uncommon: 'bestiary.tier.uncommon',
  boss: 'bestiary.tier.boss',
};

export const tierName = (t: Translate, tier: Tier): string => t(TIER_KEY[tier]);

/** Il nome della creatura; senza una voce nel dizionario resta la rarita' */
export function monsterName(t: Translate, monster: Monster): string {
  const key = `monster.${monster.tier}:${monster.index}`;
  // `t` restituisce la chiave quando non la conosce: a schermo non ci deve finire
  const name = t(key as StringKey);
  return name === key ? tierName(t, monster.tier) : name;
}
