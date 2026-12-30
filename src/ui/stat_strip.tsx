/** I quattro numeri della giornata, e i gettoni che la proteggono. */

import { type DayState, MAX_STREAK_TOKENS, type StreakState } from '../lib/gamification';
import type { Lang, Translate } from '../lib/i18n/index';
import type { Art } from './art/art';
import { ArtSprite } from './art/art_sprite';
import { ART_TOKEN } from './art/items';
import { CARDS_ART, STREAK_ART, TROPHY_ART, XP_ART } from './art/ui_goals';

function Stat({ art, value, label }: { art: Art; value: string; label: string }) {
  return (
    <div className="rq-stat">
      <ArtSprite art={art} size={30} />
      <dd className="rq-stat-value">{value}</dd>
      <dt className="rq-stat-label">{label}</dt>
    </div>
  );
}

export function StatStrip({ day, streak, lang, t }: {
  day: DayState;
  streak: StreakState;
  lang: Lang;
  t: Translate;
}) {
  const say = (n: number) => n.toLocaleString(lang);
  return (
    <dl className="rq-stats">
      <Stat art={XP_ART} value={say(day.totalXp)} label={t('panel.statXp')} />
      <Stat art={CARDS_ART} value={say(day.cardsDone)} label={t('panel.statCards')} />
      <Stat art={STREAK_ART} value={say(streak.currentStreak)} label={t('panel.statStreak')} />
      <Stat art={TROPHY_ART} value={say(streak.bestStreak)} label={t('panel.statBest')} />
    </dl>
  );
}

export function Tokens({ count, t }: { count: number; t: Translate }) {
  return (
    <div className="rq-tokens">
      <span className="rq-tokens-row">
        {Array.from({ length: MAX_STREAK_TOKENS }, (_, i) => (
          <ArtSprite
            key={i}
            art={ART_TOKEN}
            size={34}
            tint={i < count ? undefined : 'var(--px-panel-up)'}
          />
        ))}
      </span>
      <span className="rq-tokens-say">
        <strong>
          {count === 1 ? t('panel.tokensOne') : t('panel.tokensMany', { n: count })}
        </strong>
        {t('panel.tokensNote')}
      </span>
    </div>
  );
}
