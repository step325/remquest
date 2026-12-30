/** Le anteprime piccole: lo stemma con la cornice, il pulsante d'ascolto. */

import { previewSound } from '../lib/audio';
import type { Translate } from '../lib/i18n/index';
import { type Item, itemNameKey } from '../lib/shop';
import { Crest } from './crest';
import { useCrest } from './shop_memory';
import { ItemArt } from './shop_parts';

/** Il tuo stemma, col tuo livello: la cornice si giudica li' attorno */
export function CrestPreview({ id, t }: { id: string; t: Translate }) {
  const { level, prestige } = useCrest();
  return <Crest level={level} prestige={prestige} frame={id} t={t} />;
}

export function SoundPreview({ item, t }: { item: Item; t: Translate }) {
  return (
    <span className="rq-listen">
      <ItemArt item={item} size={64} />
      <button
        type="button"
        className="rq-shelf-reset rq-try"
        aria-label={t('shop.preview.soundAria', { x: t(itemNameKey(item.id)) })}
        onClick={() => void previewSound(item.id)}
      >
        {t('shop.preview.sound')}
      </button>
    </span>
  );
}
