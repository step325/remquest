/** I pezzi piccoli della bottega: disegno, prezzo, rarita', assaggio di un tema. */

import type { Translate } from '../lib/i18n/index';
import type { Item } from '../lib/shop';
import { RARITIES, type Rarity } from '../lib/theme_catalog';
import type { Wallet } from '../lib/wallet';
import { ArtSprite } from './art/art_sprite';
import { COIN_ART } from './art/coin';
import { ITEM_ART } from './art/items';
import { DecorThumb } from './decor_thumb';
import { Companion } from './hud';

export interface ShopProps {
  t: Translate;
  wallet: Wallet;
  tokens: number;
  maxTokens: number;
  onBuy: (id: string) => void;
  onWear: (item: Item) => void;
}

/**
 * L'articolo esposto.
 *
 * Il compagno si muove anche in vetrina: fermo sembra un adesivo, e non si
 * capisce che una volta comprato vive.
 */
export function ItemArt({
  item,
  size,
  worn = false,
}: {
  item: Item;
  /** Lato in pixel */
  size: number;
  worn?: boolean;
}) {
  if (item.kind === 'companion') {
    return <Companion id={item.id} hitSeq={0} mood={worn ? 'happy' : 'idle'} scale={size / 16} />;
  }
  const figure = ITEM_ART[item.id];
  return figure ? <DecorThumb art={figure} spot={item.spot} size={size} /> : null;
}

export function Price({ amount, coin = 14 }: { amount: number; coin?: number }) {
  return (
    <span className="rq-price">
      <ArtSprite art={COIN_ART} size={coin} />
      {amount.toLocaleString()}
    </span>
  );
}

/** Nella casella solo i rombi pieni: il resto della scala si vede nel dettaglio */
export function RarityPips({ rarity, t }: { rarity: Rarity; t: Translate }) {
  return (
    <span className={`rq-tile-gems is-${rarity}`}>
      {RARITIES.slice(0, RARITIES.indexOf(rarity) + 1).map((r) => (
        <span key={r} className="rq-rarity-gem is-full" />
      ))}
      <span className="rq-sr">{t(`shop.rarity.${rarity}`)}, </span>
    </span>
  );
}

/** La rarita' si conta e si legge: i rombi pieni e la parola, il colore in piu' */
export function RarityMark({ rarity, t }: { rarity: Rarity; t: Translate }) {
  const rank = RARITIES.indexOf(rarity);
  return (
    <span className={`rq-rarity is-${rarity}`}>
      <span className="rq-rarity-gems" aria-hidden="true">
        {RARITIES.map((r, i) => (
          <span key={r} className={`rq-rarity-gem${i <= rank ? ' is-full' : ''}`} />
        ))}
      </span>
      {t(`shop.rarity.${rarity}`)}
    </span>
  );
}

/** Quanti gettoni si hanno gia' in tasca: decide se comprarne un altro */
export function TokenPips({ tokens, maxTokens, t }: Pick<ShopProps, 'tokens' | 'maxTokens' | 't'>) {
  return (
    <span className="rq-pips">
      {Array.from({ length: maxTokens }, (_, i) => (
        <span key={i} className={`rq-pip${i < tokens ? ' is-full' : ''}`} aria-hidden="true" />
      ))}
      <span className="rq-pips-say" aria-hidden="true">
        {t('shop.shelfCount', { a: tokens, b: maxTokens })}
      </span>
      <span className="rq-sr">{t('shop.shelfCountAria', { a: tokens, b: maxTokens })}</span>
    </span>
  );
}

/**
 * Una finestrella del pannello, con i colori del tema in vendita.
 *
 * Usa le stesse variabili del pannello vero: la nicchia che la contiene porta
 * la classe del tema, quindi l'assaggio non puo' mentire ne' restare indietro.
 */
export function ThemeWindow() {
  return (
    <span className="rq-swatch" aria-hidden="true">
      <span className="rq-swatch-text">Aa</span>
      <span className="rq-swatch-bar px-fill-level" />
      <span className="rq-swatch-bar px-fill-hp" />
      <span className="rq-swatch-bar px-fill-xp" />
      <span className="rq-swatch-bar px-fill-done" />
    </span>
  );
}
