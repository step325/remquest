/** Lo storico steso su un calendario — logica pura. */

import { shiftDay } from '../lib/dates';
import { type DayRecord, HISTORY_DAYS, type History } from '../lib/history';

/** `before`: prima della prima giornata registrata, quindi non e' una pausa */
export type SlotState = 'before' | 'rest' | 'done' | 'won';

export interface DaySlot {
  day: string;
  state: SlotState;
  record: DayRecord | null;
}

function stateOf(day: string, record: DayRecord | null, first: string): SlotState {
  if (record && record.cards > 0) return record.won ? 'won' : 'done';
  return day < first ? 'before' : 'rest';
}

/**
 * Gli ultimi trenta giorni, oggi in fondo.
 *
 * Lo storico tiene solo le giornate in cui e' successo qualcosa: messe in fila
 * da sole, due sessioni a una settimana di distanza sembrerebbero consecutive.
 */
export function lastDays(history: History, today: string): DaySlot[] {
  const byDay = new Map(history.map((record) => [record.day, record]));
  const first = history.find((record) => record.cards > 0)?.day ?? today;
  return Array.from({ length: HISTORY_DAYS }, (_, i) => {
    const day = shiftDay(today, i + 1 - HISTORY_DAYS);
    const record = byDay.get(day) ?? null;
    return { day, record, state: stateOf(day, record, first) };
  });
}
