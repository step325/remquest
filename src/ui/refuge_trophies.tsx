/** La mensola dei trofei: quattro targhe per volta, le altre si sfogliano. */

import type { Translate } from '../lib/i18n/index';
import { TROPHIES_PER_PAGE, type Hung, pageOf } from '../lib/refuge';
import { ArtSprite } from './art/art_sprite';
import { monsterArt } from './art/monsters';
import { EMPTY_PLAQUE, PLAQUE } from './art/refuge_props';
import { monsterName } from './monster_name';
import { headOf } from './refuge_heads';
import { ARROWS, TROPHY, across, down } from './refuge_layout';

const spotStyle = (x: number, y: number, w: number, h: number) => ({
  left: across(x),
  top: down(y),
  width: across(w),
  height: down(h),
});

/** La testa sta in un riquadro di 38 dentro la targa di 64 */
function Plaque({ trophy }: { trophy?: Hung }) {
  if (!trophy) return <ArtSprite art={{ size: 64, shapes: EMPTY_PLAQUE }} size={64} />;
  const [x, y, side] = headOf(trophy.foe);
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <ArtSprite art={{ size: 64, shapes: PLAQUE[trophy.metal] }} size={64} />
      <svg x={12.5} y={11} width={39} height={35} viewBox={`${x} ${y} ${side} ${side}`} preserveAspectRatio="xMidYMin slice">
        <ArtSprite art={monsterArt(trophy.foe)} size={64} />
      </svg>
    </svg>
  );
}

export function TrophyShelf({ trophies, page, picked, onPage, onPick, t }: {
  trophies: readonly Hung[];
  page: number;
  picked: string | null;
  onPage: (page: number) => void;
  onPick: (id: string) => void;
  t: Translate;
}) {
  const shown = pageOf(trophies, page);
  const arrow = (way: 1 | -1) => {
    const to = shown.page + way;
    const off = to < 0 || to >= shown.pages;
    return (
      <button
        type="button"
        className={`rq-trophy-arrow${way > 0 ? ' is-next' : ''}`}
        style={spotStyle(way > 0 ? ARROWS.right : ARROWS.left, ARROWS.y, ARROWS.w, ARROWS.h)}
        aria-label={t(way > 0 ? 'refuge.trophies.next' : 'refuge.trophies.prev')}
        aria-disabled={off}
        onClick={() => {
          if (!off) onPage(to);
        }}
      />
    );
  };

  return (
    <div className="rq-trophies" role="group" aria-label={t('refuge.trophies', { n: trophies.length })}>
      {shown.pages > 1 && arrow(-1)}
      {Array.from({ length: TROPHIES_PER_PAGE }, (_, i) => {
        const trophy = shown.items[i];
        const style = spotStyle(TROPHY.x + i * TROPHY.step, TROPHY.y, TROPHY.size, TROPHY.size);
        if (!trophy) {
          return (
            <span key={i} className="rq-trophy is-empty" style={style}>
              <Plaque />
            </span>
          );
        }
        const name = monsterName(t, trophy.foe);
        return (
          <button
            key={i}
            type="button"
            className="rq-trophy"
            style={style}
            aria-pressed={picked === trophy.id}
            aria-label={name}
            title={name}
            onClick={() => onPick(trophy.id)}
          >
            <Plaque trophy={trophy} />
          </button>
        );
      })}
      {shown.pages > 1 && arrow(1)}
    </div>
  );
}
