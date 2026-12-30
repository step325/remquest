/**
 * Accesso allo storage del plugin, tipizzato e normalizzato.
 *
 * Le stesse chiavi sono lette dal widget con useSyncedStorageState /
 * useLocalStorageState: scrivere qui fa aggiornare la UI da sola.
 */

import { type Lang, appLocale, resolveLang } from './i18n/index';
import type { RNPlugin } from '@remnote/plugin-sdk';
import { type DayState, type StreakState } from './gamification';
import { type FxState, normalizeFxState } from './fx';
import { type Collection, normalizeCollection } from './collection';
import { type Totals, normalizeTotals } from './feats';
import { normalizePaidFeats } from './feat_payout';
import { type History, normalizeHistory } from './history';
import { type Wallet, normalizeWallet } from './wallet';
import type { Exam } from './exams';
import { normalizeDayState, normalizeStreakState } from './state';
import { normalizeDayStart } from './dates';
import { type BossState, normalizeBossState } from './boss_state';
import { type Trophies, normalizeTrophies } from './trophies';

export * from './boss_state';

/** Stato del giorno corrente (sincronizzato tra dispositivi) */
export const KEY_DAY = 'rq_day';
/** Streak, record e XP di sempre (sincronizzato) */
export const KEY_STREAK = 'rq_streak';
/** Card ancora da ripassare (locale: dipende dal dispositivo, non va sincronizzato) */
export const KEY_BOSS = 'rq_boss';
/** Esami programmati, riletti dalla knowledge base (locale: e' una cache) */
export const KEY_EXAMS = 'rq_exams';
/** Ultimo esito della diagnostica API, mostrato nel pannello */
export const KEY_DIAGNOSTICS = 'rq_diagnostics';
/**
 * Effetti da disegnare (locale: sono di questa schermata, qui e ora).
 * E' il canale tra il motore, che sta nell'index widget, e l'HUD della coda,
 * che e' un altro iframe e non puo' essere chiamato direttamente.
 */
export const KEY_FX = 'rq_fx';
/** Bestiario raccolto: e' di una vita, quindi sincronizzato fra dispositivi */
export const KEY_COLLECTION = 'rq_collection';
/** Sconfitte per mostro, dorati e boss di stagione (sincronizzato): vedi trophies.ts */
export const KEY_TROPHIES = 'rq_trophies';
/** Totali di sempre, da cui si ricavano le imprese (sincronizzato) */
export const KEY_TOTALS = 'rq_totals';
/**
 * Imprese gia' pagate (sincronizzato).
 *
 * Fuori dal portafoglio apposta: un dispositivo fermo alla versione vecchia lo
 * riscriverebbe senza questo elenco, e gli arretrati si pagherebbero due volte.
 */
export const KEY_FEATS_PAID = 'rq_feats_paid';
/** Storico delle ultime giornate (sincronizzato) */
export const KEY_HISTORY = 'rq_history';
/** Monete e roba comprata (sincronizzato) */
export const KEY_WALLET = 'rq_wallet';
/** Scheda aperta nel pannello (locale: e' una preferenza di questo schermo) */
export const KEY_TAB = 'rq_tab';
/**
 * Dove l'utente ha trascinato il riquadro del pannello.
 *
 * Locale e non sincronizzata: dipende da quanto e' grande questo schermo, e un
 * angolo comodo sul monitor grande finisce fuori dal portatile.
 */
export const KEY_PANEL_POS = 'rq_panel_pos';
/** Dove sta il lettore, e a che volume: anche questi sono cose del dispositivo */
export const KEY_MUSIC_POS = 'rq_music_pos';
export const KEY_MUSIC_VOLUME = 'rq_music_volume';
/**
 * Lingua delle scritte (sincronizzata).
 *
 * Sta nello storage e non nelle impostazioni di RemNote perche' la leggono in
 * tre — pannello, HUD e motore degli avvisi — e lo storage sincronizzato e'
 * gia' il canale che tutti e tre ascoltano: cambiarla si vede subito ovunque,
 * senza un secondo posto da tenere allineato.
 */
export const KEY_LANG = 'rq_lang';

/** Ora a cui comincia la giornata (sincronizzata, come l'impostazione di RemNote) */
export const KEY_DAY_START = 'rq_day_start';

export async function readDayStart(plugin: RNPlugin): Promise<number> {
  return normalizeDayStart(await plugin.storage.getSynced(KEY_DAY_START));
}

/**
 * La lingua da usare: quella scelta, o quella dell'applicazione.
 *
 * La leggono il pannello, l'HUD e il motore degli avvisi. Finche' nessuno
 * sceglie, nello storage non c'e' niente e si segue RemNote.
 */
export async function readLang(plugin: RNPlugin): Promise<Lang> {
  return resolveLang(await plugin.storage.getSynced(KEY_LANG), appLocale());
}

/** Esito dell'ultima lettura degli esami */
export interface ExamsState {
  exams: Exam[];
  /** Quanti rem sono stati esaminati: distingue "nessun deck" da "nessuna data" */
  decksScanned: number;
  /** Quanti rem ha trovato ciascuna strada di ricerca, per capire dove guardare */
  detail?: string;
  /** Presente solo se la lettura e' fallita */
  error?: string;
}

export const freshExamsState = (): ExamsState => ({ exams: [], decksScanned: 0 });

export function normalizeExamsState(value: unknown): ExamsState {
  if (!value || typeof value !== 'object') return freshExamsState();
  const p = value as Record<string, unknown>;
  return {
    exams: Array.isArray(p.exams) ? (p.exams as Exam[]) : [],
    decksScanned: typeof p.decksScanned === 'number' ? p.decksScanned : 0,
    detail: typeof p.detail === 'string' ? p.detail : undefined,
    error: typeof p.error === 'string' ? p.error : undefined,
  };
}

/** L'ultima giornata scritta, che puo' essere gia' finita: vedi `liveDay` */
export async function readDay(plugin: RNPlugin): Promise<DayState> {
  return normalizeDayState(await plugin.storage.getSynced(KEY_DAY), '');
}

export async function readStreak(plugin: RNPlugin): Promise<StreakState> {
  return normalizeStreakState(await plugin.storage.getSynced(KEY_STREAK));
}

export async function readBoss(plugin: RNPlugin, day: string): Promise<BossState> {
  return normalizeBossState(await plugin.storage.getLocal(KEY_BOSS), day);
}

export async function readFx(plugin: RNPlugin): Promise<FxState> {
  return normalizeFxState(await plugin.storage.getLocal(KEY_FX));
}

export const writeFx = (plugin: RNPlugin, fx: FxState) => plugin.storage.setLocal(KEY_FX, fx);

export async function readCollection(plugin: RNPlugin): Promise<Collection> {
  return normalizeCollection(await plugin.storage.getSynced(KEY_COLLECTION));
}

export const writeCollection = (plugin: RNPlugin, c: Collection) =>
  plugin.storage.setSynced(KEY_COLLECTION, c);

export async function readTrophies(plugin: RNPlugin): Promise<Trophies> {
  return normalizeTrophies(await plugin.storage.getSynced(KEY_TROPHIES));
}

export const writeTrophies = (plugin: RNPlugin, t: Trophies) =>
  plugin.storage.setSynced(KEY_TROPHIES, t);

export async function readTotals(plugin: RNPlugin): Promise<Totals> {
  return normalizeTotals(await plugin.storage.getSynced(KEY_TOTALS));
}

export const writeTotals = (plugin: RNPlugin, t: Totals) =>
  plugin.storage.setSynced(KEY_TOTALS, t);

export async function readPaidFeats(plugin: RNPlugin): Promise<string[]> {
  return normalizePaidFeats(await plugin.storage.getSynced(KEY_FEATS_PAID));
}

export const writePaidFeats = (plugin: RNPlugin, ids: readonly string[]) =>
  plugin.storage.setSynced(KEY_FEATS_PAID, ids);

export async function readHistory(plugin: RNPlugin): Promise<History> {
  return normalizeHistory(await plugin.storage.getSynced(KEY_HISTORY));
}

export const writeHistory = (plugin: RNPlugin, h: History) =>
  plugin.storage.setSynced(KEY_HISTORY, h);

export async function readWallet(plugin: RNPlugin): Promise<Wallet> {
  return normalizeWallet(await plugin.storage.getSynced(KEY_WALLET));
}

export const writeWallet = (plugin: RNPlugin, w: Wallet) =>
  plugin.storage.setSynced(KEY_WALLET, w);

export const writeDay = (plugin: RNPlugin, day: DayState) => plugin.storage.setSynced(KEY_DAY, day);
export const writeStreak = (plugin: RNPlugin, streak: StreakState) =>
  plugin.storage.setSynced(KEY_STREAK, streak);
export const writeBoss = (plugin: RNPlugin, boss: BossState) =>
  plugin.storage.setLocal(KEY_BOSS, boss);
