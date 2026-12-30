/** Barre e distintivi della striscia: vita, livello, combo, serie di giorni. */

import type { CSSProperties } from 'react';
import { comboTier } from '../lib/fx';
import { ArtSprite } from './art/art_sprite';
import { COMBO_ARTS } from './art/fx';
import { FLAME_ART } from './art/props';

/** Fotogrammi della fiamma: lo sfasamento negativo ne lascia acceso uno solo */
const FLAME_LOOP_S = 0.96;

export function Meter({
  label,
  value,
  percent,
  tone,
}: {
  label: string;
  value: string;
  percent: number;
  tone: 'hp' | 'xp' | 'done';
}) {
  const clamped = Math.min(100, Math.max(0, percent));
  const level: CSSProperties = { transform: `scaleX(${clamped / 100})` };
  return (
    <div className={`rq-meter is-${tone}`}>
      <span className="px-label">{label}</span>
      <span className="px-value">{value}</span>
      <div
        className="rq-gauge"
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* La scia resta indietro un istante: e' lei a far vedere quanto ha
            tolto il colpo, che in una barra lunga altrimenti non si nota. */}
        <span className="rq-gauge-trail" style={level} />
        <span className="rq-gauge-fill" style={level} />
      </div>
    </div>
  );
}

/** Colpi consecutivi: sotto la soglia non si mostra niente */
export function ComboBadge({ combo }: { combo: number }) {
  const tier = comboTier(combo);
  if (tier === 0) return null;
  return (
    // Due key: il grado nuovo entra in scena, il numero nuovo da' un colpetto
    <span key={tier} className={`rq-combo rq-combo-${tier}`}>
      <ArtSprite art={COMBO_ARTS[tier - 1]} size={24} className="rq-combo-bolt" />
      <span key={combo} className="rq-combo-count">
        {combo}x
      </span>
    </span>
  );
}

/** La fiamma viva: quattro disegni sovrapposti che si danno il cambio in CSS */
export function Flame({ size }: { size: number }) {
  return (
    <span className="rq-flame" style={{ width: size, height: size }} aria-hidden="true">
      {FLAME_ART.map((frame, i) => (
        <span
          key={i}
          className="rq-flame-frame"
          style={{ animationDelay: `${-FLAME_LOOP_S * (1 - i / FLAME_ART.length)}s` }}
        >
          <ArtSprite art={frame} size={size} />
        </span>
      ))}
    </span>
  );
}

export function StreakBadge({
  days,
  title,
  lit = false,
}: {
  days: number;
  title?: string;
  /** La serie e' appena cresciuta: la fiamma divampa */
  lit?: boolean;
}) {
  if (days <= 0) return null;
  return (
    <span className={`rq-streak${lit ? ' is-lit' : ''}`} title={title}>
      <Flame size={28} />
      <span className="px-value">{days}</span>
    </span>
  );
}
