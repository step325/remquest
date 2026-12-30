/**
 * La griglia del bestiario, uno scaglione per volta, e in fondo le stagioni.
 *
 * Tre stati per ogni creatura: mai vista, incontrata, abbattuta. I mai visti
 * restano sagome scure — si intuisce la forma senza rivelarla, che e' il motivo
 * per cui si continua a guardare la griglia.
 */

import { type Foe, TIERS, gilded } from '../lib/bestiary';
import { monsterId } from '../lib/collection';
import type { StringKey, Translate } from '../lib/i18n/index';
import { allSeasons } from '../lib/seasons';
import { ArtSprite } from './art/art_sprite';
import { monsterArt } from './art/monsters';
import { SPARK_ART } from './art/props';
import { SWORD_ART } from './art/ui_arms';
import { type Card, STATE_KEY, monstersOf } from './bestiary_state';
import { monsterName, tierName } from './monster_name';

const TITLE: Record<Foe['tier'], StringKey> = {
  common: 'bestiary.tiers.common',
  uncommon: 'bestiary.tiers.uncommon',
  boss: 'bestiary.tiers.boss',
  season: 'bestiary.tiers.season',
};

/** I boss stanno in tre per riga: sono pochi, e si meritano lo spazio */
const FIGURE: Record<Foe['tier'], number> = { common: 42, uncommon: 42, boss: 76, season: 76 };

interface GridProps {
  cardFor: (foe: Foe) => Card;
  current: Foe;
  onPick: (foe: Foe) => void;
  t: Translate;
}

/** Quello che la cella dice a chi non la vede: nome, grado, a che punto si e' */
function labelOf(t: Translate, { foe, state, defeats, golden }: Card): string {
  const name = state === 'unknown' ? t('bestiary.mystery') : monsterName(t, foe);
  const progress = defeats > 0 ? t('bestiary.defeats', { n: defeats }) : t(STATE_KEY[state]);
  return [name, tierName(t, foe.tier), progress, golden ? t('bestiary.goldenWon') : '']
    .filter(Boolean)
    .join(', ');
}

function Cell({ foe, cardFor, current, onPick, t }: GridProps & { foe: Foe }) {
  const card = cardFor(foe);
  const { state, defeats, golden } = card;
  const known = state !== 'unknown';
  const shown = golden ? gilded(foe) : foe;

  return (
    <li>
      <button
        className={`rq-cell is-${state}${golden ? ' is-golden' : ''}`}
        type="button"
        title={known ? monsterName(t, foe) : t(STATE_KEY[state])}
        aria-label={labelOf(t, card)}
        aria-pressed={monsterId(foe) === monsterId(current)}
        onClick={() => onPick(foe)}
      >
        {/* La sagoma sconosciuta e' la figura vera in tinta unita: la
            silhouette si intuisce ma non si riconosce ancora chi sia. */}
        <ArtSprite
          art={monsterArt(shown)}
          size={FIGURE[foe.tier]}
          tint={known ? undefined : 'var(--px-line)'}
        />
        {golden && (
          <span className="rq-cell-gold">
            <ArtSprite art={SPARK_ART} size={16} />
          </span>
        )}
        {defeats > 1 && <span className="rq-cell-times">{defeats}</span>}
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

function Shelf({ tier, foes, note, ...props }: GridProps & {
  tier: Foe['tier'];
  foes: readonly Foe[];
  note?: string;
}) {
  const { cardFor, t } = props;
  const won = foes.filter((foe) => cardFor(foe).state === 'defeated').length;
  return (
    <section className={`rq-tier-block is-${tier}`}>
      <h3 className="rq-tier-title">
        {t(TITLE[tier])}
        <span className="rq-section-aside">{t('bestiary.tierCount', { a: won, b: foes.length })}</span>
      </h3>
      {note && <p className="rq-tier-note">{note}</p>}
      <ul className="rq-cells">
        {foes.map((foe) => (
          <Cell key={monsterId(foe)} foe={foe} {...props} />
        ))}
      </ul>
    </section>
  );
}

export function BestiaryGrid(props: GridProps) {
  return (
    <>
      {TIERS.map((tier) => (
        <Shelf key={tier} tier={tier} foes={monstersOf(tier)} {...props} />
      ))}
      <Shelf tier="season" foes={allSeasons()} note={props.t('bestiary.seasonNote')} {...props} />
    </>
  );
}
