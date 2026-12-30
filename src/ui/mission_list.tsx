/** Le missioni del giorno, ognuna con la sua icona e quello che frutta. */

import type { DayState } from '../lib/gamification';
import type { Translate } from '../lib/i18n/index';
import { ALL_MISSIONS_BONUS, MISSION_REWARD, type Mission } from '../lib/missions';
import { COINS_ALL_MISSIONS, COINS_PER_MISSION } from '../lib/wallet';
import { ArtSprite } from './art/art_sprite';
import { COIN_ART } from './art/coin';
import { chestArt } from './art/goods_chests';
import { Bar } from './components';
import { goalArt } from './goal_icons';

/** «+40 XP» e le monete, con la moneta disegnata */
function Reward({ t }: { t: Translate }) {
  return (
    <span className="rq-reward">
      <span className="rq-sr">
        {t('missions.reward', { a: MISSION_REWARD, b: COINS_PER_MISSION })}
      </span>
      <span aria-hidden="true">+{MISSION_REWARD} XP</span>
      <ArtSprite art={COIN_ART} size={14} />
      <span aria-hidden="true">{COINS_PER_MISSION}</span>
    </span>
  );
}

function MissionRow({ mission, day, t }: { mission: Mission; day: DayState; t: Translate }) {
  const progress = Math.min(mission.progress(day), mission.target);
  const done = progress >= mission.target;
  const label = t(mission.key, { n: mission.target });

  return (
    <li className={`rq-mission${done ? ' is-done' : ''}`}>
      <span className="rq-mission-art">
        <ArtSprite art={goalArt(mission.key)} size={36} />
      </span>
      <div className="rq-mission-body">
        <div className="rq-mission-top">
          <span className="rq-mission-name">{label}</span>
          <Reward t={t} />
        </div>
        <div className="rq-mission-bottom">
          <Bar percent={(progress / mission.target) * 100} tone={done ? 'done' : 'xp'} label={label} size="small" />
          <span className="rq-mission-count">
            {done ? t('toast.completed') : `${progress}/${mission.target}`}
          </span>
        </div>
      </div>
    </li>
  );
}

export function MissionList({ missions, day, chest, t }: {
  missions: readonly Mission[];
  day: DayState;
  /** Lo scrigno comprato; vuoto, quello di sempre */
  chest: string;
  t: Translate;
}) {
  const all = missions.every((m) => m.progress(day) >= m.target);
  const { open, closed } = chestArt(chest);
  const prize = { a: ALL_MISSIONS_BONUS, b: COINS_ALL_MISSIONS };
  return (
    <>
      <ul className="rq-missions">
        {missions.map((mission) => (
          <MissionRow key={mission.id} mission={mission} day={day} t={t} />
        ))}
      </ul>
      <div className={`rq-mission-bonus${all ? ' is-done' : ''}`}>
        <ArtSprite art={all ? open : closed} size={32} />
        <span>{t(all ? 'missions.bonusDone' : 'missions.bonus', prize)}</span>
      </div>
    </>
  );
}
