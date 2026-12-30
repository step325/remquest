/**
 * Il lettore di musica: un riquadro piccolo che resta aperto mentre si studia.
 *
 * Il suono nasce qui dentro e non nel motore: il browser lascia suonare solo
 * l'iframe che ha ricevuto un clic (src/lib/music/jukebox.ts).
 */

import {
  AppEvents,
  renderWidget,
  usePlugin,
  useAPIEventListener,
  useLocalStorageState,
  useSyncedStorageState,
} from '@remnote/plugin-sdk';
import { useEffect, useState } from 'react';
import { AUTO_LANG, appLocale, resolveLang, translator } from '../lib/i18n/index';
import { DEFAULT_VOLUME, type JukeState, Jukebox, nextTrack, validVolume } from '../lib/music/jukebox';
import { MUSIC_HUSH, boxOf, heard, say } from '../lib/panel_link';
import { themeClass, wear, wornIn } from '../lib/shop';
import { KEY_LANG, KEY_MUSIC_VOLUME, KEY_WALLET } from '../lib/storage';
import { freshWallet, normalizeWallet } from '../lib/wallet';
import { MusicBox } from '../ui/music_box';
import { CloseButton } from '../ui/panel_buttons';
import { PanelGrip } from '../ui/panel_grip';

function Music() {
  const plugin = usePlugin();
  const [rawWallet, setWallet] = useSyncedStorageState(KEY_WALLET, freshWallet());
  const [rawLang] = useSyncedStorageState<string>(KEY_LANG, AUTO_LANG);
  const [rawVolume, setVolume] = useLocalStorageState<number>(KEY_MUSIC_VOLUME, DEFAULT_VOLUME);
  const [state, setState] = useState<JukeState>('stopped');
  const [juke] = useState(() => new Jukebox(setState));

  const wallet = normalizeWallet(rawWallet);
  const volume = validVolume(rawVolume);
  const worn = wornIn(wallet, 'music');
  const mine = wallet.owned.filter((id) => id.startsWith('music:'));
  const track = worn || nextTrack(mine, '');
  const t = translator(resolveLang(rawLang, appLocale()));

  useEffect(() => juke.setVolume(volume), [juke, volume]);
  useEffect(() => () => juke.stop(), [juke]);
  // Cambiato brano dall'Emporio mentre suona: si passa a quello, o si tace
  useEffect(() => {
    if (state === 'stopped') return;
    if (worn) void juke.play(worn);
    else juke.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worn]);
  useAPIEventListener(AppEvents.MessageBroadcast, undefined, (payload: unknown) => {
    if (heard(payload) === MUSIC_HUSH && boxOf(payload) === 'panel') juke.stop();
  });

  const pick = (id: string) => {
    if (id !== worn) setWallet(wear(wallet, { id, kind: 'music' }));
  };

  const start = (id: string) => {
    pick(id);
    void juke.play(id);
    void plugin.messaging.broadcast(say(MUSIC_HUSH, 'music'));
  };

  return (
    <div className={`px rq ${themeClass(wallet)}`.trim()}>
      <div className="rq-titlebar">
        <PanelGrip t={t} box="music" />
        <CloseButton t={t} box="music" />
      </div>
      <MusicBox
        t={t}
        track={track}
        state={state}
        volume={volume}
        owned={mine.length}
        onPlay={() => start(track)}
        onStop={() => juke.stop()}
        onNext={() => start(nextTrack(mine, track))}
        onVolume={setVolume}
      />
    </div>
  );
}

renderWidget(Music);
