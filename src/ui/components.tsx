/** I pezzi comuni a tutte le schede del pannello. */

import type { ReactNode } from 'react';
import type { Art } from './art/art';
import { ArtSprite } from './art/art_sprite';

export type Tone = 'level' | 'boss' | 'done' | 'xp';

/** Le barre del pannello usano le stesse primitive dell'HUD della coda */
const FILL: Record<Tone, string> = {
  level: 'px-fill-level',
  boss: 'px-fill-hp',
  done: 'px-fill-done',
  xp: 'px-fill-xp',
};

export function Section({
  title,
  aside,
  children,
}: {
  title: string;
  /** Il conto che sta a destra del titolo */
  aside?: string;
  children: ReactNode;
}) {
  return (
    <section className="rq-section">
      <h2 className="rq-section-title">
        {title}
        {aside && <span className="rq-section-aside">{aside}</span>}
      </h2>
      {children}
    </section>
  );
}

export function Bar({
  percent,
  tone,
  label,
  size = 'big',
}: {
  percent: number;
  tone: Tone;
  /** Che cosa misura, per chi non la vede */
  label: string;
  size?: 'big' | 'small';
}) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div
      className={`px-bar rq-bar is-${size}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`px-bar-fill ${FILL[tone]}`} style={{ width: `${clamped}%` }} />
    </div>
  );
}

/** Quando non c'e' niente da mostrare: una figura e il motivo */
export function Empty({ art, children }: { art: Art; children: ReactNode }) {
  return (
    <div className="rq-empty">
      <ArtSprite art={art} size={40} />
      <p>{children}</p>
    </div>
  );
}
