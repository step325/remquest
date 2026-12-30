/**
 * Quanti XP vale quello che fai — logica pura.
 *
 * Una giornata frutta da quattro fonti: le risposte, il premio per ogni card
 * vinta (che cala col volume), il premio di presenza e gli appunti. Le missioni
 * stanno in missions.ts. I numeri si provano con scripts/balance_sim.ts.
 */

import { bossDamageFrom } from './boss_rules';
import type { DayState } from './day_state';
import { type ReviewOutcome, cardIdFromPayload, countsAsDone, reviewOutcome } from './outcome';

/**
 * XP per esito.
 *
 * La scala premia la padronanza: piu' sai la card, piu' prendi. E' l'unica
 * direzione che non si puo' sfruttare — per guadagnare di piu' devi sapere
 * davvero la risposta, e mentire verso l'alto ti rimanda la card di un mese.
 * La scala opposta (piu' fatichi, piu' prendi) si sfrutta cliccando sempre
 * "Partially recalled", che in piu' ti fa rivedere la card prima.
 */
export const XP_BY_OUTCOME: Record<ReviewOutcome, number> = {
  forgot: 0,
  partial: 5,
  effort: 8,
  easy: 10,
  other: 0,
};

/** XP quando il payload non dice quale pulsante e' stato premuto */
export const XP_REVIEW_FALLBACK = 8;

/**
 * XP per la prima card del giorno.
 *
 * E' il premio alla costanza, ed e' uguale per tutti: chi ne fa dieci si e'
 * seduto a studiare quanto chi ne fa duecento. Non cresce con la serie, apposta:
 * un premio che cresce e' un premio che si perde, e chi torna dopo una settimana
 * deve trovare lo stesso di chi non ha mai smesso.
 */
export const XP_DAY_BONUS = 60;

/**
 * Il premio per la prima vittoria su una card, a scaglioni sul volume del giorno.
 *
 * Era fisso a quindici e pesava due volte le risposte: contava solo quanta coda
 * uno si trova davanti. Ora le prime card della giornata valgono di piu', poi il
 * premio si spegne — ma la risposta resta pagata per intero anche alla
 * duecentesima, perche' una card saputa non deve mai valere niente.
 */
const FIRST_WIN_STEPS: readonly { upTo: number; xp: number }[] = [
  { upTo: 10, xp: 10 },
  { upTo: 30, xp: 5 },
  { upTo: 60, xp: 2 },
];

/** Il premio della prossima prima vittoria, dopo averne gia' ottenute `wins` oggi */
export function firstWinBonus(wins: number): number {
  return FIRST_WIN_STEPS.find((step) => wins < step.upTo)?.xp ?? 0;
}

/** XP per blocco di editing (5 minuti di attivita') */
export const XP_EDITING_BLOCK = 10;
/** Durata del blocco di editing in millisecondi (5 min) */
export const EDITING_BLOCK_MS = 5 * 60 * 1000;
/** Tetto giornaliero XP da editing */
export const EDITING_XP_DAILY_CAP = 60;

/** Gli XP di una ripetizione; il fallback vale una risposta media */
export function xpFromCardReview(payload: unknown): number {
  const outcome = reviewOutcome(payload);
  return outcome === null ? XP_REVIEW_FALLBACK : XP_BY_OUTCOME[outcome];
}

/** Controlla se e' trascorso almeno un blocco di 5 min dall'ultimo XP di editing */
export function canAwardEditingXp(lastEditingXpTimestamp: number, now: number): boolean {
  return now - lastEditingXpTimestamp >= EDITING_BLOCK_MS;
}

/** Applica il tetto giornaliero e restituisce gli XP effettivi da aggiungere */
export function clampXp(xpToAdd: number, alreadyEarned: number, cap: number): number {
  const room = Math.max(0, cap - alreadyEarned);
  return Math.min(xpToAdd, room);
}

/** Gli XP di una giornata da `cards` card con risposte medie, missioni escluse */
export function expectedDayXp(cards: number): number {
  let xp = cards > 0 ? XP_DAY_BONUS : 0;
  for (let i = 0; i < cards; i++) xp += XP_BY_OUTCOME.effort + firstWinBonus(i);
  return xp;
}

export interface ReviewStep {
  day: DayState;
  gained: number;
  damage: number;
  critical: boolean;
  /** La card e' fatta: quella dimenticata torna in coda e non conta */
  done: boolean;
}

/**
 * Cosa cambia nella giornata dopo una risposta.
 * `roll` e' il dado del critico, tirato da chi chiama: vedi `bossDamageFrom`.
 */
export function applyReview(day: DayState, payload: unknown, roll: number): ReviewStep {
  const outcome = reviewOutcome(payload);
  const { damage, critical } = bossDamageFrom(outcome, roll);
  const done = countsAsDone(outcome);
  const cardId = cardIdFromPayload(payload);
  // Una card dimenticata non e' una prima vittoria: tornera' in coda e
  // l'occasione di vincerla e' ancora davanti.
  const isFirstWin = done && cardId !== null && !day.firstWinIds.includes(cardId);
  const gained =
    xpFromCardReview(payload) +
    (isFirstWin ? firstWinBonus(day.firstWinIds.length) : 0) +
    (done && day.cardsDone === 0 ? XP_DAY_BONUS : 0);

  return {
    gained,
    damage,
    critical,
    done,
    day: {
      ...day,
      totalXp: day.totalXp + gained,
      cardsDone: day.cardsDone + (done ? 1 : 0),
      bossDamage: day.bossDamage + damage,
      crits: day.crits + (critical ? 1 : 0),
      easyCards: day.easyCards + (outcome === 'easy' ? 1 : 0),
      firstWinIds: isFirstWin ? [...day.firstWinIds, cardId] : day.firstWinIds,
    },
  };
}
