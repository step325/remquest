import { type Foe, isGolden } from '../lib/bestiary';
import { monsterId } from '../lib/collection';
import type { StringKey, Translate } from '../lib/i18n/index';

const TIER_KEY: Record<Foe['tier'], StringKey> = {
  common: 'bestiary.tier.common',
  uncommon: 'bestiary.tier.uncommon',
  boss: 'bestiary.tier.boss',
  season: 'bestiary.tier.season',
};

export const tierName = (t: Translate, tier: Foe['tier']): string => t(TIER_KEY[tier]);

/**
 * La frase, se il dizionario ce l'ha.
 *
 * `t` restituisce la chiave quando non la conosce: a schermo non ci deve finire.
 */
export function maybeText(t: Translate, key: string): string | null {
  const text = t(key as StringKey);
  return text === key ? null : text;
}

/** Il nome della creatura; senza una voce nel dizionario resta la rarita' */
export function monsterName(t: Translate, foe: Foe): string {
  const name = maybeText(t, `monster.${monsterId(foe)}`) ?? tierName(t, foe.tier);
  return isGolden(foe) ? t('monster.golden', { x: name }) : name;
}
