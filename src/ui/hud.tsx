/**
 * Pezzi dell'HUD della coda. Gli stili stanno in src/styles/hud_*.css.
 *
 * Qui c'e' il compagno, che vive anche nel pannello e nell'emporio; il resto
 * sta nei file accanto e passa di qui per chi importa.
 */

import type { Mood } from '../lib/mood';
import { ArtSprite } from './art/art_sprite';
import { CHEER_ART, ZZZ_ART } from './art/companions';
import { HAT_PARTS, dressedArt } from './art/hats_worn';
import type { StrikeKind } from './hud_effects';
import { petFloats } from './hud_motion';

export { ComboBadge, Flame, Meter, StreakBadge } from './hud_badges';
export { BossFigure } from './hud_boss';
export { DamageNumber } from './hud_effects';

/**
 * Il compagno che sta accanto a te.
 *
 * Non fa niente al gioco: respira e, quando colpisci, si carica e scatta. Lo
 * scatto riusa lo stesso `hitSeq` che fa rinculare il boss — il compagno
 * attacca, il mostro incassa — ed e' il dettaglio che lo rende vivo invece che
 * un adesivo appiccicato in un angolo.
 */
export function Companion({
  id,
  hitSeq,
  mood,
  title,
  atChest = false,
  scale = 2,
  strike = 'hit',
  hat = '',
}: {
  id: string;
  hitSeq: number;
  mood: Mood;
  title?: string;
  /**
   * Il boss e' caduto e al suo posto c'e' lo scrigno.
   *
   * Un compagno che si smaterializza nel momento migliore della giornata e' il
   * contrario di uno che ti tiene compagnia: cosi' ci saltella incontro, e la
   * vittoria e' di tutti e due.
   */
  atChest?: boolean;
  /** Lato in multipli di 16 px */
  scale?: number;
  /** Com'e' andata l'ultima card */
  strike?: StrikeKind;
  /** L'accessorio che porta; vuoto, nessuno */
  hat?: string;
}) {
  const figure = dressedArt(id, mood, hat);
  if (!figure) return null;
  const size = scale * 16;
  const state = `is-${mood}${atChest ? ' is-at-chest' : ''}${petFloats(id) ? ' is-floating' : ''}${Object.hasOwn(HAT_PARTS, hat) ? ' has-hat' : ''}`;

  return (
    <span className={`rq-pet-wrap ${state}`} title={title}>
      <span className="rq-pet-walk">
        <span className="rq-shadow" />
        <span className="rq-pet-idle">
          <span key={hitSeq} className={`rq-pet${hitSeq > 0 ? ` is-${strike}` : ''}`}>
            {hitSeq > 0 && strike === 'crit' && (
              <span className="rq-pet-echo rq-over" aria-hidden="true">
                <ArtSprite art={figure} tint="var(--px-flame)" />
              </span>
            )}
            <ArtSprite className="rq-figure-pet" art={figure} size={size} />
          </span>
        </span>
        {mood === 'asleep' && (
          <span className="rq-pet-zzz" aria-hidden="true">
            <ArtSprite art={ZZZ_ART} size={size * 0.4} />
          </span>
        )}
        {mood === 'happy' && (
          <span className="rq-pet-cheer" aria-hidden="true">
            <ArtSprite art={CHEER_ART} size={size * 0.4} />
          </span>
        )}
      </span>
    </span>
  );
}
