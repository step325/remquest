/** Quello che vola sopra i combattenti: tagli, schegge, scudo, numeri. */

import type { FxEvent } from '../lib/fx';
import type { Translate } from '../lib/i18n/index';
import type { Art } from './art/art';
import { ArtSprite } from './art/art_sprite';
import { GUARD_ART } from './art/fx';
import { strikeArt } from './art/strikes';
import { HIT_SHARDS, SHARD_FLIGHTS, flight } from './hud_motion';

/** Le sorti possibili di una card, per chi deve reagire */
export type StrikeKind = 'hit' | 'crit' | 'miss';

/** Disegni in fila nello stesso posto: il CSS ne accende uno alla volta */
export function Frames({ arts, className }: { arts: readonly Art[]; className: string }) {
  return (
    <span className={`rq-frames rq-over ${className}`} aria-hidden="true">
      {arts.map((art, i) => (
        <ArtSprite key={i} art={art} className={`rq-frame-${i}`} />
      ))}
    </span>
  );
}

/** Il colpo che arriva sul mostro. `style` e' lo stile comprato, vuoto quello di sempre */
export function StrikeEffects({ kind, style = '' }: { kind: StrikeKind; style?: string }) {
  if (kind === 'miss') {
    return (
      <span className="rq-guard rq-over" aria-hidden="true">
        <ArtSprite art={GUARD_ART} />
      </span>
    );
  }
  const crit = kind === 'crit';
  const { slash, cross, contact, shards, detail } = strikeArt(style);
  const classes = ['rq-strike', 'rq-over', crit ? 'is-crit' : '', style.replace('strike:', 'rq-st-')];
  return (
    <span className={classes.filter(Boolean).join(' ')} aria-hidden="true">
      {!crit && <ArtSprite art={contact} className="rq-contact" />}
      {detail.length > 0 && <Frames arts={detail} className="rq-aftermath" />}
      <Frames arts={crit ? cross : slash} className="rq-slash" />
      {SHARD_FLIGHTS.slice(0, crit ? undefined : HIT_SHARDS).map((path, i) => (
        <span key={i} className="rq-shard" style={flight(path)}>
          <ArtSprite art={shards[i % shards.length]} size={crit ? 16 : 12} />
        </span>
      ))}
    </span>
  );
}

/**
 * Numero di danno che sbalza fuori dal mostro e svanisce.
 *
 * In grande i punti vita tolti, sotto in piccolo gli XP presi: sono due
 * quantita' diverse e un critico raddoppia solo la prima. Mostrarne una sola
 * faceva comparire "CRITICO!" sopra un numero uguale a quello di un colpo
 * normale.
 */
export function DamageNumber({ event, t }: { event: FxEvent; t: Translate }) {
  // Tre corsie a rotazione: i numeri di due card fitte non si coprono
  const lane = `rq-lane-${event.seq % 3}`;

  // Una card dimenticata non toglie punti vita: mostra la serie che si spezza,
  // che e' l'unica cosa che e' successa davvero.
  if (event.kind === 'miss') {
    return <span className={`rq-dmg rq-dmg-miss`}>{t('hud.streakBroken')}</span>;
  }

  const crit = event.kind === 'crit';
  return (
    <span className={`rq-dmg ${lane}${crit ? ' rq-dmg-crit' : ''}`}>
      {crit && <span className="rq-dmg-tag">{t('hud.crit')}</span>}
      <span className="rq-dmg-hit">-{event.damage}</span>
      {event.amount > 0 && <span className="rq-dmg-xp">+{event.amount} XP</span>}
    </span>
  );
}
