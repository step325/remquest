/** Uno scaffale: titolo, voce «di serie», caselle. Gli arredi vanno per punto. */

import { Fragment } from 'react';
import { CATALOG, type Item, wornIn } from '../lib/shop';
import type { Shelf, ShelfGroup, ShelfKind } from './shop_departments';
import { ShopDetail } from './shop_detail';
import type { ShopProps } from './shop_parts';
import { bareItem } from './shop_rules';
import { SpotHead } from './shop_spot';
import { ShopTile } from './shop_tile';

/**
 * Torna al tema di serie, o resta senza compagno.
 *
 * Sta nel titolo e c'e' sempre: chi vuole tornare com'era non deve prima
 * ricordarsi cosa indossa e andarlo a cercare fra ventiquattro caselle.
 */
function ResetButton({ kind, shop }: { kind: Exclude<ShelfKind, 'decor'>; shop: ShopProps }) {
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

/** Conta tutto lo scaffale, anche quello che il filtro sta nascondendo */
function Count({ kind, shop }: { kind: ShelfKind; shop: ShopProps }) {
  const items = CATALOG.filter((i) => i.kind === kind);
  const a = items.filter((i) => shop.wallet.owned.includes(i.id)).length;
  const b = items.length;
  return (
    <span className="rq-shelf-count">
      <span aria-hidden="true">{shop.t('shop.shelfCount', { a, b })}</span>
      <span className="rq-sr">, {shop.t('shop.shelfCountAria', { a, b })}</span>
    </span>
  );
}

export interface Picking {
  picked: string | null;
  onPick: (id: string, tile: HTMLElement) => void;
}

/** Le caselle, col dettaglio subito dopo quella aperta */
export function Wares({
  items,
  labelledBy,
  shop,
  picked,
  onPick,
}: Picking & { items: readonly Item[]; labelledBy: string; shop: ShopProps }) {
  return (
    // Il ruolo scritto: senza pallini, e coi figli in griglia, qualche lettore
    // di schermo smette di annunciarlo come elenco.
    <ul className="rq-shelf-wares" role="list" aria-labelledby={labelledBy}>
      {items.map((item) => (
        <Fragment key={item.id}>
          <ShopTile item={item} shop={shop} open={picked === item.id} onPick={onPick} />
          {picked === item.id && <ShopDetail item={item} shop={shop} />}
        </Fragment>
      ))}
    </ul>
  );
}

function Group({ group, titleId, ...rest }: Picking & {
  group: ShelfGroup;
  titleId: string;
  shop: ShopProps;
}) {
  if (!group.spot) return <Wares items={group.items} labelledBy={titleId} {...rest} />;
  const id = `${titleId}-${group.spot}`;
  return (
    <div className="rq-spot">
      <SpotHead spot={group.spot} id={id} shop={rest.shop} />
      <Wares items={group.items} labelledBy={id} {...rest} />
    </div>
  );
}

export function ShopShelf({
  shelf: { kind, groups },
  shop,
  ...picking
}: Picking & { shelf: Shelf; shop: ShopProps }) {
  const titleId = `rq-shelf-${kind}`;
  return (
    <section className="rq-shelf" aria-labelledby={titleId}>
      <div className="rq-shelf-head">
        <h3 className="rq-shelf-title" id={titleId}>
          {shop.t(`shop.shelf.${kind}`)}
          <Count kind={kind} shop={shop} />
        </h3>
        {/* Per gli arredi «di serie» si decide punto per punto, qui sotto */}
        {kind !== 'decor' && <ResetButton kind={kind} shop={shop} />}
      </div>
      {groups.map((group) => (
        <Group key={group.spot ?? kind} group={group} titleId={titleId} shop={shop} {...picking} />
      ))}
    </section>
  );
}
