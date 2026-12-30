/** Una casella dello scaffale: disegno, prezzo, a che punto si e'. */

import { type Item, itemNameKey, itemRarity } from '../lib/shop';
import type { StringKey } from '../lib/i18n/index';
import { themeClassById } from '../lib/themes';
import { ItemArt, Price, RarityPips, type ShopProps, TokenPips } from './shop_parts';
import { type Status, standing } from './shop_rules';

const SAY: Record<Status, StringKey> = {
  buy: 'shop.tile.buy',
  short: 'shop.tile.short',
  full: 'shop.tile.full',
  owned: 'shop.tile.owned',
  worn: 'shop.tile.worn',
};

/** Il riquadro del dettaglio e' uno solo, quindi basta un nome fisso */
export const DETAIL_ID = 'rq-ware-detail';

export function ShopTile({
  item,
  shop,
  open,
  onPick,
}: {
  item: Item;
  shop: ShopProps;
  open: boolean;
  onPick: (id: string, tile: HTMLElement) => void;
}) {
  const { t, wallet, tokens, maxTokens } = shop;
  const { status, missing } = standing(item, wallet, tokens, maxTokens);
  const mine = status === 'owned' || status === 'worn';
  const rarity = itemRarity(item.id);
  const wide = item.kind === 'token';
  const name = t(itemNameKey(item.id));
  // La nicchia di un tema indossa il tema: i colori in vetrina sono quelli veri
  const skin = item.kind === 'theme' ? ` px ${themeClassById(item.id)}` : '';

  return (
    <li className={wide ? 'rq-slot is-wide' : 'rq-slot'}>
      <button
        type="button"
        className={`rq-tile is-${status}${wide ? ' is-wide' : ''}`}
        aria-expanded={open}
        aria-controls={open ? DETAIL_ID : undefined}
        title={wide ? undefined : name}
        onClick={(e) => onPick(item.id, e.currentTarget)}
      >
        <span className={`rq-tile-niche${skin}`}>
          <ItemArt item={item} size={44} />
          {item.kind === 'theme' && <span className="rq-tile-stripe" />}
        </span>
        {/* Nelle caselle strette il nome non ci sta: lo dicono il fumetto, il
            dettaglio e, a chi non vede il disegno, questa riga nascosta. */}
        <span className={wide ? 'rq-tile-name' : 'rq-sr'}>
          {name}
          <span className="rq-sr">, </span>
          {wide && <TokenPips tokens={tokens} maxTokens={maxTokens} t={t} />}
          {wide && <span className="rq-sr">, </span>}
        </span>
        <span className="rq-tile-info">
          {rarity && <RarityPips rarity={rarity} t={t} />}
          {!mine && <Price amount={item.price} />}
          {!mine && <span className="rq-sr">, </span>}
          <span className="rq-tile-say">{t(SAY[status], { n: missing })}</span>
        </span>
      </button>
    </li>
  );
}
