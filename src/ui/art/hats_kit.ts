/**
 * Come un accessorio finisce addosso a un compagno.
 *
 * Ogni pezzo e' disegnato attorno all'origine, in uno spazio suo largo 40
 * unita', e dice a quale punto si attacca. Vestire vuol dire fondere i pezzi
 * nella figura, non sovrapporre un secondo disegno: cosi' respiro, scatto e
 * scia li muovono insieme, e niente puo' restare indietro.
 */

import type { Anchor } from './anchors';
import type { Art, Shape } from './art';
import { placePath } from './companions_kit';
import type { Face } from './hats_fit';

/** Dove si attacca un pezzo; `band` e `back` si tirano a misura della testa */
export type Spot = 'head' | 'eyes' | 'neck' | 'eyeLeft' | 'eyeRight' | 'earLeft' | 'earRight' | 'band' | 'back' | 'hang' | 'chain';

export interface Part {
  readonly at: Spot;
  readonly shapes: readonly Shape[];
  /** Dietro la figura invece che davanti */
  readonly behind?: boolean;
  /** Scostamento dal punto, nelle unita' del pezzo */
  readonly dx?: number;
  readonly dy?: number;
  readonly turn?: number;
  /** Grandezza rispetto alla misura naturale del punto */
  readonly scale?: number;
  /** Solo se sotto il collo c'e' posto per pendere, o solo se non ce n'e' */
  readonly when?: 'hangs' | 'lies';
}

export type Hat = readonly Part[];

interface Spotted {
  readonly x: number;
  readonly y: number;
  readonly sx: number;
  readonly sy?: number;
}

const GROUND = 60;
/** Quanto e' lungo, nel suo spazio, cio' che pende dal collo */
const HANG = 28;
/** Sotto questa altezza una coda di sciarpa sarebbe un moncherino */
const ROOM = 11;
/** La lente non supera mai la meta' della distanza fra gli occhi */
const LENS = 8.4;

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

/** Chi ha il mento a terra porta la sciarpa schiacciata, non sotto il pavimento */
function neckSpot({ neck: [x, y] }: Anchor, { neckWidth }: Face): Spotted {
  const tall = clamp(neckWidth / 40, 0.55, 0.8);
  const sy = Math.max(0.5, Math.min(tall, (GROUND - 1 - y) / 8));
  return { x, y: Math.min(y, GROUND - 1 - sy * 8), sx: neckWidth / 40, sy };
}

function spotted(at: Spot, a: Anchor, f: Face): Spotted {
  const [ex, ey] = a.eyes;
  const wide = (f.right - f.left) / 40;
  const middle = (f.left + f.right) / 2;
  const lens = Math.min(f.span / 2, LENS) / 10;
  const glassY = ey + (f.slip ?? 0);
  const lean = Math.sin(((f.cant ?? a.tilt) * Math.PI) / 180) * (f.span / 2);
  switch (at) {
    case 'head': return { x: a.head[0], y: a.head[1], sx: Math.min(a.width, 34) / 40 };
    case 'eyes': return { x: ex, y: glassY, sx: lens };
    case 'eyeLeft': return { x: ex - f.span / 2, y: glassY - lean, sx: lens };
    case 'eyeRight': return { x: ex + f.span / 2, y: glassY + lean, sx: lens };
    case 'chain': return { x: ex + f.span / 2, y: glassY + lean, sx: lens, sy: Math.min(lens, (GROUND - glassY) / 36) };
    case 'earLeft': return { x: f.left, y: ey, sx: clamp(wide, 0.7, 0.95) };
    case 'earRight': return { x: f.right, y: ey, sx: clamp(wide, 0.7, 0.95) };
    case 'band': return { x: middle, y: ey, sx: wide, sy: (ey - a.head[1]) / 20 };
    case 'back': return { x: middle, y: ey, sx: Math.min(wide, 1.05), sy: (GROUND - ey) / 34 };
    case 'neck': return neckSpot(a, f);
    case 'hang': return { x: a.neck[0], y: a.neck[1], sx: clamp((GROUND - a.neck[1]) / HANG, 0.4, 0.8) };
  }
}

const tenth = (n: number) => Math.round(n * 10) / 10;

/** Il contorno resta spesso uguale: e' quello che lega il pezzo alla figura */
const strokeOf = (s: Shape, k: number): number | undefined => {
  if (!s.stroke) return undefined;
  return s.fill === 'void' ? s.width : tenth(Math.max(0.5, (s.width ?? 2) * k));
};

/** Sciarpa e mantello seguono il corpo, gli occhiali gli occhi, il resto la testa */
function tiltOf(at: Spot, a: Anchor, f: Face): number {
  if (at === 'neck' || at === 'hang' || at === 'back' || at === 'chain') return 0;
  return at === 'eyes' || at === 'eyeLeft' || at === 'eyeRight' ? (f.cant ?? a.tilt) : a.tilt;
}

function putOn(part: Part, a: Anchor, f: Face): Shape[] {
  const spot = spotted(part.at, a, f);
  const zoom = part.scale ?? 1;
  const [sx, sy] = [spot.sx * zoom, (spot.sy ?? spot.sx) * zoom];
  const tilt = tiltOf(part.at, a, f);
  const local = { x: part.dx, y: part.dy, turn: part.turn };
  return part.shapes.map((s) => ({
    ...s,
    d: placePath(placePath(s.d, local), { x: spot.x, y: spot.y, turn: tilt, sx, sy }),
    width: strokeOf(s, Math.min(sx, sy)),
  }));
}

/** La figura con l'accessorio addosso, in un disegno solo */
export function dress(figure: Art, hat: Hat, a: Anchor, f: Face): Art {
  const pose = GROUND - a.neck[1] >= ROOM ? 'hangs' : 'lies';
  const worn = hat.filter((p) => !p.when || p.when === pose);
  const layer = (behind: boolean) =>
    worn.filter((p) => (p.behind ?? false) === behind).flatMap((p) => putOn(p, a, f));
  return { ...figure, shapes: [...layer(true), ...figure.shapes, ...layer(false)] };
}
