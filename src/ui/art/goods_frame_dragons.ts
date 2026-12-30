/** I due draghi: si contendono la stessa perla da prima che esistesse lo stemma. */

import type { Art, ColorName, Shape } from './art';
import { type Spot, arc, around, band, each, frame, path, placed, spoke } from './goods_frames_kit';
import { disc, fill, line, outline } from './props_base';

interface Hide { dark: ColorName; mid: ColorName; base: ColorName; light: ColorName }
const RED: Hide = { dark: 'bloodDark', mid: 'bloodMid', base: 'blood', light: 'bloodLight' };
const BLUE: Hide = { dark: 'skyDark', mid: 'skyMid', base: 'sky', light: 'skyLight' };

/** Il corpo s'assottiglia verso la coda, e ondeggia un poco */
const thick = (t: number): number => 1 + 3.2 * Math.sin(Math.min(1, t * 1.25) * (Math.PI / 2));
const mid = (t: number): number => 26 + Math.sin(t * Math.PI * 5) * 1.2;

const HEAD = 'M-6 5L-6.6 0L-3 -4.4L1 -5L4 -3L10 -2.2L12 0L11.4 2L5 3.4L11 4.4L9.6 6.6L2 7L-2 8Z';

/** La testa, che guarda a destra; quella di sinistra e' la stessa, voltata */
const head = (h: Hide): readonly Shape[] => [
  outline(`${HEAD}M-3 -4L-8 -8.6L-1 -6.4ZM0 -5L-2.6 -10L3 -5.4Z`, 2.8),
  fill('M-3 -3L-8 -8.6L-1 -6.4ZM0 -4.4L-2.6 -10L3 -4.6Z', 'boneLight'),
  fill(HEAD, h.mid),
  fill('M-6 5L-6.6 0L-3 -4.4L1 -5L4 -3L10 -2.2L12 0L5 1.4L0 1L-3 5Z', h.base),
  fill('M-6.6 0L-3 -4.4L1 -5L4 -3L10 -2.2L4 -1.4L0 -3L-4 -1Z', h.light),
  // Fauci
  fill('M3 2.8L11.4 2L5 3.4L11 4.4L4 5Z', 'void'),
  fill('M9.6 2L9 4L8 2.2ZM6.6 2.4L6 4L5 2.6ZM8.6 4.6L8 3.2L7.2 4.7Z', 'white'),
  fill('M-0.6 -1.8L3.6 -1.4L1.4 0.6Z', 'void'),
  line('M1.4 -0.9V-0.8', 'goldLight', 1.4),
  line('M9.8 -0.6V-0.5', h.dark, 1.2),
  // Barbigli e guancia a pinna
  fill('M-6 5L-9.6 3.6L-7 2.4L-10 0L-6.4 0Z', h.dark),
  line('M-3 3.4L-1 5M-4.4 1.6L-3 2.4', h.dark, 0.9),
];

/** `side` vale -1 per il drago che sale da sinistra, 1 per quello di destra */
function dragon(h: Hide, side: -1 | 1): readonly Shape[] {
  // Dalla coda, oltre il centro in basso, alla spalla in alto
  const [from, to] = [180 + side * 19, 180 - side * 146];
  const at = (t: number): number => from + (to - from) * t;
  const stops = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  const spines = stops.map((t): Spot => spoke(at(t), mid(t) + thick(t) * 0.8, 0.5 + t * 0.4, side * 24));
  const body = band(from, to, (t) => mid(t) - thick(t), (t) => mid(t) + thick(t), 22);
  const [tx, ty] = around(from, 26);
  const tail = 'M0 2L-3.4 -1L0 -7L3.4 -1Z';
  const tip: Spot = { x: tx, y: ty, turn: side * 82 };

  return [
    outline(body + each('M-2 0L0.6 -5L2 0Z', spines) + each(tail, [tip]), 2.8),
    fill(each('M-2 0L0.6 -5L2 0Z', spines) + each(tail, [tip]), 'goldMid'),
    line(each('M-1 -0.6L0.4 -4', spines), 'goldLight', 0.9),
    fill(body, h.mid),
    fill(band(from, to, (t) => mid(t) + thick(t) * 0.05, (t) => mid(t) + thick(t), 15), h.base),
    line(path(arc(at(0.2), to, 28.2, 9), false), h.light, 1),
    // Le piastre del ventre, dalla parte dello stemma
    line(stops.flatMap((t) => [t - 0.04, t + 0.01]).map((t) =>
      path([around(at(t), mid(t) - thick(t) * 0.86), around(at(t + 0.02), mid(t) - thick(t) * 0.2)], false)).join(''), 'bone', 1.1),
    line(stops.map((t) => path([around(at(t - 0.02), mid(t) + thick(t) * 0.2), around(at(t + 0.012), mid(t) + thick(t) * 0.5), around(at(t - 0.02), mid(t) + thick(t) * 0.8)], false)).join(''), h.dark, 0.9),
  ];
}

const CLAW = 'M-4 0L-1 -2.6L3 -2.4L6.6 -4L5 -1.4L8 -0.6L5 0.6L7 2.8L2.6 2L-2 3Z';
const claw = (h: Hide): readonly Shape[] => [
  outline(CLAW, 2.4),
  fill(CLAW, h.base),
  fill('M3.6 -2.6L6.6 -4L5 -1.4ZM5 -1.3L8 -0.6L5 0.5ZM3.6 1.8L7 2.8L5 0.8Z', 'boneLight'),
];

/** Specchia una figurina: qui le teste si guardano */
const flipped = (shapes: readonly Shape[]): Shape[] =>
  shapes.map((s) => ({ ...s, d: s.d.replace(/([MLHQ ])(-?[\d.]+)( -?[\d.]+)/g, (_, c: string, x: string, y: string) => `${c}${-Number(x)}${y}`) }));

export const DRAGONS_ART: Art = frame([
  ...dragon(BLUE, 1),
  ...dragon(RED, -1),
  ...placed(claw(RED), { x: 6.4, y: 38, turn: -8 }),
  ...placed(flipped(claw(BLUE)), { x: 57.6, y: 38, turn: 8 }),
  ...placed(head(RED), { x: 12.6, y: 9.6 }),
  ...placed(flipped(head(BLUE)), { x: 51.4, y: 9.6 }),
  // La perla: nessuno dei due ricorda piu' a cosa serve
  line('M32 0.8V0.9M26.4 2.4L27.4 3.4M37.6 2.4L36.6 3.4', 'goldLight', 1.2),
  outline(disc(32, 6, 3.6), 2.4),
  fill(disc(32, 6, 3.6), 'mana'),
  fill('M28.4 6A3.6 3.6 0 0 1 34 3Q30 4 30.4 8.8Q28.4 8 28.4 6Z', 'manaLight'),
  line('M30.6 4.6V4.7', 'white', 1.4),
  // Una cicatrice: quell'anno la perla l'aveva l'altro
  line('M4.4 27L8 29.6M5.6 30.4L7 26.6', 'bloodLight', 0.9),
]);
