/**
 * Quando comincia e quando finisce una sessione di ripasso — logica pura.
 *
 * La coda nuova di RemNote («Beautiful Queue», 1.29) racconta le cose in modo
 * diverso da quella classica, e due differenze falsavano il gioco: annuncia
 * come card anche schermate che non lo sono, e il pulsante «Done For Today»
 * esce senza mandare `QueueExit`.
 */

/**
 * L'evento riguarda una card vera?
 *
 * Traguardi e schermate di scelta arrivano come `QueueCompleteCard` con un
 * payload vuoto. Una card porta sempre almeno il punteggio o l'identificativo.
 */
export function isCardReview(payload: unknown): boolean {
  if (!payload || typeof payload !== 'object') return false;
  const p = payload as Record<string, unknown>;
  return typeof (p.score ?? p.rating) === 'number' || typeof p.cardId === 'string';
}

/** Le pagine della coda; `/flashcards_home` e `/flashcards_close` non lo sono */
const QUEUE_PATH = /^\/flashcards(\/|$)/;

/** Chiama `onClose` una volta per sessione, comunque se ne esca */
export class QueueSession {
  private readonly onClose: () => void;
  private open = false;

  constructor(onClose: () => void) {
    this.onClose = onClose;
  }

  cardLoaded(): void {
    this.open = true;
  }

  exited(): void {
    if (!this.open) return;
    this.open = false;
    this.onClose();
  }

  urlChanged(payload: unknown): void {
    const path = (payload as { pathname?: unknown } | null | undefined)?.pathname;
    if (typeof path === 'string' && !QUEUE_PATH.test(path)) this.exited();
  }
}
