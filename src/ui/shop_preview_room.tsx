/** L'arredo: grande, e al suo posto nella tua stanza com'e' adesso. */

import type { CSSProperties } from 'react';
import type { Spot } from '../lib/goods/index';
import { type Item, slotOf } from '../lib/shop';
import type { Wallet } from '../lib/wallet';
import { PLACES, ROOM_H, across, down } from './refuge_layout';
import { RefugeRoom } from './refuge_room';
import { ItemArt, type ShopProps } from './shop_parts';

/** La stanza come sarebbe comprandolo. Il compagno esce: starebbe davanti ai mobili */
function furnished(wallet: Wallet, item: Item): Wallet {
  const slot = slotOf(item);
  return { ...wallet, companion: '', worn: slot ? { ...wallet.worn, [slot]: item.id } : wallet.worn };
}

/** Il riquadro del punto. Il tappeto sta sdraiato: riempie solo il fondo del suo */
function markAt(spot: Spot): CSSProperties {
  const { x, y, size } = PLACES[spot];
  const top = spot === 'rug' ? y + size * 0.55 : y;
  const bottom = Math.min(ROOM_H - 2, y + size);
  return { left: across(x), top: down(top), width: across(size), height: down(bottom - top) };
}

export function RoomPreview({ item, shop: { t, wallet } }: { item: Item; shop: ShopProps }) {
  if (!item.spot) return <ItemArt item={item} size={96} />;
  const label = t('shop.preview.room', { x: t(`shop.spot.${item.spot}`) });
  return (
    <>
      <span className="rq-in-room">
        <RefugeRoom wallet={furnished(wallet, item)} phase="day" stay="roam" mood="idle" label={label}>
          <span className="rq-in-room-mark" style={markAt(item.spot)} />
        </RefugeRoom>
      </span>
      <span className="rq-in-room-item">
        <ItemArt item={item} size={96} />
      </span>
    </>
  );
}
