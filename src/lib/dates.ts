/** Chiavi giorno in fuso locale — mai UTC, altrimenti la giornata "salta" a sera. */

/** Formatta una data come YYYY-MM-DD in ora locale */
export function dayKeyOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Chiave giorno di oggi */
export function todayKey(): string {
  return dayKeyOf(new Date());
}

/** La data (a mezzanotte locale) di una chiave giorno */
export function dateOfKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Sposta una chiave giorno avanti o indietro di qualche giorno */
export function shiftDay(key: string, days: number): string {
  const date = dateOfKey(key);
  date.setDate(date.getDate() + days);
  return dayKeyOf(date);
}

/** Le ore a cui puo' cominciare la giornata: oltre, non e' piu' notte */
export const DAY_START_HOURS = [0, 1, 2, 3, 4, 5, 6] as const;

/** L'ora di chi non ha scelto: la stessa che RemNote usa di suo */
export const DEFAULT_DAY_START = 4;

/** L'ora d'inizio letta dallo storage, o quella predefinita se non e' valida */
export function normalizeDayStart(value: unknown): number {
  return DAY_START_HOURS.find((hour) => hour === value) ?? DEFAULT_DAY_START;
}

/**
 * Il giorno in corso per chi studia, che non sempre comincia a mezzanotte.
 *
 * `storedKey` e' il giorno gia' scritto nello stato. Se e' quello subito dopo,
 * vince lui: succede spostando l'ora in avanti di notte (o volando verso
 * ovest), e tornare a ieri azzererebbe la giornata e spezzerebbe la serie.
 * Piu' in la' di un giorno invece e' un orologio sbagliato, e non gli si crede.
 */
export function currentDayKey(storedKey: string, startHour: number, now = new Date()): string {
  const clock = dayKeyOf(now);
  const key = now.getHours() < startHour ? shiftDay(clock, -1) : clock;
  return storedKey === shiftDay(key, 1) ? storedKey : key;
}
