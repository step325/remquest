/** Sotto la stanza: punto per punto, cosa c'e' e cosa si puo' mettere. */

import type { Translate } from '../lib/i18n/index';
import { SPOTS, type Spot } from '../lib/goods/decor';
import { goodsFor } from '../lib/refuge';
import { type Item, itemNameKey, wornIn } from '../lib/shop';
import type { Wallet } from '../lib/wallet';
import type { Art } from './art/art';
import { ArtSprite } from './art/art_sprite';
import { DECOR_ITEM_ART } from './art/goods_decor';
import { STARTER_ART } from './art/refuge_starters';
import { TAB_ART } from './art/ui_tabs';
import { DecorThumb } from './decor_thumb';
import { bareItem } from './shop_rules';

function Choice({ art, spot, name, on, onPick }: {
  art: Art;
  spot: Spot;
  name: string;
  on: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      className="rq-choice"
      aria-pressed={on}
      aria-label={name}
      title={name}
      onClick={() => {
        if (!on) onPick();
      }}
    >
      <DecorThumb art={art} spot={spot} size={42} />
    </button>
  );
}

function SpotRow({ spot, wallet, onWear, onShop, t }: { spot: Spot } & Props) {
  const { owned, more } = goodsFor(spot, wallet);
  const worn = wornIn(wallet, `decor:${spot}`);
  const label = t(`shop.spot.${spot}`);
  const starter = t(`refuge.start.${spot}`);
  const current = worn === '' ? starter : t(itemNameKey(worn));

  return (
    <div className="rq-nook" role="group" aria-label={label}>
      <span className="rq-nook-say">
        <span className="rq-nook-name">{label}</span>
        <span className="rq-nook-now" aria-live="polite">{current}</span>
      </span>
      <span className="rq-nook-choices">
        <Choice
          art={STARTER_ART[spot]}
          spot={spot}
          name={starter}
          on={worn === ''}
          onPick={() => onWear(bareItem({ kind: 'decor', spot }))}
        />
        {owned.map((item) => (
          <Choice
            key={item.id}
            art={DECOR_ITEM_ART[item.id] ?? STARTER_ART[spot]}
            spot={spot}
            name={t(itemNameKey(item.id))}
            on={worn === item.id}
            onPick={() => onWear(item)}
          />
        ))}
        {more > 0 && (
          <button
            type="button"
            className="rq-choice is-more"
            aria-label={t('refuge.moreAria', { n: more, spot: label })}
            title={t('refuge.moreAria', { n: more, spot: label })}
            onClick={onShop}
          >
            <ArtSprite art={TAB_ART.emporio} size={22} />
            <span>{t('refuge.more', { n: more })}</span>
          </button>
        )}
      </span>
    </div>
  );
}

interface Props {
  wallet: Wallet;
  onWear: (item: Item) => void;
  /** Porta agli arredi dell'emporio */
  onShop: () => void;
  t: Translate;
}

export function RefugeGoods(props: Props) {
  return (
    <div className="rq-nooks">
      {SPOTS.map((spot) => (
        <SpotRow key={spot} spot={spot} {...props} />
      ))}
    </div>
  );
}
