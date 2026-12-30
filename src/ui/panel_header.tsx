/** L'intestazione: lo stemma del personaggio, il titolo e chi lo accompagna. */

import type { DayState, StreakState } from '../lib/gamification';
import type { Lang, Translate } from '../lib/i18n/index';
import type { LevelProgress } from '../lib/levels';
import { companionMood, moodLabel } from '../lib/mood';
import { type Prestige, prestigeLabel } from '../lib/prestige';
import { ArtSprite } from './art/art_sprite';
import { CREST_ART } from './art/ui_crest';
import { Bar } from './components';
import type { Gear } from './gear';
import { Companion } from './hud';

/** Lo scudo col numero sopra. I fregi intorno raccontano il prestigio */
function Crest({ level, prestige, frame: _frame, t }: {
  level: number;
  prestige: Prestige;
  /** La cornice comprata; vuota, nessuna */
  frame: string;
  t: Translate;
}) {
  return (
    <div className="rq-crest">
      <ArtSprite art={CREST_ART[prestige.rank]} size={92} />
      <span className={`rq-crest-number${level > 99 ? ' is-long' : ''}`} aria-hidden="true">
        {level}
      </span>
      <span className="rq-sr">{t('panel.level', { n: level })}</span>
    </div>
  );
}

export function PanelHeader({
  level,
  prestige,
  day,
  streak,
  companion,
  gear,
  lang,
  t,
}: {
  level: LevelProgress;
  prestige: Prestige;
  day: DayState;
  streak: StreakState;
  companion: string;
  gear: Gear;
  lang: Lang;
  t: Translate;
}) {
  const mood = companionMood(day);
  const badge = prestigeLabel(t, prestige);
  const toNext = t('panel.xpToNext', {
    a: level.xpIntoLevel.toLocaleString(lang),
    b: level.xpForNextLevel.toLocaleString(lang),
    n: level.level + 1,
  });

  return (
    <header className="rq-head">
      <div className="rq-hero">
        <Crest level={level.level} prestige={prestige} frame={gear.frame} t={t} />
        <div className="rq-hero-body">
          <div className="rq-title">{level.title}</div>
          <div className="rq-lifetime">
            {streak.lifetimeXp.toLocaleString(lang)} <span>{t('panel.lifetime')}</span>
          </div>
          {/* I fregi dello stemma non si spiegano da soli: chi li vede deve
              sapere da dove arrivano, altrimenti sembrano un difetto. */}
          {badge && <div className="rq-prestige">{badge}</div>}
        </div>
        {/* `hitSeq` resta a zero: nel pannello non si colpisce nessuno, il
            balzo e' roba della coda. */}
        {companion !== '' && (
          <div className="rq-head-pet">
            <Companion
              id={companion}
              hat={gear.hat}
              hitSeq={0}
              mood={mood}
              title={moodLabel(t, mood, streak.currentStreak, day.queueCleared)}
              scale={4}
            />
          </div>
        )}
      </div>
      <div className="rq-level-bar">
        <Bar percent={level.percent} tone="level" label={toNext} />
        <div className="rq-bar-caption">{toNext}</div>
      </div>
    </header>
  );
}
