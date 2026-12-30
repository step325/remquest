/** Sciarpa e mantello: si attaccano al collo, non alla testa. */

import type { Shape } from './art';
import { fill, line, outline, oval } from './companions_kit';
import type { Hat } from './hats_kit';

const WRAP = 'M-20.4 -6.4Q0 2.6 20.4 -6.4Q23.6 -1 20.6 3.6Q0 12.6 -20.6 3.6Q-23.6 -1 -20.4 -6.4Z';
const TAIL = 'M-5.6 0L5.4 0L7.4 19L-7 19Z';

const TAIL_ART: readonly Shape[] = [
  line('void', 4.4, 'M-6 19L-6.4 24M-2 19.6L-2.2 25M2 19.6L2 25M6 19L6.4 24'),
  outline(TAIL),
  fill('blood', TAIL),
  fill('bloodMid', 'M2.4 0L5.4 0L7.4 19L2 19Z'),
  fill('boneLight', 'M-6 5L6 5L6.5 9.4L-6.3 9.4ZM-6.7 13L6.8 13L7.2 16L-6.9 16Z'),
  fill('bone', 'M2.3 5L6 5L6.5 9.4L2.2 9.4ZM2.1 13L6.8 13L7.2 16L2 16Z'),
  line('bloodLight', 0.9, 'M-4.6 1L-5 4.4M-5.4 10L-5.8 12.6'),
  line('bloodMid', 0.7, 'M-2.6 1.6L-1.6 2.8L-0.6 1.6M-2.8 10.4L-1.8 11.6L-0.8 10.4'),
  line('boneDark', 0.7, 'M-3 6.4L-2 7.8L-1 6.4M-3.4 14L-2.4 15.2L-1.4 14M1 6.4L2 7.8L3 6.4'),
  line('blood', 2, 'M-6 19L-6.4 24M-2 19.6L-2.2 25M2 19.6L2 25M6 19L6.4 24'),
  line('bloodLight', 0.8, 'M-6.4 19.6L-6.8 23M-2.4 20L-2.6 24'),
];

const KNOT = 'M-6 -3Q0 -6 6 -3Q8 2 6 7Q0 10 -6 7Q-8 2 -6 -3Z';

export const SCARF_HAT: Hat = [
  // Dormendo la coda non puo' pendere: si allunga per terra
  { at: 'hang', dx: -10, dy: 2, turn: 6, when: 'hangs', shapes: TAIL_ART },
  { at: 'neck', dx: -18, dy: 1, turn: 76, scale: 0.72, when: 'lies', shapes: TAIL_ART },
  {
    at: 'neck',
    shapes: [
      outline(WRAP),
      fill('blood', WRAP),
      fill('boneLight', 'M-17 -5L-12.4 -3.4L-13 6.4L-17.8 4.8ZM1 -2L6 -2.4L6.4 7.6L1 8Z'),
      fill('bone', 'M13.4 -3.8L17.6 -5.2L18 4.6L13.8 6.2Z'),
      fill('bloodMid', 'M20.4 -6.4Q23.6 -1 20.6 3.6Q0 12.6 -20.6 3.6Q-22 1.4 -22 -1Q0 9 20.4 -6.4Z', 0.75),
      line('bloodMid', 1, 'M-21 -1.4Q0 7 21 -1.4'),
      line('bloodLight', 1.2, 'M-19.6 -4.6Q-10 -0.6 0 -0.4'),
      line('bloodDark', 0.7, 'M-10 -1L-9 0.6L-8 -1M-6 -0.4L-5 1.2L-4 -0.4M9 -1L10 0.6L11 -1M-10 6L-9 7.4L-8 6M9 5.8L10 7.2L11 5.8'),
      line('boneDark', 0.7, 'M-16 -2.4L-15 -0.8L-14 -2.2M2.6 0L3.6 1.6L4.6 0M14.6 -1.8L15.6 -0.2L16.6 -2'),
    ],
  },
  {
    at: 'neck',
    dx: -10,
    dy: 0.6,
    scale: 0.9,
    shapes: [
      outline(KNOT),
      fill('blood', KNOT),
      fill('bloodMid', 'M3 -4.4L6 -3Q8 2 6 7Q0 10 -6 7Q4 6 3 -4.4Z'),
      fill('bloodLight', 'M-6 -3Q-3 -4.6 0 -4.8Q-4 -1 -4.6 4L-6.8 4Q-7.2 0 -6 -3Z'),
      line('bloodDark', 0.9, 'M-2 -3.6Q0 1 -1.4 7M2 -3Q3.4 1 2 6'),
      // La spilla del corso: l'hanno data a tutti, lui ci tiene
      fill('goldDark', oval(0.6, 1.9, 2.4, 2.4)),
      fill('gold', oval(0.2, 1.4, 2, 2)),
      fill('goldLight', oval(-0.4, 0.8, 0.8, 0.8)),
    ],
  },
];

/** Dal colletto alzato fino a terra, piu' largo dalla parte del vento */
const CLOAK = 'M-19 -8L-27 -14Q-25 -2 -23 8Q-27 20 -34 33L-25 31L-18 34.4L-9 32L0 34.4L9 32L18 34.4L25 31L31 33Q26 20 23 8Q25 -2 27 -14L19 -8Q15 11 0 11Q-15 11 -19 -8Z';
const COLLAR = 'M-19 -8L-27 -14Q-25.6 -3 -23 8L-15 14ZM19 -8L27 -14Q25.6 -3 23 8L15 14Z';

export const CAPE_HAT: Hat = [
  {
    at: 'back',
    behind: true,
    shapes: [
      outline(CLOAK),
      fill('bloodMid', CLOAK),
      fill('bloodDark', 'M23 8Q26 20 31 33L25 31L18 34.4L9 32L0 34.4L-6 32.8Q14 26 23 8ZM-17 10L-22 30L-18 34.4L-13 33Z'),
      fill('blood', 'M-23 8Q-27 20 -34 33L-27 31.4Q-21 20 -18 9Z'),
      line('bloodLight', 1.1, 'M-23.6 10Q-27 20 -32 30.6'),
      line('blood', 1.2, 'M-14 14Q-15 24 -18 32M21 14Q23 22 26 30'),
      line('goldMid', 1.7, 'M-33 32L-25 30L-18 33.4L-9 31L0 33.4L9 31L18 33.4L25 30L30.4 32'),
      line('goldLight', 0.8, 'M-32 31.4L-25 29.6L-18 32.8L-9 30.6'),
      fill('manaDark', COLLAR),
      fill('manaMid', 'M-19 -8L-27 -14Q-25.8 -5 -24 3L-19 3Z'),
      line('mana', 1, 'M-25.4 -11.6Q-24.4 -3 -22.4 5'),
      line('goldMid', 1.6, 'M-19 -8L-27 -14Q-25.6 -3 -23 8M19 -8L27 -14Q25.6 -3 23 8'),
      line('goldLight', 0.8, 'M-19.6 -8.6L-26.6 -13.6Q-25.4 -5 -23.6 3'),
      // Un rammendo e due stelle: ha visto qualche inverno
      line('boneLight', 0.9, 'M-26 21L-23.6 22.6M-25.6 23.4L-24 20.6M-27 24.6L-24.6 26M25 21.6L27 23.4M27.4 21.4L25.2 24'),
      fill('gold', oval(26.4, 28, 1, 1) + oval(-29.4, 28.6, 1, 1) + oval(22.6, 14, 1, 1)),
    ],
  },
  {
    at: 'neck',
    shapes: [
      line('void', 7, 'M-20 -5.4Q-10 1 0 1.6Q10 1 20 -5.4'),
      line('bloodMid', 4, 'M-20 -5.4Q-10 1 0 1.6Q10 1 20 -5.4'),
      line('blood', 2, 'M-20 -6.2Q-10 0 0 0.6'),
      line('goldMid', 1, 'M-19.6 -4Q-10 2.4 0 3Q10 2.4 19.6 -4'),
      line('goldLight', 0.7, 'M-19 -4.4Q-12 0.4 -5 2'),
    ],
  },
  { at: 'hang', dy: 2, scale: 0.95, when: 'hangs', shapes: clasp() },
  { at: 'neck', dy: 1, scale: 0.6, when: 'lies', shapes: clasp() },
];

function clasp(): Shape[] {
  return [
    outline(oval(0, 0, 6.4, 6.8)),
    fill('goldMid', oval(0, 0, 6.4, 6.8)),
    fill('goldDark', 'M6.4 0Q6.4 6.8 0 6.8Q-4 6.8 -5.8 3Q3 4.6 6.4 0Z'),
    line('goldLight', 1.1, 'M-5.4 1Q-5.6 -5 0.6 -5.8'),
    fill('void', oval(0, 0, 3.9, 4.2)),
    fill('skyMid', oval(0, 0, 3.4, 3.7)),
    fill('sky', 'M-3.4 0Q-3.4 -3.7 0 -3.7Q2 -3.6 3 -1.8Q-1 -1 -2 2.8Q-3.4 1.8 -3.4 0Z'),
    fill('white', oval(-1.2, -1.5, 1, 0.9)),
  ];
}
