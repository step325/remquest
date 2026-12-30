/**
 * La bottega: insegna col borsellino, poi scaffali di caselle.
 *
 * Trentatre' articoli con la loro descrizione facevano un rotolo di quattromila
 * pixel. Le caselle tengono solo quello che serve a scegliere — disegno, prezzo,
 * quanto manca — e il resto si apre sotto la riga di quella toccata.
 *
 * Nessuna offerta a tempo e nessuna fretta: la merce resta li' ad aspettare.
 */

import { type KeyboardEvent, useLayoutEffect, useRef, useState } from 'react';
import { CATALOG, itemNameKey, nextUnlock } from '../lib/shop';
import type { Translate } from '../lib/i18n/index';
import type { Wallet } from '../lib/wallet';
import { ArtSprite } from './art/art_sprite';
import { PURSE_ART } from './art/items';
import { ItemArt, Price, type ShopProps } from './shop_parts';
import { SHELVES, neighbour } from './shop_rules';
import { ShopShelf } from './shop_shelf';
import { DETAIL_ID } from './shop_tile';

const CHEAPEST = Math.min(...CATALOG.map((i) => i.price));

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
      <p className="rq-front-note">{t(wallet.coins < CHEAPEST ? 'shop.earnHint' : 'shop.hint')}</p>
    </div>
  );
}

/** Le frecce saltano di casella in casella: a colpi di Tab sarebbero trentatre' */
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
  const [picked, setPicked] = useState<string | null>(null);
  const touched = useRef<{ tile: HTMLElement; top: number } | null>(null);

  const onPick = (id: string, tile: HTMLElement) => {
    touched.current = { tile, top: tile.getBoundingClientRect().top };
    setPicked(picked === id ? null : id);
  };

  // Il dettaglio che si chiude piu' in alto si porta via la sua altezza: la
  // casella appena toccata deve restare sotto il dito.
  useLayoutEffect(() => {
    const last = touched.current;
    if (!last) return;
    touched.current = null;
    const box = last.tile.closest('.rq-scroll');
    if (box) box.scrollTop += last.tile.getBoundingClientRect().top - last.top;
    document.getElementById(DETAIL_ID)?.scrollIntoView({ block: 'nearest' });
  }, [picked]);

  return (
    // Niente "prossimo sblocco" qui: in vetrina i prezzi ci sono gia' tutti, e
    // ripetere il piu' vicino sopra lo scaffale che lo contiene non aggiunge
    // niente. Nel Diario invece serve, perche' li' il negozio non si vede.
    <div className="rq-shop" onKeyDown={onArrow}>
      <ShopFront wallet={wallet} t={t} />
      {SHELVES.map((shelf) => (
        <ShopShelf key={shelf.kind} shelf={shelf} shop={shop} picked={picked} onPick={onPick} />
      ))}
    </div>
  );
}
