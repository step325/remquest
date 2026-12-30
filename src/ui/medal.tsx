/** Il medagliere: una bacheca per famiglia, e quanto manca alla prossima. */

import type { Feat, Totals } from '../lib/feats';
import type { Lang, Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { MEDAL_ART, type MedalMetal } from './art/ui_medals';
import { Bar } from './components';
import { type FeatFamily, metalAt } from './feat_families';
import { goalArt } from './goal_icons';

/** Fino a quattro medaglie c'e' spazio per farle piu' grandi */
const sizeFor = (count: number): number => (count <= 4 ? 68 : 54);

function Medal({ feat, metal, size, earned, label, target, t }: {
  feat: Feat;
  metal: MedalMetal;
  size: number;
  earned: boolean;
  label: string;
  target: string;
  t: Translate;
}) {
  return (
    <li className={`rq-feat ${earned ? 'is-earned' : 'is-locked'}`} title={label}>
      <span className="rq-medal">
        <ArtSprite art={MEDAL_ART[metal]} size={size} tint={earned ? undefined : 'var(--px-line)'} />
        <span className="rq-medal-icon">
          <ArtSprite
            art={goalArt(feat.key)}
            size={Math.round(size * 0.4)}
            tint={earned ? undefined : 'var(--px-void)'}
          />
        </span>
      </span>
      <span className="rq-feat-target" aria-hidden="true">
        {target}
      </span>
      <span className="rq-sr">{earned ? `${label}: ${t('feats.earned')}` : label}</span>
    </li>
  );
}

export function FeatShelf({ family, totals, lang, t }: {
  family: FeatFamily;
  totals: Totals;
  lang: Lang;
  t: Translate;
}) {
  const { feats, title } = family;
  const say = (n: number) => n.toLocaleString(lang);
  const nameOf = (feat: Feat) => t(feat.key, { n: say(feat.target) });
  const earned = feats.filter((f) => f.of(totals) >= f.target).length;
  const next = feats.find((f) => f.of(totals) < f.target);

  return (
    <div className="rq-shelf-feats">
      <h3 className="rq-feats-title">
        {title && t(title)}
        <span className="rq-section-aside">
          {t('feats.count', { a: earned, b: feats.length })}
        </span>
      </h3>
      <ul className="rq-feats">
        {feats.map((feat, i) => (
          <Medal
            key={feat.id}
            feat={feat}
            metal={metalAt(i, feats.length)}
            size={sizeFor(feats.length)}
            earned={feat.of(totals) >= feat.target}
            label={nameOf(feat)}
            target={say(feat.target)}
            t={t}
          />
        ))}
      </ul>
      {next ? (
        <div className="rq-feats-next">
          <span className="rq-feats-say">{t('feats.next', { x: nameOf(next) })}</span>
          <span className="rq-feats-road">
            <Bar percent={(next.of(totals) / next.target) * 100} tone="xp" label={nameOf(next)} size="small" />
            <span>
              {say(next.of(totals))}/{say(next.target)}
            </span>
          </span>
        </div>
      ) : (
        <div className="rq-feats-next is-done">{t('feats.familyDone')}</div>
      )}
    </div>
  );
}
