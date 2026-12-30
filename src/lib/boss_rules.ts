/**
 * Danni e punti vita del boss — logica pura.
 *
 * Sta qui e non in boss.ts perche' quello importa l'SDK e non si puo'
 * verificare da solo: le regole pure devono restare raggiungibili dai test.
 */

import type { DayState } from './day_state';
import type { ReviewOutcome } from './outcome';

/**
 * Punti vita per ogni card in programma.
 *
 * Il boss non vale piu' una card un colpo: ogni card gli mette addosso cinque
 * punti vita, e quanti gliene togli dipende da come hai risposto. Un colpo che
 * vale sempre uno non dice niente, un colpo che pesa diverso si sente.
 */
export const HP_PER_CARD = 5;

/**
 * Danno per esito.
 *
 * La media dei tre esiti utili sta poco sotto HP_PER_CARD: con i critici il
 * conto torna e il boss cade piu' o meno quando finisci le card. Piu' o meno,
 * non esattamente — chi risponde bene lo abbatte in anticipo, ed e' il punto.
 */
export const DAMAGE_BY_OUTCOME: Record<ReviewOutcome, number> = {
  forgot: 0,
  partial: 3,
  effort: 5,
  easy: 7,
  other: 0,
};

/** Probabilita' che un colpo sia critico */
export const CRIT_CHANCE = 0.2;

/** Quanto moltiplica il danno un colpo critico */
export const CRIT_MULTIPLIER = 2;

/**
 * Danno inflitto al boss da una ripetizione.
 * `roll` e' un numero tra 0 e 1 preso da chi chiama: tenere il caso fuori da
 * qui e' cio' che rende la regola verificabile.
 */
export function bossDamageFrom(
  outcome: ReviewOutcome | null,
  roll: number
): { damage: number; critical: boolean } {
  const base = outcome === null ? DAMAGE_BY_OUTCOME.effort : DAMAGE_BY_OUTCOME[outcome];
  if (base <= 0) return { damage: 0, critical: false };

  const critical = roll < CRIT_CHANCE;
  return { damage: critical ? base * CRIT_MULTIPLIER : base, critical };
}

/** Percentuale di danno inflitto (0–100) */
export function bossDamagePercent(maxHp: number, remaining: number): number {
  if (maxHp <= 0) return 0;
  const done = maxHp - remaining;
  return Math.min(100, Math.max(0, Math.round((done / maxHp) * 100)));
}

/**
 * I punti vita che restano al boss.
 *
 * Il boss cade in due modi: finiti i punti vita, oppure finite le card in
 * programma. Il secondo caso serve perche' il danno dipende da come rispondi:
 * chi risponde sempre "Partially recalled" arriverebbe in fondo alla giornata
 * con il mostro ancora in piedi, che e' una punizione per aver studiato.
 *
 * E una volta caduto resta caduto. Il ricalcolo di fine sessione passava di
 * qui e rimetteva in piedi un boss gia' abbattuto: si svuotava la coda, si
 * incassavano le monete, e riaprendo il pannello il mostro era di nuovo vivo.
 */
export function bossRemaining(maxHp: number, cardsPlanned: number, day: DayState): number {
  if (maxHp <= 0) return 0;
  if (day.queueCleared > 0) return 0;
  if (cardsPlanned > 0 && day.cardsDone >= cardsPlanned) return 0;
  return Math.max(0, maxHp - day.bossDamage);
}

/**
 * Il boss ha appena passato la meta' dei punti vita?
 *
 * In una sessione lunga l'unico momento grosso e' la caduta del boss, e fino a
 * li' non succede niente per venti minuti. Questo riempie il vuoto a meta'
 * strada, una volta sola per giornata.
 */
export function crossedHalfway(day: DayState, maxHp: number): boolean {
  if (maxHp <= 0 || day.halfwayDone > 0) return false;
  return day.bossDamage * 2 >= maxHp;
}
