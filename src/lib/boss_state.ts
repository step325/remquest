/** Lo stato del boss di oggi, com'e' scritto nello storage locale — logica pura. */

import { type Foe, MONSTER_COUNT, TIERS } from './bestiary';
import { todayKey } from './dates';
import { encounterForDay } from './encounters';
import { SEASONS } from './seasons';

/**
 * Formato dello stato del boss. Va alzato quando cambia il modo di contare:
 * un conteggio salvato con regole diverse e' un dato sbagliato, non vecchio, e
 * senza questo controllo resterebbe in cache finche' l'utente non lo azzera a
 * mano (e' successo con i 3003 HP del conteggio via `card.getAll()`).
 */
export const BOSS_FORMAT = 7;

/** Ultimo conteggio noto dei punti vita del boss di oggi */
export interface BossState {
  /** Versione del formato con cui e' stato scritto */
  format: number;
  /** Giorno a cui si riferisce il conteggio: il boss e' quello di oggi */
  dayKey: string;
  /** Punti vita rimasti, o null se oggi la coda non e' ancora stata aperta */
  remaining: number | null;
  /** HP massimo (card in programma per HP_PER_CARD), fissato al primo conteggio */
  maxHp: number;
  /** Card in programma per oggi: il boss cade comunque quando finiscono */
  cardsPlanned: number;
  /**
   * L'ultimo numero letto dalla coda, com'era.
   *
   * Il piano e' `fatte + rimaste` e non si vede piu' da nessuna parte: tenere
   * il valore grezzo permette di accorgersi se la coda dicesse qualcosa di
   * assurdo, invece di fidarsi di una somma che torna sempre.
   */
  queueRead: number;
  /**
   * Chi si affronta oggi, deciso una volta sola.
   *
   * Sta qui e non nei widget perche' la scelta guarda la media dello storico:
   * farla ricalcolare a pannello e HUD significherebbe due letture in piu' e,
   * peggio, due mostri diversi se la media cambia mentre la coda e' aperta.
   */
  monster: Foe;
}

export const freshBossState = (day: string = todayKey()): BossState => ({
  format: BOSS_FORMAT,
  dayKey: day,
  remaining: null,
  maxHp: 0,
  cardsPlanned: 0,
  monster: encounterForDay(day, 0, 0),
  queueRead: 0,
});

export function normalizeBossState(value: unknown, fallbackDay: string = todayKey()): BossState {
  const base = freshBossState(fallbackDay);
  if (!value || typeof value !== 'object') return base;
  const p = value as Record<string, unknown>;
  // Si riparte da zero se il conteggio e' di ieri o e' stato scritto con regole
  // diverse, invece di ereditare un numero che non significa piu' niente.
  if (p.format !== BOSS_FORMAT) return base;
  if (typeof p.dayKey !== 'string' || p.dayKey !== fallbackDay) return base;
  return {
    format: BOSS_FORMAT,
    dayKey: p.dayKey,
    remaining:
      typeof p.remaining === 'number' && Number.isFinite(p.remaining) ? p.remaining : null,
    maxHp: typeof p.maxHp === 'number' && Number.isFinite(p.maxHp) ? p.maxHp : 0,
    cardsPlanned:
      typeof p.cardsPlanned === 'number' && Number.isFinite(p.cardsPlanned) ? p.cardsPlanned : 0,
    queueRead: typeof p.queueRead === 'number' && Number.isFinite(p.queueRead) ? p.queueRead : 0,
    monster: normalizeFoe(p.monster, base.monster),
  };
}

/**
 * Il mostro scritto nello stato, se e' ancora uno di quelli che esistono.
 *
 * Uno stato salvato prima dei dorati non ne parla: resta com'era anche se oggi
 * sarebbe una giornata d'oro, perche' chi si affronta non cambia a meta'.
 */
function normalizeFoe(value: unknown, fallback: Foe): Foe {
  if (!value || typeof value !== 'object') return fallback;
  const p = value as Record<string, unknown>;
  const index = typeof p.index === 'number' && Number.isFinite(p.index) ? Math.floor(p.index) : -1;
  if (p.tier === 'season') {
    return index >= 0 && index < SEASONS.length ? { tier: 'season', index } : fallback;
  }
  const tier = TIERS.find((t) => t === p.tier);
  if (!tier || index < 0 || index >= MONSTER_COUNT[tier]) return fallback;
  return p.golden === true ? { tier, index, golden: true } : { tier, index };
}
