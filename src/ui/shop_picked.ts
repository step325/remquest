/** Quale casella e' aperta, senza che la pagina scappi da sotto il dito. */

import { useLayoutEffect, useRef, useState } from 'react';
import { DETAIL_ID } from './shop_tile';

export function usePicked(onTouched: (id: string) => void) {
  const [picked, setPicked] = useState<string | null>(null);
  const touched = useRef<{ tile: HTMLElement; top: number } | null>(null);

  const onPick = (id: string, tile: HTMLElement) => {
    touched.current = { tile, top: tile.getBoundingClientRect().top };
    setPicked(picked === id ? null : id);
    onTouched(id);
  };

  // Il dettaglio che si chiude piu' in alto si porta via la sua altezza: la
  // casella appena toccata deve restare sotto il dito.
  useLayoutEffect(() => {
    const last = touched.current;
    if (!last) return;
    touched.current = null;
    const box = last.tile.closest('.rq-scroll');
    if (box) box.scrollTop += last.tile.getBoundingClientRect().top - last.top;
    document.getElementById(DETAIL_ID)?.scrollIntoView({ block: 'nearest' });
  }, [picked]);

  return { picked, onPick, close: () => setPicked(null) };
}
