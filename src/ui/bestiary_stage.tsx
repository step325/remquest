/** La creatura scelta, in grande. Resta in vista mentre si scorre la griglia. */

import type { Monster } from '../lib/bestiary';
import type { StringKey, Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { monsterArt } from './art/monsters';
import { type MonsterState, STATE_KEY } from './bestiary_state';
import { monsterName, tierName } from './monster_name';

const HINT: Record<MonsterState, StringKey> = {
  unknown: 'bestiary.unseenHint',
  seen: 'bestiary.seenHint',
  defeated: 'bestiary.defeatedHint',
};

export function BestiaryStage({ monster, state, t }: {
  monster: Monster;
  state: MonsterState;
  t: Translate;
}) {
  const known = state !== 'unknown';
  return (
    <div className={`rq-stage is-${monster.tier} is-${state}`}>
      <span className="rq-stage-art">
        <ArtSprite art={monsterArt(monster)} size={88} tint={known ? undefined : 'var(--px-line)'} />
      </span>
      <div className="rq-stage-body" aria-live="polite">
        <span className="rq-stage-name">
          {known ? monsterName(t, monster) : t('bestiary.mystery')}
        </span>
        <span className="rq-stage-tags">
          <span className="rq-tier">{tierName(t, monster.tier)}</span>
          <span className="rq-stage-state">{t(STATE_KEY[state])}</span>
        </span>
        <span className="rq-stage-hint">{t(HINT[state])}</span>
      </div>
    </div>
  );
}
