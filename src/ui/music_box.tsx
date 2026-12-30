/** Il lettore disegnato: copertina, nome, pulsanti. Non sa da dove arriva il suono. */

import type { Translate } from '../lib/i18n/index';
import { TRACKS } from '../lib/music/index';
import { type JukeState, VOLUMES } from '../lib/music/jukebox';
import { itemNameKey } from '../lib/shop';
import { ArtSprite } from './art/art_sprite';
import { MUSIC_ITEM_ART } from './art/goods_music';
import { SIGNS_C } from './art/shop_signs_c';

/** I simboli dei pulsanti, su una griglia di dieci: quelli del font sono storti */
const ICONS = {
  play: 'M2 0h2v1h2v1h2v2h1v2H8v2H6v1H4v1H2z',
  pause: 'M1 0h3v10H1zM6 0h3v10H6z',
  next: 'M0 0h2v2h2v2h2v2H4v2H2v2H0zM7 0h2v10H7z',
  minus: 'M1 4h8v2H1z',
  plus: 'M4 1h2v3h3v2H6v3H4V6H1V4h3z',
} as const;

function Key({ icon, label, onClick, off = false, main = false }: {
  icon: keyof typeof ICONS;
  label: string;
  onClick: () => void;
  off?: boolean;
  main?: boolean;
}) {
  return (
    <button
      type="button"
      className={`rq-juke-key${main ? ' is-main' : ''}`}
      title={label}
      aria-label={label}
      aria-disabled={off}
      onClick={() => { if (!off) onClick(); }}
    >
      <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true" focusable="false">
        <path d={ICONS[icon]} />
      </svg>
    </button>
  );
}

/** Sotto il nome: cosa sta succedendo, o che cos'e' */
function caption(t: Translate, track: string, state: JukeState): string {
  const sheet = TRACKS[track];
  if (!sheet) return t('music.empty');
  if (state === 'loading') return t('music.loading');
  return sheet.focus ? t(`music.${sheet.focus.kind}`, { n: sheet.focus.hz }) : t(`music.${sheet.genre}`);
}

export interface MusicBoxProps {
  t: Translate;
  /** Il brano sul piatto; vuoto se non se ne ha nessuno */
  track: string;
  state: JukeState;
  volume: number;
  onPlay: () => void;
  onStop: () => void;
  onNext: () => void;
  /** Quanti brani si hanno: con uno solo non c'e' un successivo */
  owned: number;
  onVolume: (step: number) => void;
}

export function MusicBox({ t, track, state, volume, owned, ...on }: MusicBoxProps) {
  const name = track ? t(itemNameKey(track)) : t('music.name');
  const busy = state !== 'stopped';
  return (
    <div className="rq-juke">
      <span className={`rq-juke-cover is-${state}`}>
        <ArtSprite art={MUSIC_ITEM_ART[track] ?? SIGNS_C.musica} size={56} />
      </span>
      <div className="rq-juke-text">
        <strong>{name}</strong>
        <span aria-live="polite">{caption(t, track, state)}</span>
      </div>
      <div className="rq-juke-keys">
        <Key
          main
          icon={busy ? 'pause' : 'play'}
          label={busy ? t('music.pause') : t('music.play', { x: name })}
          off={!track}
          onClick={busy ? on.onStop : on.onPlay}
        />
        <Key icon="next" label={t('music.next')} off={owned < 2} onClick={on.onNext} />
        <Key icon="minus" label={t('music.softer')} off={volume === 0} onClick={() => on.onVolume(volume - 1)} />
        <span className="rq-juke-volume" aria-hidden="true">
          {VOLUMES.map((level, step) => <i key={level} className={step <= volume ? 'is-on' : ''} />)}
        </span>
        <Key
          icon="plus"
          label={t('music.louder')}
          off={volume === VOLUMES.length - 1}
          onClick={() => on.onVolume(volume + 1)}
        />
      </div>
    </div>
  );
}
