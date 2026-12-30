/** La storia di una creatura, una pagina per volta: le prossime si aprono battendola. */

import { useState } from 'react';
import type { Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { LOCK_ART } from './art/ui_lock';
import type { LorePage } from './bestiary_state';

export function BestiaryLore({ pages, t }: { pages: readonly LorePage[]; t: Translate }) {
  // Si apre sull'ultima conquistata: e' quella nuova, le altre si sono gia' lette
  const [at, setAt] = useState(() => Math.max(0, pages.filter((p) => p.open).length - 1));
  const page = pages[at] ?? pages[0];
  if (!page) return null;

  return (
    <div className="rq-lore" role="group" aria-label={t('bestiary.lore')}>
      <div className="rq-lore-tabs">
        {pages.map((p, i) => (
          <button
            key={p.n}
            className={`rq-lore-tab${p.open ? '' : ' is-locked'}`}
            type="button"
            aria-pressed={p === page}
            aria-label={t(p.open ? 'bestiary.lorePage' : 'bestiary.lorePageLocked', { n: p.n })}
            onClick={() => setAt(i)}
          >
            {p.open ? p.n : <ArtSprite art={LOCK_ART} size={18} />}
          </button>
        ))}
      </div>
      <p className={`rq-lore-text${page.open ? '' : ' is-locked'}`} aria-live="polite">
        {page.open ? page.text : t('bestiary.loreLocked', { n: page.n })}
      </p>
    </div>
  );
}
