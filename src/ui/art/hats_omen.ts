/** Aureola e corna: la stessa merce, vista da due uffici diversi. */

import type { Shape } from './art';
import { fill, line, outline, oval, place } from './companions_kit';
import type { Hat } from './hats_kit';

/** Mezzo anello: `up` e' quello che passa dietro la testa */
const HALF = (up: boolean) => (up ? 'M-17 -10Q-17 -16 0 -16Q17 -16 17 -10' : 'M-17 -10Q-17 -4 0 -4Q17 -4 17 -10');
const FEATHER = 'M20 -5Q27 -12 31 -9Q32 -3 24 1L18 4Z';

export const HALO_HAT: Hat = [
  {
    at: 'head',
    behind: true,
    shapes: [
      line('void', 7.4, HALF(true)),
      line('goldDark', 4, HALF(true)),
      line('goldMid', 2.4, 'M-16.6 -11Q-16 -15.6 0 -15.8Q16 -15.6 16.6 -11'),
      line('gold', 1, 'M-15.6 -12Q-13 -15 -3 -15.6'),
    ],
  },
  {
    at: 'head',
    shapes: [
      line('void', 7.8, HALF(false)),
      line('goldMid', 4.4, HALF(false)),
      line('goldDark', 1.4, 'M-15.6 -7.4Q-11 -2.6 0 -2.4Q11 -2.6 15.6 -7.4'),
      line('gold', 2.6, 'M-17 -10.6Q-16.6 -5 0 -4.8Q16.6 -5 17 -10.6'),
      line('goldLight', 1.3, 'M-17 -10.6Q-16 -5.6 -4 -5.2M4 -5.2Q9 -5.4 12 -6.6'),
      line('white', 1.1, 'M-16.4 -9Q-14.6 -6.6 -9.6 -5.8'),
      // Le tacche: ogni promessa mantenuta lascia un segno
      line('goldDark', 0.8, 'M-6 -5.6L-6.2 -3.6M-3 -5.4L-3 -3.2M0 -5.2L0 -3M3 -5.4L3 -3.2M6 -5.6L6.2 -3.6'),
      line('void', 3.4, 'M-24 -19L-21.6 -16.6M0 -25L0 -21.6M24 -19L21.6 -16.6M-12 -23.6L-10.8 -20.6M12 -23.6L10.8 -20.6'),
      line('gold', 1.6, 'M-24 -19L-21.6 -16.6M0 -25L0 -21.6M24 -19L21.6 -16.6'),
      line('goldLight', 1.4, 'M-12 -23.6L-10.8 -20.6M12 -23.6L10.8 -20.6'),
      ...sparkle(-22, -7, 3.4),
      ...sparkle(20, -14, 2.6),
      // La piuma e' di seconda mano
      ...feather(),
    ],
  },
];

function sparkle(x: number, y: number, r: number): Shape[] {
  const star = place([fill('goldLight', 'M0 -1L0.3 -0.3L1 0L0.3 0.3L0 1L-0.3 0.3L-1 0L-0.3 -0.3Z')], { sx: r * 1.3 })[0].d;
  const at = place([fill('goldLight', star)], { x, y })[0].d;
  return [{ d: at, fill: 'void', stroke: 'void', width: 2.4 }, fill('goldLight', at), fill('white', oval(x, y, r * 0.35, r * 0.35))];
}

function feather(): Shape[] {
  const shapes: Shape[] = [
    outline(FEATHER),
    fill('ink', FEATHER),
    fill('steelLight', 'M31 -9Q32 -3 24 1L18 4Q27 -2 31 -9Z'),
    fill('white', 'M20 -5Q25 -10.6 29 -9.6Q24 -6 20.6 -1.6Z'),
    line('steel', 0.8, 'M17 5L29 -8M23 -2L22.6 -5M26 -5L25.8 -8M23 -2L26.4 -2'),
  ];
  return place(shapes, { x: 3.4, y: 0.6, sx: 0.72 });
}

/** Il corno di sinistra; l'altro e' lo specchio, con una punta in meno */
const HORN = 'M-15 3Q-22 -1 -22 -10Q-22 -20 -13 -26Q-15 -18 -12.6 -13Q-10 -7 -4.6 -4Q-6 2 -15 3Z';
const HORN_CHIP = 'M-15 3Q-22 -1 -22 -10Q-22 -17 -17.4 -22L-15.6 -19.6L-14 -20.4Q-14 -16 -12.6 -13Q-10 -7 -4.6 -4Q-6 2 -15 3Z';
const horn = (d: string): Shape[] => [
  outline(d),
  fill('blood', d),
  fill('bloodMid', 'M-14 -17Q-14 -15.6 -12.6 -13Q-10 -7 -4.6 -4Q-6 2 -15 3Q-18 1.4 -19.6 -1Q-11 -1 -14 -17Z'),
  fill('bloodDark', 'M-9.8 -8Q-7.6 -5.4 -4.6 -4Q-6 2 -15 3L-17.4 1.4Q-9 0.4 -9.8 -8Z'),
  fill('bloodLight', 'M-21 -6Q-22 -15 -16.6 -20.6Q-19.6 -13 -18.8 -4Z'),
  line('bloodDark', 1, 'M-21.6 -7.4Q-16 -8.6 -12 -12M-20.4 -3Q-14 -4.6 -10 -8.4M-21.4 -12Q-17.4 -13 -14 -15.6'),
  line('bloodLight', 0.7, 'M-21 -6.2Q-17 -7 -14 -9M-19.6 -1.8Q-15 -3 -12 -5.4'),
];
const BASE = 'M-21 5Q-12 -3.6 0 -4Q12 -3.6 21 5';

export const HORNS_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      ...horn(HORN),
      fill('white', 'M-19.4 -13Q-18.6 -16.4 -16.8 -18.4Q-17.8 -15 -17.8 -12.6Z'),
      ...place(horn(HORN_CHIP), { sx: -1, sy: 1 }),
      // Un anello d'oro sul corno buono, un cerotto su quello scheggiato
      line('void', 4.4, 'M-20 -4.6Q-14 -5.6 -10 -9.6'),
      line('goldMid', 2.6, 'M-20 -4.6Q-14 -5.6 -10 -9.6'),
      line('goldLight', 1, 'M-19.8 -5.2Q-16 -5.8 -13 -7.8'),
      line('woodLight', 3.2, 'M13 -11.4L20.4 -8.6'),
      line('boneLight', 2.4, 'M15.6 -10.4L17.8 -9.6'),
      // Le tiene un cerchietto: il male e' spesso un travestimento
      line('void', 6.4, BASE),
      line('steelDark', 3.2, BASE),
      line('steelMid', 1.6, 'M-20 3.4Q-12 -4 0 -4.6Q12 -4 20 3.4'),
      line('steel', 0.8, 'M-18 1.4Q-10 -4.4 0 -4.9'),
      line('bloodLight', 0.9, 'M-16 1.6L-15 0.8M-10 -1.4L-8.8 -1.8M-3 -3L-1.8 -3M4 -2.9L5.2 -2.8M10.4 -1.2L11.4 -0.7M16 1.6L16.8 2.3'),
    ],
  },
];
