/**
 * Le figure in vetrina per gli accessori, per identificativo d'articolo.
 *
 * Non sono disegni a parte: e' lo stesso accessorio, indossato da un
 * manichino invisibile e ingrandito finche' riempie la tela. Quello che si
 * vede in vetrina e' per forza quello che si porta a casa.
 */

import type { Anchor } from './anchors';
import { type Art, ART_SIZE, type Shape, art } from './art';
import { place } from './companions_kit';
import type { Face } from './hats_fit';
import { type Hat, dress } from './hats_kit';
import { HAT_STANDS } from './hats_stands';
import { HAT_PARTS } from './hats_worn';

const DUMMY: Anchor = { head: [32, 14], eyes: [32, 30], neck: [32, 32], width: 40, tilt: 0 };
const DUMMY_FACE: Face = { span: 20, left: 12, right: 52, neckWidth: 40 };
const MARGIN = 1.5;

/** Il rettangolo che contiene i tracciati, contorno compreso */
function bounds(shapes: readonly Shape[]) {
  const box = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
  for (const { d, stroke, width = 2 } of shapes) {
    const pad = stroke ? width / 2 : 0;
    for (const [, x, y] of d.matchAll(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g)) {
      box.left = Math.min(box.left, Number(x) - pad);
      box.right = Math.max(box.right, Number(x) + pad);
      box.top = Math.min(box.top, Number(y) - pad);
      box.bottom = Math.max(box.bottom, Number(y) + pad);
    }
  }
  return box;
}

function onDisplay(hat: Hat, stand: readonly Shape[] = []): Art {
  const { shapes } = dress(art(stand), hat, DUMMY, DUMMY_FACE);
  const { left, top, right, bottom } = bounds(shapes);
  const zoom = (ART_SIZE - MARGIN * 2) / Math.max(right - left, bottom - top);
  const where = {
    x: ART_SIZE / 2 - ((left + right) / 2) * zoom,
    y: ART_SIZE / 2 - ((top + bottom) / 2) * zoom,
    sx: zoom,
  };
  return art(place(shapes, where).map((s) => (s.stroke ? { ...s, width: Math.round((s.width ?? 2) * zoom * 10) / 10 } : s)));
}

export const HAT_ITEM_ART: Readonly<Record<string, Art>> = Object.fromEntries(
  Object.entries(HAT_PARTS).map(([id, hat]) => [id, onDisplay(hat, HAT_STANDS[id])]),
);
