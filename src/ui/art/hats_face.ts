/** Quello che sta sugli occhi e sulle orecchie. */

import type { Shape } from './art';
import { fill, line, outline, oval, place } from './companions_kit';
import type { Hat } from './hats_kit';

/** Una lente da sole; la seconda e' lo specchio, ma il riflesso no */
const RIM = 'M-10.6 -6.6Q0 -9.4 10.4 -7Q12 -1 8 5Q0 10 -7 6.6Q-12 1 -10.6 -6.6Z';
const GLASS = 'M-8.2 -4.8Q0 -7 8.2 -5.2Q9 -0.6 6.2 3.6Q0 7.4 -5.4 4.6Q-9 0.6 -8.2 -4.8Z';
const FLIP = { sx: -1, sy: 1 };

const lens = (flip: boolean): Shape[] => {
  const turn = flip ? FLIP : {};
  return [
    ...place([outline(RIM), fill('woodDark', RIM)], turn),
    ...place([fill('woodMid', 'M-10.6 -6.6Q0 -9.4 10.4 -7L10 -4.6Q0 -7.6 -10.8 -4Z')], turn),
    ...place([fill('wood', 'M-8.6 -7Q-5 -8 -2 -8.2L-3 -6.8L-8 -5.8ZM4 -8L7.6 -7.6L7 -6L3.6 -6.6ZM-10.6 -1Q-9 1 -8.6 4L-10 1.6ZM9 0L9.8 -3L8.4 2Z')], turn),
    ...place([fill('night', GLASS)], turn),
    ...place([fill('steelDark', 'M-8.2 -4.8Q0 -7 8.2 -5.2L8.2 -1Q-1 -3 -8 1Q-8.6 -2 -8.2 -4.8Z')], turn),
    // Ci si specchia la finestra: fuori e' giorno, purtroppo
    fill('skyMid', 'M-5.4 -4L-0.8 -4.8L-4.4 3L-7 0.4Z'),
    fill('skyLight', 'M-4.4 -3.4L-2 -3.8L-5 2L-6.4 0.4ZM1 -4.4L2.6 -4.6L-0.8 4L-2.2 3.8Z'),
    line('white', 0.8, 'M4.6 2.6L6 0.4'),
    line('woodLight', 0.9, 'M-9.4 -6Q-4 -7.8 1 -7.8'),
  ];
};

export const GLASSES_HAT: Hat = [
  {
    at: 'eyeLeft',
    shapes: [
      line('void', 6, 'M-9 -5L-16 -7'),
      line('woodDark', 3, 'M-9 -5L-16 -7'),
      line('wood', 1, 'M-10 -6L-15.6 -7.6'),
    ],
  },
  {
    at: 'eyes',
    shapes: [
      line('void', 6.4, 'M-6 -3Q0 -6 6 -3'),
      line('woodDark', 3.2, 'M-6 -3Q0 -6 6 -3'),
      line('woodLight', 1, 'M-4 -4.6Q0 -6.2 4 -4.6'),
    ],
  },
  { at: 'eyeRight', shapes: [...lens(true), fill('goldMid', oval(9, -5.8, 1.3, 1)), fill('goldLight', oval(8.7, -6.1, 0.6, 0.5))] },
  { at: 'eyeLeft', shapes: [...lens(false), fill('goldMid', oval(-9, -5.4, 1.3, 1)), fill('goldLight', oval(-9.3, -5.7, 0.6, 0.5))] },
  {
    at: 'eyes',
    shapes: [
      // Il ponte e' tenuto insieme col nastro, come da tradizione
      fill('steel', 'M-2.4 -6.6L2.6 -6.8L2.4 -1.6L-2.2 -1.8Z'),
      fill('ink', 'M-2.4 -6.6L1.8 -6.8L1.4 -2.4L-2.2 -2.2Z'),
      line('steel', 0.6, 'M-1.2 -6.4L-1 -2.4M0.6 -6.5L0.6 -2.4'),
    ],
  },
];

const RING = oval(0, 0, 10.4, 10.8);

export const MONOCLE_HAT: Hat = [
  {
    at: 'chain',
    shapes: [
      // La catenella passa sotto, e finisce in un'ancorina
      line('void', 4, 'M8 8Q15 14 12 21Q10 25 13 28'),
      line('goldDark', 2, 'M8 8Q15 14 12 21Q10 25 13 28'),
      fill('goldLight', oval(10.4, 10.4, 1, 1) + oval(12.6, 13.6, 1, 1) + oval(13, 17.4, 1, 1) + oval(11.8, 21, 1, 1) + oval(11.4, 24.6, 1, 1)),
      outline('M10.6 27L15.6 27L16.4 31.6L13 34L9.8 31.6Z'),
      fill('gold', 'M10.6 27L15.6 27L16.4 31.6L13 34L9.8 31.6Z'),
      fill('goldDark', 'M14 27L15.6 27L16.4 31.6L13 34L12 33.2Z'),
      line('goldDark', 0.8, 'M11.8 29.4L13.4 29.4M11.6 31L13 31'),
    ],
  },
  {
    at: 'eyeRight',
    shapes: [
      fill('skyLight', RING, 0.14),
      fill('white', 'M-7 -2.6Q-5.6 -7.6 -0.6 -8.6L1.6 -8.4Q-3.6 -5.4 -6 1Z', 0.6),
      fill('white', 'M5.4 5.6Q7.6 3.4 8 0.4L8.8 0.6Q8.6 4 6.2 6.6Z', 0.6),
      line('void', 5.6, RING),
      line('goldMid', 2.8, RING),
      line('goldDark', 1, 'M10.8 2.6Q8.6 11.2 0 11.4Q-4.6 11.2 -7.6 8.4'),
      line('gold', 1.7, 'M-10.2 3Q-11.2 -7 -3 -10.2Q5 -12.4 9.4 -5'),
      line('goldLight', 0.9, 'M-10.4 0Q-9.8 -8 -2 -10.6'),
      line('goldDark', 0.8, 'M-8.6 -7L-7.2 -5.8M-5.6 -9.6L-4.6 -8.2M3.4 -10.6L2.8 -9M7.4 -8L6.2 -6.8M10.8 -1.4L9.2 -1.2M-8.4 7L-7 5.8'),
      // La ghiera che lo tiene su, e un rubino di troppo
      outline('M-4 -13.6L4 -13.6L3 -9.6L-3 -9.6Z'),
      fill('goldMid', 'M-4 -13.6L4 -13.6L3 -9.6L-3 -9.6Z'),
      fill('goldLight', 'M-4 -13.6L1 -13.6L0.6 -12.2L-3.6 -12.2Z'),
      fill('bloodMid', oval(0, -11.4, 1.6, 1.4)),
      fill('bloodLight', oval(-0.5, -11.8, 0.7, 0.5)),
      outline(oval(8.6, 7.6, 1.7, 1.7)),
      fill('gold', oval(8.6, 7.6, 1.7, 1.7)),
      fill('goldLight', oval(8.1, 7.1, 0.7, 0.7)),
      line('steel', 0.7, 'M2.6 5.4L4.6 3.4M3.8 6L4.8 5'),
    ],
  },
];

const ARCH = 'M-20 0Q-22.6 -22.6 0 -23Q22.6 -22.6 20 0';
const SHELL = 'M-3 -10Q-8.6 -8.6 -8.6 0Q-8.6 8.6 -3 10L1 9L1 -9Z';
const PAD = 'M0 -10.6Q3.4 -9.6 3.4 0Q3.4 9.6 0 10.6Q-2.4 6 -2.4 0Q-2.4 -6 0 -10.6Z';

const cup = (lit: boolean): Shape[] => [
  outline(SHELL, PAD),
  fill('manaMid', SHELL),
  fill('manaDark', 'M-8.4 3Q-7.6 9 -3 10L1 9L1 5Q-5 6 -8.4 3Z'),
  fill(lit ? 'manaLight' : 'mana', 'M-7.8 -2Q-7.4 -8 -3 -8.8L-1.4 -8.6Q-5.4 -6.6 -6 -1Z'),
  line('manaDark', 0.8, 'M-4.4 -6.4Q-6 -3 -5.4 2'),
  fill('steelDark', PAD),
  fill('steelMid', 'M0 -10.6Q1.8 -10 2.6 -6.6Q0.6 -7 0.6 0Q0.6 6 1.6 9.4L0 10.6Q-2.4 6 -2.4 0Q-2.4 -6 0 -10.6Z'),
  line('steel', 0.8, 'M-0.4 -8.6Q-1.6 -4 -1.4 0'),
  line('night', 0.7, 'M1.8 -5L2.8 -4.4M2 -1.4L3 -1.2M2 2.2L3 2.4M1.8 5.6L2.6 6'),
];

export const HEADPHONES_HAT: Hat = [
  {
    at: 'band',
    shapes: [
      line('void', 8, ARCH),
      line('manaDark', 4.6, ARCH),
      line('manaMid', 3, 'M-20.4 -1Q-22.8 -22.8 0 -23.4Q22.8 -22.8 20.4 -1'),
      line('mana', 1.4, 'M-20.8 -5Q-20.6 -22.4 0 -23.8Q8 -23.6 13 -20.6'),
      line('manaLight', 0.9, 'M-19.4 -13Q-15.4 -22.6 -3 -23.8'),
      line('steelDark', 4.2, 'M-9 -21.8Q0 -23.8 9 -21.8'),
      line('steelMid', 1.6, 'M-8 -22.6Q0 -24.4 8 -22.6'),
      line('steel', 0.7, 'M-6 -23.4L-6 -21M-2 -24L-2 -21.6M2 -24L2 -21.6M6 -23.4L6 -21'),
      line('steelLight', 1.8, 'M-20.4 -4L-21 -8M20.4 -4L21 -8'),
      line('steelDark', 0.7, 'M-21.6 -5.4L-19.6 -5.4M19.6 -5.4L21.6 -5.4M-21.8 -7L-19.8 -7M19.8 -7L21.8 -7'),
    ],
  },
  { at: 'earLeft', dx: -2, shapes: [...cup(true), fill('gold', 'M-5.4 -1.6L-4.6 0L-3 0.2L-4.2 1.4L-4 3L-5.4 2.2L-6.8 3L-6.6 1.4L-7.6 0.2L-6.2 0Z')] },
  {
    at: 'earRight',
    dx: 2,
    shapes: [
      ...place(cup(false), FLIP),
      // La spia accesa: la musica va, il resto del mondo no
      fill('leafLight', oval(5.8, 5, 1.2, 1.2)),
      fill('white', oval(5.5, 4.7, 0.5, 0.5)),
    ],
  },
];
