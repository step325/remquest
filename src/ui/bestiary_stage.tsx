/** La creatura scelta, in grande. Resta in vista mentre si scorre la griglia. */

import { useState } from 'react';
import { gilded, isSeasonal } from '../lib/bestiary';
import { monsterId } from '../lib/collection';
import type { Lang, StringKey, Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { monsterArt } from './art/monsters';
import { BestiaryLore } from './bestiary_lore';
import { type Card, type MonsterState, STATE_KEY, lorePages, seasonDates } from './bestiary_state';
import { GoldenGlints } from './golden_glints';
import { monsterName, tierName } from './monster_name';

const HINT: Record<MonsterState, StringKey> = {
  unknown: 'bestiary.unseenHint',
  seen: 'bestiary.seenHint',
  defeated: 'bestiary.defeatedHint',
};

/** Una riga sotto il nome; di una stagione interessa quando torna */
function hintOf(t: Translate, lang: Lang, { foe, state }: Card): string {
  return isSeasonal(foe) ? t('bestiary.seasonWhen', seasonDates(foe.index, lang)) : t(HINT[state]);
}

export function BestiaryStage({ card, lang, t }: { card: Card; lang: Lang; t: Translate }) {
  const { foe, state, defeats, golden } = card;
  const id = monsterId(foe);
  // Chi ha vinto l'oro lo vede d'oro, ma puo' riguardare i colori veri
  const [plain, setPlain] = useState('');
  const showGold = golden && plain !== id;
  const shown = showGold ? gilded(foe) : foe;
  const known = state !== 'unknown';
  const pages = known ? lorePages(t, card) : [];

  return (
    <div className={`rq-beast is-${foe.tier} is-${state}${golden ? ' is-golden' : ''}`}>
      <div className="rq-beast-top">
        <span className="rq-beast-art">
          <span className="rq-beast-figure">
            <ArtSprite art={monsterArt(shown)} size={88} tint={known ? undefined : 'var(--px-line)'} />
            {showGold && <GoldenGlints />}
          </span>
        </span>
        <div className="rq-beast-body" aria-live="polite">
          <span className="rq-beast-name">
            {known ? monsterName(t, shown) : t('bestiary.mystery')}
          </span>
          <span className="rq-beast-tags">
            <span className="rq-tier">{tierName(t, foe.tier)}</span>
            <span className="rq-beast-state">
              {defeats > 0 ? t('bestiary.defeats', { n: defeats }) : t(STATE_KEY[state])}
            </span>
          </span>
          {(pages.length === 0 || isSeasonal(foe) || state === 'seen') && (
            <span className="rq-beast-hint">{hintOf(t, lang, card)}</span>
          )}
          {golden && (
            <button
              className="rq-gold-toggle"
              type="button"
              aria-pressed={showGold}
              onClick={() => setPlain(showGold ? id : '')}
            >
              {t('bestiary.goldenShow')}
            </button>
          )}
        </div>
      </div>
      {pages.length > 0 && <BestiaryLore key={id} pages={pages} t={t} />}
    </div>
  );
}
