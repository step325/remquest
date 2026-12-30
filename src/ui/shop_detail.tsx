/** L'articolo scelto, visto da vicino: si apre sotto la riga della sua casella. */

import { type Item, itemDescKey, itemNameKey, itemRarity } from '../lib/shop';
import { Price, RarityMark, type ShopProps } from './shop_parts';
import { ItemPreview, previewSkin } from './shop_preview';
import { isWidePreview } from './shop_preview_kind';
import { type Standing, press, standing } from './shop_rules';
import { DETAIL_ID } from './shop_tile';

/** Cosa dice il pulsante, a schermo e a chi lo ascolta */
function wording({ t }: ShopProps, item: Item, { status, missing: n }: Standing): [string, string?] {
  const x = t(itemNameKey(item.id));
  switch (status) {
    case 'buy':
      return [t('shop.buy'), t('shop.buyAria', { x, n: item.price })];
    case 'short':
      return [t('shop.missing', { n }), t('shop.missingAria', { x, n })];
    case 'owned':
      return [t('shop.wear'), t('shop.wearAria', { x })];
    case 'worn':
      return [t('shop.takeOff'), t('shop.takeOffAria', { x })];
    case 'full':
      return [t('shop.full')];
  }
}

/**
 * Un pulsante solo che cambia mestiere: compra, indossa, toglie.
 *
 * Resta lo stesso nodo e non usa `disabled`: comprando dalla tastiera il fuoco
 * deve restare qui, dove subito dopo c'e' la cosa da fare.
 */
function ActionButton({ item, shop }: { item: Item; shop: ShopProps }) {
  const now = standing(item, shop.wallet, shop.tokens, shop.maxTokens);
  const gesture = press(item, now);
  const [label, aria] = wording(shop, item, now);

  const onClick = () => {
    if (gesture?.kind === 'buy') shop.onBuy(gesture.id);
    if (gesture?.kind === 'wear') shop.onWear(gesture.item);
  };

  return (
    <button
      type="button"
      className={`rq-ware-button is-${now.status}`}
      aria-disabled={gesture === null}
      aria-label={aria}
      onClick={onClick}
    >
      {/* Il fondo si riempie quanto il borsellino: la distanza si vede */}
      {now.status === 'short' && (
        <span
          className="rq-ware-near"
          style={{ width: `${Math.floor((shop.wallet.coins / item.price) * 100)}%` }}
        />
      )}
      <span className="rq-ware-say">{label}</span>
    </button>
  );
}

export function ShopDetail({ item, shop }: { item: Item; shop: ShopProps }) {
  const { t, wallet, tokens, maxTokens } = shop;
  const worn = standing(item, wallet, tokens, maxTokens).status === 'worn';
  const rarity = itemRarity(item.id);
  const wide = isWidePreview(item.kind);
  const niche = `rq-detail-niche is-${item.kind}${worn && !wide ? ' is-worn' : ''}`;

  return (
    <li id={DETAIL_ID} className={`rq-detail${wide ? ' is-wide' : ''}`}>
      <div className={`${niche}${previewSkin({ item })}`}>
        <ItemPreview item={item} worn={worn} shop={shop} />
      </div>
      <div className="rq-detail-label">
        <strong className="rq-detail-name">{t(itemNameKey(item.id))}</strong>
        <span className="rq-detail-facts">
          {rarity && <RarityMark rarity={rarity} t={t} />}
          <Price amount={item.price} />
        </span>
        <p className="rq-detail-desc">{t(itemDescKey(item.id))}</p>
      </div>
      <ActionButton item={item} shop={shop} />
    </li>
  );
}
