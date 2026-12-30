/** Il capofila di ogni punto della stanza: com'era, prima di comprare niente. */

import type { Spot } from '../lib/goods/index';
import { wornIn } from '../lib/shop';
import { ArtSprite } from './art/art_sprite';
import { STARTER_ART } from './art/refuge_starters';
import type { ShopProps } from './shop_parts';
import { bareItem } from './shop_rules';

/**
 * Titolo del gruppo e «di serie» insieme: l'arredo di partenza e' una scelta
 * come le altre, quindi sta in fila con le altre e si clicca allo stesso modo.
 */
export function SpotHead({ spot, id, shop }: { spot: Spot; id: string; shop: ShopProps }) {
  const { t } = shop;
  const bare = wornIn(shop.wallet, `decor:${spot}`) === '';
  const name = t(`shop.spot.${spot}`);
  return (
    <h4 className="rq-spot-head" id={id}>
      <button
        type="button"
        className="rq-spot-bare"
        aria-pressed={bare}
        aria-label={t('shop.spot.bareAria', { x: name })}
        onClick={() => {
          if (!bare) shop.onWear(bareItem({ kind: 'decor', spot }));
        }}
      >
        <span className="rq-tile-niche">
          <ArtSprite art={STARTER_ART[spot]} size={40} />
        </span>
        <span className="rq-spot-label">
          <span className="rq-spot-name">{name}</span>
          <span className="rq-spot-say">{t('shop.spot.bare')}</span>
        </span>
      </button>
    </h4>
  );
}
