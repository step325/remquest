/**
 * Normalizzazione dello stato letto dallo storage.
 *
 * I valori arrivano da `plugin.storage` e dall'evento StorageSyncedChange
 * senza alcuna validazione: una versione precedente del plugin o un sync
 * parziale porterebbero forme diverse fino dentro al render.
 */

import { currentDayKey } from './dates';
import { completedMissions } from './mission_payout';
import { type DayState, type StreakState, freshDayState, freshStreakState } from './gamification';

function num(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

const strings = (value: unknown): string[] | null =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : null;

/** Riporta un valore arbitrario alla forma DayState, campo per campo */
export function normalizeDayState(value: unknown, fallbackDay: string): DayState {
  const base = freshDayState(fallbackDay);
  if (!value || typeof value !== 'object') return base;
  const p = value as Record<string, unknown>;
  const paid = strings(p.missionsPaid);
  const day: DayState = {
    dayKey: typeof p.dayKey === 'string' ? p.dayKey : base.dayKey,
    totalXp: num(p.totalXp, base.totalXp),
    cardsDone: num(p.cardsDone, base.cardsDone),
    queueCleared: num(p.queueCleared, base.queueCleared),
    firstWinIds: strings(p.firstWinIds) ?? base.firstWinIds,
    editingXpToday: num(p.editingXpToday, base.editingXpToday),
    bossDamage: num(p.bossDamage, base.bossDamage),
    bestCombo: num(p.bestCombo, base.bestCombo),
    crits: num(p.crits, base.crits),
    easyCards: num(p.easyCards, base.easyCards),
    halfwayDone: num(p.halfwayDone, base.halfwayDone),
    usualCards: num(p.usualCards, base.usualCards),
    missionsPaid: paid ?? base.missionsPaid,
  };
  // Scritta da una versione che non segnava i premi: le missioni gia' complete
  // si danno per pagate, altrimenti aggiornando a meta' giornata si incassa
  // tutto una seconda volta.
  return paid ? day : { ...day, missionsPaid: completedMissions(day).map((m) => m.id) };
}

/**
 * La giornata in corso: quella scritta se e' ancora oggi, altrimenti una nuova.
 *
 * E' l'unico punto che decide che giorno e': motore, HUD e pannello passano di
 * qui, altrimenti alle due di notte ognuno mostrerebbe un giorno diverso.
 */
export function liveDay(raw: unknown, startHour: number, now = new Date()): DayState {
  const stored = normalizeDayState(raw, '');
  const today = currentDayKey(stored.dayKey, startHour, now);
  return stored.dayKey === today ? stored : freshDayState(today);
}

/** Riporta un valore arbitrario alla forma StreakState */
export function normalizeStreakState(value: unknown): StreakState {
  const base = freshStreakState();
  if (!value || typeof value !== 'object') return base;
  const p = value as Record<string, unknown>;
  const currentStreak = num(p.currentStreak, base.currentStreak);
  return {
    lastActiveDay: typeof p.lastActiveDay === 'string' ? p.lastActiveDay : base.lastActiveDay,
    currentStreak,
    // Il record non puo' essere inferiore alla streak in corso
    bestStreak: Math.max(num(p.bestStreak, base.bestStreak), currentStreak),
    lifetimeXp: num(p.lifetimeXp, base.lifetimeXp),
    tokens: Math.max(0, num(p.tokens, base.tokens)),
  };
}
