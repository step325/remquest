/**
 * HUD di gioco dentro la coda.
 *
 * Non calcola niente: legge lo stato che il motore ha gia' scritto e lo passa
 * a chi disegna (src/ui/hud_view.tsx). Gli effetti arrivano da KEY_FX, un
 * anello di eventi numerati: src/ui/hud_hooks.ts anima solo quelli nuovi.
 */

import {
  renderWidget,
  usePlugin,
  useLocalStorageState,
  useSyncedStorageState,
} from '@remnote/plugin-sdk';
import {
  type DayState,
  type StreakState,
  freshDayState,
  freshStreakState,
} from '../lib/gamification';
import { freshFxState, normalizeFxState } from '../lib/fx';
import { levelProgress } from '../lib/levels';
import { liveDay, normalizeStreakState } from '../lib/state';
import { DEFAULT_DAY_START, normalizeDayStart } from '../lib/dates';
import {
  KEY_BOSS,
  KEY_DAY,
  KEY_DAY_START,
  KEY_FX,
  KEY_STREAK,
  KEY_WALLET,
  KEY_LANG,
  freshBossState,
  normalizeBossState,
} from '../lib/storage';
import { unlockAudio } from '../lib/audio';
import { MUSIC_TOGGLE, say } from '../lib/panel_link';
import { freshWallet, normalizeWallet } from '../lib/wallet';
import { companionMood } from '../lib/mood';
import { themeClass } from '../lib/shop';
import { AUTO_LANG, appLocale, resolveLang, translator } from '../lib/i18n/index';
import { gearOf } from '../ui/gear';
import { FALL_MS, useBossFall, useScene, useSounds } from '../ui/hud_hooks';
import { HudView } from '../ui/hud_view';

/** Chiave dell'interruttore audio: locale, e' una preferenza del dispositivo */
const KEY_SOUND = 'rq_sound';

function QueueHud() {
  const plugin = usePlugin();
  const [rawDay] = useSyncedStorageState<DayState>(KEY_DAY, freshDayState(''));
  const [rawDayStart] = useSyncedStorageState<number>(KEY_DAY_START, DEFAULT_DAY_START);
  const [rawStreak] = useSyncedStorageState<StreakState>(KEY_STREAK, freshStreakState());
  const [rawBoss] = useLocalStorageState(KEY_BOSS, freshBossState());
  const [rawFx] = useLocalStorageState(KEY_FX, freshFxState());
  const [sound, setSound] = useLocalStorageState<boolean>(KEY_SOUND, false);
  // Il tema comprato vale anche qui: le due schermate devono restare la stessa
  // cosa, altrimenti comprarlo sembra averlo applicato a meta'.
  const [rawWallet] = useSyncedStorageState(KEY_WALLET, freshWallet());
  const [rawLang] = useSyncedStorageState<string>(KEY_LANG, AUTO_LANG);

  const day = liveDay(rawDay, normalizeDayStart(rawDayStart));
  const streak = normalizeStreakState(rawStreak);
  const boss = normalizeBossState(rawBoss, day.dayKey);
  const fx = normalizeFxState(rawFx);
  const wallet = normalizeWallet(rawWallet);

  const { live, strike } = useScene(fx);
  // Con maxHp a zero il boss non e' ancora stato misurato: non e' caduto
  const fallAt = useBossFall(boss.maxHp > 0 ? boss.remaining : null, live);
  const gear = gearOf(wallet);
  useSounds(fx, sound, gear.sound);

  return (
    <HudView
      t={translator(resolveLang(rawLang, appLocale()))}
      themeClass={themeClass(wallet)}
      // Chi si affronta oggi lo ha gia' deciso il motore e sta nello stato del
      // boss: qui si disegna soltanto.
      monster={boss.monster}
      remaining={boss.remaining}
      maxHp={boss.maxHp}
      level={levelProgress(streak.lifetimeXp)}
      xpToday={day.totalXp}
      streakDays={streak.currentStreak}
      bossesToday={day.queueCleared}
      combo={fx.combo}
      companion={wallet.companion}
      gear={gear}
      mood={companionMood(day)}
      strike={strike}
      // Il colpo dopo la caduta riporta la scena allo stato normale; quello che
      // l'ha provocata puo' arrivare a cose iniziate, e non deve troncarla.
      falling={fallAt > 0 && (strike?.at ?? 0) < fallAt + FALL_MS}
      live={live}
      sound={sound === true}
      onToggleSound={() => {
        // Il clic non accende solo i suoni: e' anche il gesto che il browser
        // aspetta per lasciar suonare qualcosa in questo iframe.
        unlockAudio();
        setSound(!sound);
      }}
      onMusic={
        wallet.owned.some((id) => id.startsWith('music:'))
          ? () => void plugin.messaging.broadcast(say(MUSIC_TOGGLE, 'music'))
          : undefined
      }
    />
  );
}

renderWidget(QueueHud);
