/** La finestrella sul campo: fondale, compagno e mostro, com'e' nella striscia. */

import { useState } from 'react';
import type { Monster } from '../lib/bestiary';
import { CATALOG } from '../lib/shop';
import { BossFigure, Companion } from './hud';
import { HudBackdrop } from './hud_backdrop';
import type { StrikeKind } from './hud_effects';
import type { ShopProps } from './shop_parts';

/** Quanti mostri comuni si alternano in vetrina */
const SPARRING = 8;

/** Ogni articolo ha il suo avversario, sempre lo stesso */
function opponent(id: string): Monster {
  const place = CATALOG.findIndex((i) => i.id === id);
  return { tier: 'common', index: Math.max(0, place) % SPARRING };
}

function Stage({ scene, foe, shop, hit = { seq: 0, kind: 'hit' }, style = '' }: {
  scene: string;
  foe: Monster;
  shop: ShopProps;
  hit?: { seq: number; kind: StrikeKind };
  /** Lo stile di colpo in prova */
  style?: string;
}) {
  const { companion, worn } = shop.wallet;
  return (
    <span className={`rq-stage${companion ? ' has-pet' : ''}`} aria-hidden="true">
      <HudBackdrop scene={scene} />
      <span className="rq-stage-floor">
        {companion !== '' && (
          <Companion
            id={companion}
            hat={worn.hat ?? ''}
            hitSeq={hit.seq}
            strike={hit.kind}
            mood="idle"
            scale={4}
          />
        )}
        <BossFigure
          monster={foe}
          defeated={false}
          hitSeq={hit.seq}
          strike={hit.kind}
          strikeStyle={style}
          scale={5}
        />
      </span>
    </span>
  );
}

export const StagePreview = ({ scene, shop }: { scene: string; shop: ShopProps }) => (
  <Stage scene={scene} foe={opponent(scene)} shop={shop} />
);

/**
 * Il colpo parte una volta aprendo il dettaglio, poi solo a richiesta: uno
 * normale e uno critico a turno, perche' lo stile cambia tutti e due.
 */
export function StrikePreview({ id, shop }: { id: string; shop: ShopProps }) {
  const [seq, setSeq] = useState(1);
  const { t, wallet } = shop;
  return (
    <>
      <Stage
        scene={wallet.worn.scene ?? ''}
        foe={opponent(id)}
        shop={shop}
        hit={{ seq, kind: seq % 2 === 0 ? 'crit' : 'hit' }}
        style={id}
      />
      <button
        type="button"
        className="rq-shelf-reset rq-try"
        aria-label={t('shop.preview.strikeAria')}
        onClick={() => setSeq(seq + 1)}
      >
        {t('shop.preview.strike')}
      </button>
    </>
  );
}
