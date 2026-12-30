/** Le insegne dei reparti, appese alla trave sotto la tenda, e il filtro. */

import type { Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { SIGNS_A } from './art/shop_signs_a';
import { SIGNS_B } from './art/shop_signs_b';
import { SIGNS_C } from './art/shop_signs_c';
import { DEPARTMENTS, type DepartmentId, shelvesOf } from './shop_departments';

const SIGN_ART = { ...SIGNS_A, ...SIGNS_B, ...SIGNS_C };

/** Un reparto senza merce non ha insegna: aprirlo su niente sembra un guasto */
const OPEN = DEPARTMENTS.filter((d) => shelvesOf(d.id).length > 0);

export function ShopSigns({
  active,
  onPick,
  t,
}: {
  active: DepartmentId;
  onPick: (id: DepartmentId) => void;
  t: Translate;
}) {
  return (
    <nav className="rq-signs" aria-label={t('shop.dept.aria')}>
      {OPEN.map(({ id }) => (
        <button
          key={id}
          type="button"
          className={`rq-hang${id === active ? ' is-active' : ''}`}
          aria-current={id === active ? 'true' : undefined}
          onClick={() => onPick(id)}
        >
          <ArtSprite art={SIGN_ART[id]} size={44} />
          <span className="rq-hang-name">{t(`shop.dept.${id}`)}</span>
        </button>
      ))}
    </nav>
  );
}

/** Una riga sola: a cosa serve il reparto, e la spunta per vedere solo il comprabile */
export function ReachFilter({
  active,
  on,
  count,
  onToggle,
  t,
}: {
  active: DepartmentId;
  on: boolean;
  /** Quanti articoli del reparto ci si puo' permettere adesso */
  count: number;
  onToggle: () => void;
  t: Translate;
}) {
  return (
    <div className="rq-reach">
      <span className="rq-reach-note">{t(`shop.dept.${active}Note`)}</span>
      <button
        type="button"
        className="rq-shelf-reset"
        aria-pressed={on}
        aria-label={t('shop.reachAria', { n: count })}
        onClick={onToggle}
      >
        {t('shop.reach', { n: count })}
      </button>
    </div>
  );
}
