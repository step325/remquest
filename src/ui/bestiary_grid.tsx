/**
 * La griglia del bestiario, uno scaglione per volta.
 *
 * Tre stati per ogni creatura: mai vista, incontrata, abbattuta. I mai visti
 * restano sagome scure — si intuisce la forma senza rivelarla, che e' il motivo
 * per cui si continua a guardare la griglia.
 */

import { TIERS, type Monster, type Tier } from '../lib/bestiary';
import { type Collection, monsterId } from '../lib/collection';
import type { StringKey, Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { monsterArt } from './art/monsters';
import { SWORD_ART } from './art/ui_arms';
import { STATE_KEY, monstersOf, stateOf } from './bestiary_state';
import { monsterName, tierName } from './monster_name';

const TITLE: Record<Tier, StringKey> = {
  common: 'bestiary.tiers.common',
  uncommon: 'bestiary.tiers.uncommon',
  boss: 'bestiary.tiers.boss',
};

/** I boss stanno in tre per riga: sono pochi, e si meritano lo spazio */
const FIGURE: Record<Tier, number> = { common: 42, uncommon: 42, boss: 76 };

interface GridProps {
  collection: Collection;
  current: Monster;
  onPick: (monster: Monster) => void;
  t: Translate;
}

function Cell({ monster, collection, current, onPick, t }: GridProps & { monster: Monster }) {
  const state = stateOf(monster, collection);
  const known = state !== 'unknown';
  const name = known ? monsterName(t, monster) : t('bestiary.mystery');
  const label = `${name}, ${tierName(t, monster.tier)}, ${t(STATE_KEY[state])}`;

  return (
    <li>
      <button
        className={`rq-cell is-${state}`}
        type="button"
        title={known ? name : t(STATE_KEY[state])}
        aria-label={label}
        aria-pressed={monsterId(monster) === monsterId(current)}
        onClick={() => onPick(monster)}
      >
        {/* La sagoma sconosciuta e' la figura vera in tinta unita: la
            silhouette si intuisce ma non si riconosce ancora chi sia. */}
        <ArtSprite
          art={monsterArt(monster)}
          size={FIGURE[monster.tier]}
          tint={known ? undefined : 'var(--px-line)'}
        />
        {state === 'defeated' && (
          <span className="rq-cell-won">
            <ArtSprite art={SWORD_ART} size={16} />
          </span>
        )}
        {!known && <span className="rq-cell-ask">?</span>}
      </button>
    </li>
  );
}

export function BestiaryGrid(props: GridProps) {
  const { collection, t } = props;
  return (
    <>
      {TIERS.map((tier) => {
        const monsters = monstersOf(tier);
        const won = monsters.filter((m) => stateOf(m, collection) === 'defeated').length;
        return (
          <section key={tier} className={`rq-tier-block is-${tier}`}>
            <h3 className="rq-tier-title">
              {t(TITLE[tier])}
              <span className="rq-section-aside">
                {t('bestiary.tierCount', { a: won, b: monsters.length })}
              </span>
            </h3>
            <ul className="rq-cells">
              {monsters.map((monster) => (
                <Cell key={monsterId(monster)} monster={monster} {...props} />
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
