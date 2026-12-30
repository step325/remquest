/** Uno scaffale: titolo, voce «di serie», caselle divise per rarita'. */

import { Fragment } from 'react';
import type { GearKind } from '../lib/goods/index';
import { wornIn } from '../lib/shop';
import { ShopDetail } from './shop_detail';
import { RarityMark, type ShopProps } from './shop_parts';
import { type Shelf, type ShelfGroup, bareItem } from './shop_rules';
import { ShopTile } from './shop_tile';

/**
 * Torna al tema di serie, o resta senza compagno.
 *
 * Sta nel titolo e c'e' sempre: chi vuole tornare com'era non deve prima
 * ricordarsi cosa indossa e andarlo a cercare fra ventiquattro caselle.
 */
function ResetButton({ kind, shop }: { kind: 'theme' | 'companion' | GearKind; shop: ShopProps }) {
  const bare = wornIn(shop.wallet, kind) === '';
  return (
    <button
      type="button"
      className="rq-shelf-reset"
      aria-pressed={bare}
      aria-label={shop.t(`shop.reset.${kind}Aria`)}
      onClick={() => {
        if (!bare) shop.onWear(bareItem({ kind }));
      }}
    >
      {shop.t(`shop.reset.${kind}`)}
    </button>
  );
}

function Count({ items, shop }: { items: ShelfGroup['items']; shop: ShopProps }) {
  const a = items.filter((i) => shop.wallet.owned.includes(i.id)).length;
  const b = items.length;
  return (
    <span className="rq-shelf-count">
      <span aria-hidden="true">{shop.t('shop.shelfCount', { a, b })}</span>
      <span className="rq-sr">, {shop.t('shop.shelfCountAria', { a, b })}</span>
    </span>
  );
}

export function ShopShelf({
  shelf: { kind, groups },
  shop,
  picked,
  onPick,
}: {
  shelf: Shelf;
  shop: ShopProps;
  picked: string | null;
  onPick: (id: string, tile: HTMLElement) => void;
}) {
  const titleId = `rq-shelf-${kind}`;
  return (
    <section className="rq-shelf" aria-labelledby={titleId}>
      <div className="rq-shelf-head">
        <h3 className="rq-shelf-title" id={titleId}>
          {shop.t(`shop.shelf.${kind}`)}
          {/* Il gettone si consuma: contarlo fra le cose possedute non ha senso */}
          {kind !== 'token' && <Count items={groups.flatMap((g) => g.items)} shop={shop} />}
        </h3>
        {kind !== 'token' && kind !== 'decor' && <ResetButton kind={kind} shop={shop} />}
      </div>
      {groups.map(({ rarity, items }) => (
        <Fragment key={rarity ?? kind}>
          {rarity && (
            <h4 className="rq-shelf-rarity" id={`${titleId}-${rarity}`}>
              <RarityMark rarity={rarity} t={shop.t} />
              <Count items={items} shop={shop} />
            </h4>
          )}
          <ul className="rq-shelf-wares" aria-labelledby={rarity ? `${titleId}-${rarity}` : titleId}>
            {items.map((item) => (
              <Fragment key={item.id}>
                <ShopTile item={item} shop={shop} open={picked === item.id} onPick={onPick} />
                {picked === item.id && <ShopDetail item={item} shop={shop} />}
              </Fragment>
            ))}
          </ul>
        </Fragment>
      ))}
    </section>
  );
}
