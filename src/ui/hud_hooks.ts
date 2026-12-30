/** Dagli eventi del motore a quello che la striscia sta mettendo in scena. */

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { type FxEvent, type FxState, isPopupFx, recentFx } from '../lib/fx';
import { playSound } from '../lib/audio';
import type { StrikeKind } from './hud_effects';

/** Quanto resta nel DOM un effetto: piu' della sua animazione, non molto di piu' */
const LIVE_MS = 1_500;

/** Con card fittissime i numeri piu' vecchi se ne vanno prima del tempo */
const LIVE_MAX = 5;

/** Durata della caduta del boss, attesa del colpo compresa */
export const FALL_MS = 1_800;

const isStrike = (kind: string): kind is StrikeKind => isPopupFx(kind);

/** Chiama `onFresh` una volta sola per ogni gruppo di eventi nuovi e recenti */
function useFreshFx(fx: FxState, onFresh: (events: FxEvent[]) => void) {
  // In un ref: nello stato, aggiornarlo farebbe ripartire l'effetto. E
  // `normalizeFxState` da' un oggetto nuovo a ogni render, quindi l'unica
  // dipendenza che dice qualcosa e' `seq`.
  const seen = useRef(0);
  const latest = useRef({ fx, onFresh });
  latest.current = { fx, onFresh };

  useEffect(() => {
    const fresh = recentFx(latest.current.fx, seen.current, Date.now());
    seen.current = latest.current.fx.seq;
    if (fresh.length > 0) latest.current.onFresh(fresh);
  }, [fx.seq]);
}

/** Gli effetti ancora a schermo, e l'ultima card giocata */
export function useScene(fx: FxState) {
  const [live, setLive] = useState<FxEvent[]>([]);
  const [strike, setStrike] = useState<{ seq: number; kind: StrikeKind; at: number }>();
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  useFreshFx(fx, (fresh) => {
    setLive((current) => [...current, ...fresh].slice(-LIVE_MAX));
    // Di una raffica si mette in scena solo l'ultimo colpo: i numeri ci sono
    // tutti, ma due scatti sovrapposti sarebbero uno sfarfallio.
    for (const { seq, kind, at } of fresh) if (isStrike(kind)) setStrike({ seq, kind, at });

    const last = fresh[fresh.length - 1].seq;
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setLive((current) => current.filter((e) => e.seq > last));
    }, LIVE_MS);
    timers.current.add(timer);
  });

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  return { live, strike };
}

/**
 * Quando e' cominciata la caduta del boss, 0 se non c'e' niente da mostrare.
 *
 * Lo dicono in due: i punti vita che arrivano a zero sotto gli occhi di chi
 * guarda, e l'evento `bossdown`. Il primo che arriva fa partire la scena, il
 * secondo non la ripete. Riaprire la coda a boss gia' caduto non la rimette.
 */
export function useBossFall(remaining: number | null, live: readonly FxEvent[]): number {
  const [fallAt, setFallAt] = useState(0);
  const sawAlive = useRef(false);
  const downSeq = live.find((e) => e.kind === 'bossdown')?.seq ?? 0;
  const start = () =>
    setFallAt((current) => (Date.now() - current < FALL_MS ? current : Date.now()));

  // Prima del disegno: dopo, si vedrebbe per un attimo lo scrigno gia' aperto
  useLayoutEffect(() => {
    if (remaining === null) return;
    if (remaining > 0) sawAlive.current = true;
    else if (sawAlive.current) {
      sawAlive.current = false;
      start();
    }
  }, [remaining]);

  useLayoutEffect(() => {
    if (downSeq > 0) start();
  }, [downSeq]);

  return fallAt;
}

/** Suona gli effetti nuovi, se l'audio e' acceso */
export function useSounds(fx: FxState, enabled: boolean, pack = '') {
  useFreshFx(fx, (fresh) => {
    // Solo l'ultimo: in una raffica di card, sette note sovrapposte sono
    // rumore, non musica.
    if (enabled) playSound(fresh[fresh.length - 1].kind, pack);
  });
}
