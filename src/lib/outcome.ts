/**
 * Cosa ha risposto chi ripassa — logica pura.
 *
 * Legge il payload degli eventi di RemNote e ne ricava un esito. Quanto valga
 * quell'esito lo decidono xp.ts e boss_rules.ts.
 */

/**
 * Esito di una ripetizione, cioe' quale dei quattro pulsanti e' stato premuto.
 * `other` copre le interazioni che non sono risposte: leech, reset, modifiche
 * manuali della data.
 */
export type ReviewOutcome = 'forgot' | 'partial' | 'effort' | 'easy' | 'other';

/**
 * Traduce il punteggio dell'evento nel pulsante che e' stato premuto.
 *
 * I valori di `QueueInteractionScore` sono frazionari e ravvicinati:
 * AGAIN 0, TOO_EARLY 0.01, HARD 0.5, GOOD 1, EASY 1.5, poi 2 e oltre per
 * leech, reset e modifiche manuali. Si confrontano per fasce e non per valore
 * esatto: sono numeri in virgola mobile, e un `=== 0.5` e' una trappola.
 *
 * Restituisce null quando il punteggio non c'e': non e' un esito, e' un
 * payload che non sappiamo leggere, e chi chiama deve poterlo distinguere.
 */
export function outcomeFromScore(score: unknown): ReviewOutcome | null {
  if (typeof score !== 'number' || !Number.isFinite(score)) return null;
  // TOO_EARLY sta con AGAIN: la card e' comparsa prima del tempo, non e' una
  // risposta e non deve valere XP.
  if (score <= 0.01) return 'forgot';
  if (score < 0.75) return 'partial';
  if (score < 1.25) return 'effort';
  if (score < 1.75) return 'easy';
  return 'other';
}

/** L'esito di una ripetizione a partire dal payload dell'evento */
export function reviewOutcome(payload: unknown): ReviewOutcome | null {
  if (!payload || typeof payload !== 'object') return null;
  const p = payload as Record<string, unknown>;
  return outcomeFromScore(p['score'] ?? p['rating']);
}

/** Una ripetizione conta come card fatta? Quella dimenticata torna in coda. */
export function countsAsDone(outcome: ReviewOutcome | null): boolean {
  if (outcome === null) return true; // payload illeggibile: meglio contarla
  return outcome !== 'forgot' && outcome !== 'other';
}

/**
 * Tenta di estrarre un id card dal payload dell'evento.
 * Restituisce null se non disponibile.
 */
export function cardIdFromPayload(payload: unknown): string | null {
  if (payload && typeof payload === 'object') {
    const p = payload as Record<string, unknown>;
    if (typeof p['cardId'] === 'string') return p['cardId'];
    if (typeof p['remId'] === 'string') return p['remId'];
    if (typeof p['_id'] === 'string') return p['_id'];
  }
  return null;
}
