/** Lo stemma: lo scudo col livello, i fregi del prestigio, la cornice comprata. */

import type { Translate } from '../lib/i18n/index';
import type { Prestige } from '../lib/prestige';
import { ArtSprite } from './art/art_sprite';
import { frameArt } from './art/goods_frames';
import { CREST_ART } from './art/ui_crest';

export function Crest({ level, prestige, frame, t }: {
  level: number;
  prestige: Prestige;
  /** La cornice; vuota, nessuna */
  frame: string;
  t: Translate;
}) {
  const border = frameArt(frame);
  return (
    <span
      className={`rq-crest${border ? ' is-framed' : ''}`}
      role="img"
      aria-label={t('panel.level', { n: level })}
    >
      {border && <ArtSprite className="rq-crest-frame" art={border} size={104} />}
      <ArtSprite className="rq-crest-art" art={CREST_ART[prestige.rank]} size={92} />
      <span className={`rq-crest-number${level > 99 ? ' is-long' : ''}`} aria-hidden="true">
        {level}
      </span>
    </span>
  );
}
