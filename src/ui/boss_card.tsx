/** Il boss del giorno, in scena: portone chiuso, duello, scrigno. */

import { isGolden } from '../lib/bestiary';
import { bossDamagePercent } from '../lib/gamification';
import type { Lang, Translate } from '../lib/i18n/index';
import type { BossState } from '../lib/storage';
import { COINS_PER_GOLDEN } from '../lib/wallet';
import { ArtSprite } from './art/art_sprite';
import { CHEER_ART } from './art/companions';
import { chestArt } from './art/goods_chests';
import { monsterArt } from './art/monsters';
import { HEART_ART } from './art/ui_arms';
import { GATE_ART, TORCH_ART } from './art/ui_scene';
import { Bar } from './components';
import { GoldenGlints } from './golden_glints';
import { monsterName, tierName } from './monster_name';

/** Lato della figura in scena */
const FIGURE = 96;

function Figure({ boss, chest }: { boss: BossState; chest: string }) {
  if (boss.remaining === null) return <ArtSprite art={GATE_ART} size={FIGURE} />;
  if (boss.remaining === 0) {
    return (
      <>
        <ArtSprite className="rq-scene-star is-left" art={CHEER_ART} size={32} />
        <ArtSprite art={chestArt(chest).open} size={FIGURE} />
        <ArtSprite className="rq-scene-star is-right" art={CHEER_ART} size={32} />
      </>
    );
  }
  return (
    <span className="rq-scene-idle">
      <ArtSprite art={monsterArt(boss.monster)} size={FIGURE} />
      {isGolden(boss.monster) && <GoldenGlints />}
    </span>
  );
}

function Duel({ boss, remaining, lang, t }: {
  boss: BossState;
  remaining: number;
  lang: Lang;
  t: Translate;
}) {
  const damage = bossDamagePercent(boss.maxHp, remaining);
  const hp = t('boss.hp', {
    a: remaining.toLocaleString(lang),
    b: boss.maxHp.toLocaleString(lang),
  });

  return (
    <div className="rq-boss-info">
      <div className="rq-boss-top">
        <span className="rq-boss-name">{monsterName(t, boss.monster)}</span>
        <span className="rq-boss-hp">{hp}</span>
      </div>
      <div className="rq-boss-life">
        <ArtSprite art={HEART_ART} size={24} />
        <Bar percent={100 - damage} tone="boss" label={hp} />
      </div>
      <div className="rq-boss-note">
        <span>{t('boss.damageDone', { p: damage })}</span>
        {boss.cardsPlanned > 0 && <span>{t('boss.cards', { n: boss.cardsPlanned })}</span>}
      </div>
      {isGolden(boss.monster) && <p className="rq-boss-say">{t('boss.goldenNote')}</p>}
    </div>
  );
}

export function BossCard({ boss, chest, lang, t }: {
  boss: BossState;
  /** Lo scrigno comprato; vuoto, quello di sempre */
  chest: string;
  lang: Lang;
  t: Translate;
}) {
  const { remaining } = boss;
  const state = remaining === null ? 'is-waiting' : remaining === 0 ? 'is-won' : 'is-fighting';
  // Come il grado: prima della misura non si sa ancora chi si affronta
  const golden = remaining !== null && isGolden(boss.monster);

  return (
    <div className={`rq-boss-card ${state} is-${boss.monster.tier}${golden ? ' is-golden' : ''}`}>
      <div className="rq-scene">
        {/* Il grado si dice solo a boss misurato: prima puo' ancora cambiare */}
        {remaining !== null && <span className="rq-tier">{tierName(t, boss.monster.tier)}</span>}
        <ArtSprite className="rq-torch" art={TORCH_ART} size={40} />
        <span className="rq-scene-figure">
          <Figure boss={boss} chest={chest} />
        </span>
        <ArtSprite className="rq-torch" art={TORCH_ART} size={40} />
      </div>
      {remaining === null && (
        <div className="rq-boss-info">
          <span className="rq-boss-name">{t('boss.waiting')}</span>
          <p className="rq-boss-say">{t('boss.none')}</p>
        </div>
      )}
      {remaining === 0 && (
        <div className="rq-boss-info">
          <span className="rq-boss-name">{monsterName(t, boss.monster)}</span>
          <p className="rq-boss-say">{t('boss.defeated')}</p>
          {golden && <p className="rq-boss-say">{t('boss.goldenWon', { n: COINS_PER_GOLDEN })}</p>}
        </div>
      )}
      {remaining !== null && remaining > 0 && (
        <Duel boss={boss} remaining={remaining} lang={lang} t={t} />
      )}
    </div>
  );
}
