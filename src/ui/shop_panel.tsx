/**
 * La bottega: insegna col borsellino, gettone alla cassa, poi un reparto per volta.
 *
 * Le caselle tengono solo quello che serve a scegliere — disegno, prezzo, quanto
 * manca — e il resto si apre sotto la riga di quella toccata.
 *
 * Nessuna offerta a tempo e nessuna fretta: la merce resta li' ad aspettare.
 */

import { type KeyboardEvent, useState } from 'react';
import { CATALOG, type Item, itemNameKey, nextUnlock } from '../lib/shop';
import type { Translate } from '../lib/i18n/index';
import type { Wallet } from '../lib/wallet';
import { ArtSprite } from './art/art_sprite';
import { PURSE_ART } from './art/items';
import { ItemArt, Price, type ShopProps } from './shop_parts';
import { reachable, shelvesOf } from './shop_departments';
import { useDepartment } from './shop_memory';
import { neighbour } from './shop_rules';
import { type Picking, ShopShelf, Wares } from './shop_shelf';
import { ReachFilter, ShopSigns } from './shop_signs';
import { usePicked } from './shop_picked';

const CHEAPEST = Math.min(...CATALOG.map((i) => i.price));
const TOKENS = CATALOG.filter((i) => i.kind === 'token');

/** Col filtro acceso puo' non restare niente, per due ragioni opposte */
const emptyKey = (items: readonly Item[], wallet: Wallet) =>
  items.every((i) => wallet.owned.includes(i.id)) ? 'shop.reachAll' : 'shop.reachNone';

/**
 * Il prossimo sblocco.
 *
 * Va anche nel Diario, non solo nell'Emporio: se sta solo in vetrina lo vede
 * chi e' gia' andato a comprare, cioe' chi non ha bisogno di essere invogliato.
 */
export function NextUnlock({ wallet, t }: { wallet: Wallet; t: Translate }) {
  const next = nextUnlock(wallet);
  if (!next) return null;

  return (
    <div className="rq-next">
      <span className="rq-next-art">
        <ItemArt item={next.item} size={48} />
      </span>
      <div className="rq-next-body">
        <span className="px-label">{t('shop.next')}</span>
        <div className="rq-next-top">
          <span className="rq-next-name">{t(itemNameKey(next.item.id))}</span>
          <Price amount={next.item.price} />
        </div>
        <div
          className="px-bar"
          role="progressbar"
          aria-label={t('shop.next')}
          aria-valuenow={next.percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="px-bar-fill px-fill-xp" style={{ width: `${next.percent}%` }} />
        </div>
        <div className="rq-next-note">
          {next.missing === 0
            ? t('shop.nextNow', { n: next.item.price })
            : t('shop.nextMissing', { a: next.missing, b: next.item.price })}
        </div>
      </div>
    </div>
  );
}

/** Tenda, insegna e borsellino */
function ShopFront({ wallet, t }: { wallet: Wallet; t: Translate }) {
  const coins = wallet.coins.toLocaleString();
  return (
    <div className="rq-front">
      <div className="rq-awning" aria-hidden="true" />
      <div className="rq-sign">
        <span className="rq-sign-name">{t('shop.sign')}</span>
        <span className="rq-purse">
          <ArtSprite art={PURSE_ART} size={40} />
          <span>
            <span className="px-label">{t('shop.purse')}</span>
            <span className="rq-purse-coins" role="status">{t('shop.coins', { n: coins })}</span>
          </span>
        </span>
      </div>
      {wallet.coins < CHEAPEST && <p className="rq-front-note">{t('shop.earnHint')}</p>}
    </div>
  );
}

/** Il gettone sta alla cassa: serve a chi ha fretta, non va cercato in un reparto */
function Counter({ shop, ...picking }: Picking & { shop: ShopProps }) {
  return (
    <section className="rq-counter" aria-labelledby="rq-counter-title">
      <h3 className="rq-sr" id="rq-counter-title">{shop.t('shop.shelf.token')}</h3>
      <Wares items={TOKENS} labelledBy="rq-counter-title" shop={shop} {...picking} />
    </section>
  );
}

/** Le frecce saltano di casella in casella: a colpi di Tab sarebbero trenta */
function onArrow(e: KeyboardEvent<HTMLDivElement>) {
  const tiles = [...e.currentTarget.querySelectorAll<HTMLElement>('.rq-tile')];
  const from = tiles.indexOf(e.target as HTMLElement);
  if (from < 0) return;
  const spots = tiles.map((tile) => tile.getBoundingClientRect());
  const to = neighbour(spots, from, e.key);
  if (to === null) return;
  e.preventDefault(); // senza, la freccia farebbe anche scorrere il pannello
  tiles[to].focus();
}

export function ShopPanel(shop: ShopProps) {
  const { t, wallet } = shop;
  const [department, setDepartment] = useDepartment();
  const [reachOnly, setReachOnly] = useState(false);
  // Le caselle toccate da quando il filtro e' acceso: restano anche comprate
  const [kept, setKept] = useState<readonly string[]>([]);
  const { picked, onPick, close } = usePicked((id) => setKept([...kept, id]));

  const shelves = shelvesOf(department);
  const all = shelves.flatMap((s) => s.groups.flatMap((g) => g.items));
  const near = reachable(all, wallet, []);
  const shown = reachOnly ? shelvesOf(department, reachable(all, wallet, kept)) : shelves;
  const picking = { picked, onPick };

  const change = (apply: () => void) => () => {
    close();
    setKept([]);
    apply();
  };

  return (
    <div className="rq-shop" onKeyDown={onArrow}>
      <ShopFront wallet={wallet} t={t} />
      <Counter shop={shop} {...picking} />
      <ShopSigns active={department} onPick={(id) => change(() => setDepartment(id))()} t={t} />
      <ReachFilter
        active={department}
        on={reachOnly}
        count={near.length}
        onToggle={change(() => setReachOnly(!reachOnly))}
        t={t}
      />
      {shown.map((shelf) => (
        <ShopShelf key={shelf.kind} shelf={shelf} shop={shop} {...picking} />
      ))}
      {shown.length === 0 && <p className="rq-reach-none">{t(emptyKey(all, wallet))}</p>}
    </div>
  );
}
