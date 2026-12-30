/** L'assaggio di un brano in vetrina: si ascolta prima di comprare. */

import { AppEvents, useAPIEventListener, usePlugin } from '@remnote/plugin-sdk';
import { useEffect, useState } from 'react';
import type { Translate } from '../lib/i18n/index';
import { DEFAULT_VOLUME, type JukeState, Jukebox } from '../lib/music/jukebox';
import { MUSIC_HUSH, boxOf, heard, say } from '../lib/panel_link';
import { type Item, itemNameKey } from '../lib/shop';
import { ItemArt } from './shop_parts';

/** Basta a sentire se piace; oltre, tanto vale comprarlo */
const SAMPLE_MS = 30_000;

export function MusicPreview({ item, t }: { item: Item; t: Translate }) {
  const plugin = usePlugin();
  const [state, setState] = useState<JukeState>('stopped');
  const [juke] = useState(() => new Jukebox(setState));

  useEffect(() => () => juke.stop(), [juke]);
  useAPIEventListener(AppEvents.MessageBroadcast, undefined, (payload: unknown) => {
    if (heard(payload) === MUSIC_HUSH && boxOf(payload) === 'music') juke.stop();
  });
  useEffect(() => {
    if (state !== 'playing') return;
    const timer = setTimeout(() => juke.stop(), SAMPLE_MS);
    return () => clearTimeout(timer);
  }, [juke, state]);

  const x = t(itemNameKey(item.id));
  const busy = state !== 'stopped';
  const listen = () => {
    if (busy) return juke.stop();
    void plugin.messaging.broadcast(say(MUSIC_HUSH));
    juke.setVolume(DEFAULT_VOLUME);
    void juke.play(item.id);
  };
  const label = state === 'loading' ? '…' : t(busy ? 'shop.preview.stop' : 'shop.preview.sound');

  return (
    <span className="rq-listen">
      <ItemArt item={item} size={64} />
      <button
        type="button"
        className={`rq-shelf-reset rq-try${busy ? ' is-on' : ''}`}
        aria-label={busy ? t('shop.preview.stopAria') : t('shop.preview.soundAria', { x })}
        onClick={listen}
      >
        {label}
      </button>
    </span>
  );
}
