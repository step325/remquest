/** Tutto quello che il pannello legge e scrive: le schede ricevono solo dati. */

import { useLocalStorageState, usePlugin, useSyncedStorageState } from '@remnote/plugin-sdk';
import { collectionProgress, freshCollection, normalizeCollection } from '../lib/collection';
import { DEFAULT_DAY_START, normalizeDayStart } from '../lib/dates';
import { freshTotals, normalizeTotals } from '../lib/feats';
import { freshFxState } from '../lib/fx';
import {
  type DayState,
  MAX_STREAK_TOKENS,
  type StreakState,
  freshDayState,
  freshStreakState,
} from '../lib/gamification';
import { freshHistory, normalizeHistory } from '../lib/history';
import { AUTO_LANG, appLocale, resolveLang } from '../lib/i18n/index';
import { type Item, buy, wear } from '../lib/shop';
import { MUSIC_OPEN, say } from '../lib/panel_link';
import { liveDay, normalizeStreakState } from '../lib/state';
import {
  KEY_BOSS,
  KEY_COLLECTION,
  KEY_DAY,
  KEY_DAY_START,
  KEY_EXAMS,
  KEY_FX,
  KEY_HISTORY,
  KEY_LANG,
  KEY_STREAK,
  KEY_TAB,
  KEY_TOTALS,
  KEY_TROPHIES,
  KEY_WALLET,
  freshBossState,
  freshExamsState,
  normalizeBossState,
  normalizeExamsState,
} from '../lib/storage';
import { freshWallet, normalizeWallet } from '../lib/wallet';
import { freshTrophies, normalizeTrophies } from '../lib/trophies';
import { type TabId, validTab } from './tabs';

export function usePanelState() {
  const plugin = usePlugin();
  const [rawDay, setDay] = useSyncedStorageState<DayState>(KEY_DAY, freshDayState(''));
  const [rawDayStart, setDayStart] = useSyncedStorageState<number>(KEY_DAY_START, DEFAULT_DAY_START);
  const [rawStreak, setStreak] = useSyncedStorageState<StreakState>(KEY_STREAK, freshStreakState());
  const [rawBoss, setBoss] = useLocalStorageState(KEY_BOSS, freshBossState());
  const [, setFx] = useLocalStorageState(KEY_FX, freshFxState());
  const [rawExams] = useLocalStorageState(KEY_EXAMS, freshExamsState());
  const [rawCollection, setCollection] = useSyncedStorageState(KEY_COLLECTION, freshCollection());
  const [rawTrophies, setTrophies] = useSyncedStorageState(KEY_TROPHIES, freshTrophies());
  const [rawTotals, setTotals] = useSyncedStorageState(KEY_TOTALS, freshTotals());
  const [rawHistory, setHistory] = useSyncedStorageState(KEY_HISTORY, freshHistory());
  const [rawWallet, setWallet] = useSyncedStorageState(KEY_WALLET, freshWallet());
  const [rawTab, setTab] = useLocalStorageState<TabId>(KEY_TAB, 'diario');
  const [rawLang, setLang] = useSyncedStorageState<string>(KEY_LANG, AUTO_LANG);

  // Lo stato di ieri non e' quello di oggi: l'azzeramento vero lo fa il motore
  // alla prima azione, qui basta non mostrare numeri vecchi.
  const dayStart = normalizeDayStart(rawDayStart);
  const day = liveDay(rawDay, dayStart);
  const today = day.dayKey;
  const streak = normalizeStreakState(rawStreak);
  const collection = normalizeCollection(rawCollection);
  const wallet = normalizeWallet(rawWallet);

  /** Un brano scelto senza lettore non suona: il riquadro si apre da solo */
  const openPlayer = (id: string) => {
    if (id.startsWith('music:')) void plugin.messaging.broadcast(say(MUSIC_OPEN, 'music'));
  };

  /** Compra e, se l'articolo e' un gettone, lo consegna alla serie */
  const onBuy = (id: string) => {
    const esito = buy(wallet, id, streak.tokens);
    if ('refused' in esito) return; // il pulsante e' gia' disabilitato
    setWallet(esito.wallet);
    openPlayer(id);
    if (esito.tokens > 0) {
      setStreak({
        ...streak,
        tokens: Math.min(MAX_STREAK_TOKENS, streak.tokens + esito.tokens),
      });
    }
  };

  /**
   * Azzera i progressi del gioco.
   *
   * Tocca solo la roba del plugin: card, deck e appunti di RemNote non sono
   * suoi e restano dove sono. Il boss del giorno si rifa' da solo alla prossima
   * coda, quindi basta rimetterlo a zero.
   */
  const onReset = () => {
    setDay(freshDayState(today));
    setStreak(freshStreakState());
    setWallet(freshWallet());
    setCollection(freshCollection());
    setTrophies(freshTrophies());
    setTotals(freshTotals());
    setHistory(freshHistory());
    setBoss(freshBossState(today));
    // Anche il canale degli effetti: dentro ci sono la combo in corso e
    // l'ultimo evento annunciato, che senza questo sopravviverebbero
    // all'azzeramento e ricomparirebbero nell'HUD.
    setFx(freshFxState());
  };

  return {
    day,
    today,
    dayStart,
    setDayStart,
    streak,
    boss: normalizeBossState(rawBoss, today),
    exams: normalizeExamsState(rawExams),
    collection,
    collected: collectionProgress(collection),
    /** Sconfitte, dorati e boss di stagione: `trophiesWon` ne ricava l'elenco */
    trophies: normalizeTrophies(rawTrophies),
    totals: normalizeTotals(rawTotals),
    history: normalizeHistory(rawHistory),
    wallet,
    tab: validTab(rawTab),
    setTab,
    /** La lingua in uso, e quella scelta (vuota se si segue l'applicazione) */
    lang: resolveLang(rawLang, appLocale()),
    chosenLang: rawLang,
    setLang,
    onBuy,
    onWear: (item: Item) => {
      setWallet(wear(wallet, item));
      openPlayer(item.id);
    },
    onReset,
  };
}

export type PanelState = ReturnType<typeof usePanelState>;
