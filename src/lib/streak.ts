/** La serie di giorni e i gettoni che la proteggono — logica pura. */

export interface StreakState {
  /** Ultimo giorno in cui l'utente ha fatto almeno una card */
  lastActiveDay: string;
  /** Giorni consecutivi attuali */
  currentStreak: number;
  /** Record storico di giorni consecutivi */
  bestStreak: number;
  /** XP totali di sempre: gli XP giornalieri si azzerano, il livello no */
  lifetimeXp: number;
  /**
   * Gettoni che assorbono una giornata saltata.
   *
   * Perdere quaranta giorni di fila per una serata storta e' il momento in cui
   * si molla, e non ha niente a che vedere con quanto si e' studiato fin li'.
   */
  tokens: number;
}

/** Giorni di fila che fruttano un gettone */
export const TOKEN_EVERY = 7;

/** Oltre questo numero i gettoni non si accumulano piu' */
export const MAX_STREAK_TOKENS = 3;

export function freshStreakState(): StreakState {
  return { lastActiveDay: '', currentStreak: 0, bestStreak: 0, lifetimeXp: 0, tokens: 0 };
}

/**
 * Fa avanzare la serie di giorni.
 *
 * `dayBefore` e' l'altroieri: serve a distinguere una sola giornata saltata —
 * che un gettone puo' assorbire — da un buco piu' lungo, che non si ripara.
 */
export function updateStreak(
  streak: StreakState,
  today: string,
  yesterday: string,
  dayBefore?: string
): StreakState {
  if (streak.lastActiveDay === today) {
    // Gia' aggiornato oggi, niente da fare
    return streak;
  }

  const continua = streak.lastActiveDay === yesterday;
  // Un giorno solo saltato, e un gettone da spendere: la serie tiene.
  const salvabile =
    !continua && dayBefore !== undefined && streak.lastActiveDay === dayBefore && streak.tokens > 0;

  const currentStreak = continua || salvabile ? streak.currentStreak + 1 : 1;
  const spesi = salvabile ? 1 : 0;
  // Il gettone si guadagna sulla soglia, non ogni giorno oltre: senza il resto
  // a zero se ne prenderebbe uno al giorno da li' in avanti.
  const guadagnati = currentStreak > 0 && currentStreak % TOKEN_EVERY === 0 ? 1 : 0;

  return {
    ...streak,
    lastActiveDay: today,
    currentStreak,
    bestStreak: Math.max(streak.bestStreak, currentStreak),
    tokens: Math.min(MAX_STREAK_TOKENS, streak.tokens - spesi + guadagnati),
  };
}
