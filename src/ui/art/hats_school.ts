/** Cappelli da aula, da cucina e da mattina fredda. */

import { fill, line, outline, oval } from './companions_kit';
import type { Hat } from './hats_kit';

const WOOL = 'M-19.6 2Q-22 -13 -11 -19Q0 -24 11 -19Q22 -13 19.6 2Q0 -4 -19.6 2Z';
const CUFF = 'M-21.4 -2Q0 -9 21.4 -2Q23 2 21.6 6Q0 0 -21.6 6Q-23 2 -21.4 -2Z';
const PUFF = 'M0 -31L3 -28.6L6.6 -28.4L6.4 -25L8 -22L5 -20.4L3.4 -17.6L0 -18.6L-3.4 -17.6L-5 -20.4L-8 -22L-6.4 -25L-6.6 -28.4L-3 -28.6Z';

export const BEANIE_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      outline(WOOL, PUFF),
      fill('skyMid', WOOL),
      fill('skyDark', 'M11 -19Q22 -13 19.6 2Q12 -1 4 -1.6Q15 -8 11 -19Z'),
      fill('sky', 'M-19.6 2Q-22 -13 -11 -19Q-6 -21.4 0 -21.6Q-12 -15 -12 0Z'),
      fill('skyLight', 'M-18.4 -6Q-17 -14 -10 -17.6Q-14.6 -12 -15.6 -5.4Z'),
      line('skyDark', 0.9, 'M-14 -1Q-14.6 -11 -8 -19M-7 -2Q-7.4 -12 -3.4 -20.6M0 -2.4L0 -21M7 -2Q7.4 -12 3.4 -20.6M14 -1Q14.6 -11 8 -19'),
      // Il motivo a denti lo ha fatto qualcuno contando ad alta voce
      fill('boneLight', 'M-19.8 -6L-17 -11L-13.6 -7.4L-10.4 -12.6L-7 -8.6L-3.6 -13.4L0 -9.2L3.6 -13.4L7 -8.6L10.4 -12.6L13.6 -7.4L17 -11L19.8 -6L17 -8L13.6 -4.4L10.4 -9.6L7 -5.6L3.6 -10.4L0 -6.2L-3.6 -10.4L-7 -5.6L-10.4 -9.6L-13.6 -4.4L-17 -8Z'),
      fill('bone', 'M7 -8.6L10.4 -12.6L13.6 -7.4L17 -11L19.8 -6L17 -8L13.6 -4.4L10.4 -9.6L7 -5.6Z'),
      fill('blood', 'M-7 -17L-5.4 -15L-7 -13L-8.6 -15ZM0 -18L1.6 -16L0 -14L-1.6 -16ZM7 -17L8.6 -15L7 -13L5.4 -15Z'),
      outline(CUFF),
      fill('skyMid', CUFF),
      fill('sky', 'M-21.4 -2Q-11 -5.6 0 -5.6L0 1.6Q-11 2 -21.6 6Q-23 2 -21.4 -2Z'),
      fill('skyDark', 'M21.8 2.6Q0 -3.4 -21.8 2.6L-21.6 6Q0 0 21.6 6Z'),
      line('skyDark', 1, 'M-18 -2.8L-18.4 4.2M-14.6 -3.6L-14.8 3.2M-11 -4.4L-11.2 2.4M-7.4 -5L-7.6 1.8M-3.8 -5.2L-3.8 1.6M0 -5.4L0 1.4M3.8 -5.2L3.8 1.6M7.4 -5L7.6 1.8M11 -4.4L11.2 2.4M14.6 -3.6L14.8 3.2M18 -2.8L18.4 4.2'),
      line('skyLight', 1, 'M-20 -1.4L-20.2 2.6M-16.4 -2.6L-16.6 1.6M-12.8 -3.4L-13 0.8M-9.2 -4L-9.4 0.2M-5.6 -4.4L-5.8 -0.2'),
      fill('boneLight', 'M10 -3.6L16.4 -2L16 3L9.8 1.6Z'),
      line('blood', 1.1, 'M11.8 -0.4L12.8 0.8L14.6 -1.4'),
      fill('white', oval(-14, -13.4, 0.7, 0.7) + oval(-3.6, -16, 0.6, 0.6) + oval(3.6, -16, 0.6, 0.6) + oval(-10.4, -15.6, 0.6, 0.6)),
      fill('bloodLight', 'M-7 -17L-7 -15L-8.6 -15ZM0 -18L0 -16L-1.6 -16ZM7 -17L7 -15L5.4 -15Z'),
      fill('flame', PUFF),
      fill('flameDark', 'M6.6 -28.4L6.4 -25L8 -22L5 -20.4L3.4 -17.6L0 -18.6L-3.4 -17.6L-5 -20.4Q4 -20 6.6 -28.4Z'),
      fill('flameLight', 'M0 -31L-3 -28.6L-6.6 -28.4L-6.4 -25L-8 -22Q-4 -27.4 0 -31Z'),
      line('flameDark', 0.9, 'M-3 -26L-1.6 -23.6M1 -28L1.4 -25M3 -24L1.4 -21.6M-3.4 -22L-1.4 -20.4'),
      line('flameLight', 0.9, 'M-1 -27.6L-0.6 -25.6M4 -26.6L3 -25M-5 -24L-4 -22.6'),
      // Un filo tirato: non toccarlo
      line('skyLight', 1, 'M18.6 4Q20.4 6 19 7.6Q18 9 20 9.6'),
    ],
  },
];

const TOQUE = 'M-16 -6Q-28 -9 -25 -19Q-21 -27 -12 -24Q-8 -33 1 -32Q10 -33 13 -25Q23 -27 26 -18Q27 -9 16 -6Z';
const BAND = 'M-19 -9Q0 -4 19 -9L19.4 3Q0 8 -19.4 3Z';

export const CHEF_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      outline('M14 -18L22 -36Q27 -40 28.6 -34.6Q28 -30 24 -30L17 -15Z'),
      fill('woodMid', 'M14 -18L22 -36Q27 -40 28.6 -34.6Q28 -30 24 -30L17 -15Z'),
      fill('woodLight', 'M14.6 -18L22 -34.4Q22.6 -37 25.4 -37.4Q23 -34 22.4 -31.4L16 -17Z'),
      fill('blood', oval(26, -34.4, 1.7, 2)),
      outline(TOQUE, BAND),
      fill('ink', TOQUE),
      fill('steelLight', 'M13 -25Q23 -27 26 -18Q27 -9 16 -6L-6 -6Q14 -8 13 -25ZM-12 -24Q-6 -22 -5 -16Q-10 -20 -14 -18Z'),
      fill('steel', 'M26 -18Q27 -9 16 -6L6 -6Q20 -9 26 -18Z'),
      fill('white', 'M-24 -14Q-24 -23 -14 -22.6Q-20 -19 -20.6 -11ZM-10 -25Q-7 -31.6 0 -30.6Q-6 -27.6 -7 -22Z'),
      line('steel', 1.2, 'M-13 -7Q-16 -12 -14 -17M-6 -6Q-8 -13 -5 -19M3 -5.6Q4 -14 1 -20M11 -6.6Q14 -12 12 -17'),
      line('white', 1, 'M-11.4 -8Q-14 -12 -12.4 -16M4.6 -7Q5.6 -13 3 -18'),
      line('steelMid', 0.8, 'M13 -25Q9 -23 8 -20M-12 -24Q-9 -23 -8 -20'),
      fill('ink', BAND),
      fill('steelLight', 'M19 -9L19.4 3Q8 6 -4 5.4Q10 2 11 -6.8Z'),
      fill('white', 'M-19 -9Q-14 -7.6 -9 -7L-9.6 4.4L-19.4 3Z'),
      line('steel', 0.8, 'M-14 -7.4L-14.4 3.8M-5 -6.6L-5.2 5.2M5 -6.6L5.2 5.2M14 -7.4L14.4 3.8'),
      line('blood', 1.6, 'M-19.2 0.6Q0 5.6 19.2 0.6'),
      line('bloodLight', 0.7, 'M-18.6 0.2Q-10 2.4 -3 2.8'),
      // La macchia di sugo, prova che cucina davvero
      fill('bloodMid', 'M-19 -20Q-15 -22.4 -14.6 -18.6Q-12 -17 -14.6 -15.4L-15 -11.6L-16.6 -15Q-20.6 -16 -19 -20Z'),
      fill('blood', oval(-16.8, -18.4, 1.7, 1.5)),
      fill('bloodLight', oval(-17.4, -19, 0.6, 0.5)),
      fill('leafMid', 'M-3 -2Q-7 -8 -1 -11Q3 -6 -1 -1.6Z'),
      fill('leaf', 'M-2 -2Q-6 -7 -1 -11Q-1 -6 -2 -2Z'),
      fill('leafMid', 'M0 -2Q2 -8 8 -8.4Q8 -2.4 0 -1Z'),
      fill('leafLight', 'M1 -3Q3 -7.4 7.4 -7.8Q4.6 -4.6 1 -3Z'),
      line('leafDark', 0.7, 'M-1.4 -2Q-2 -6 -1 -9.6M0.4 -1.6Q4 -4 7 -7.4'),
    ],
  },
];

const CAP = 'M-18 -11L18 -11L19.6 4Q0 -1.6 -19.6 4Z';
const BOARD = 'M0 -27L31 -17L0 -6.6L-31 -17Z';

export const GRADUATE_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      outline(CAP),
      fill('steelDark', CAP),
      fill('steelMid', 'M-18 -11L-6 -11L-9 0.6L-19.6 4Z'),
      fill('night', 'M8 -11L18 -11L19.6 4Q14 2.2 8 1.6Z'),
      line('steelMid', 0.9, 'M-2 -6L-2.4 0.6M5 -6L5.4 0.8M12 -7L13 2'),
      line('goldMid', 1.6, 'M-19 1.6Q0 -4 19 1.6'),
      line('goldLight', 0.8, 'M-18.6 1Q-10 -1.4 -3 -1.8'),
      outline(BOARD),
      fill('steelDark', 'M-31 -17L0 -6.6L31 -17L31 -14.4L0 -4L-31 -14.4Z'),
      fill('steelMid', BOARD),
      fill('steelDark', 'M31 -17L0 -6.6L-8 -9.2L12 -15.6L16 -21.8Z'),
      fill('steel', 'M0 -27L-31 -17L-26 -15.4L4 -25.6Z'),
      line('steelLight', 0.9, 'M-28 -17.4L0 -26.2'),
      line('steel', 0.7, 'M-24 -14.8L0 -6.8L27 -15.6'),
      line('night', 0.8, 'M0 -24.6L23.6 -17L0 -9L-23.6 -17Z'),
      // Formula scritta a gesso sul tocco, casomai la chiedessero
      line('ink', 0.9, 'M-15 -17.4L-12.4 -16.6L-14.6 -15.6M-10.6 -17L-8 -17.8M-10 -15.6L-7.4 -16.4M-6 -18.4L-3.6 -16M-3.6 -18.6L-6 -15.8'),
      line('void', 3.4, 'M0 -17.4Q16 -19 22.6 -13.6L23 -3'),
      line('goldMid', 1.8, 'M0 -17.4Q16 -19 22.6 -13.6L23 -3'),
      line('goldLight', 0.8, 'M0 -18Q15 -19.4 22 -14.4L22.4 -4'),
      fill('goldDark', oval(0, -16.8, 3.4, 2.2)),
      fill('gold', oval(-0.4, -17.4, 2.7, 1.6)),
      fill('goldLight', oval(-1.2, -17.8, 1, 0.6)),
      outline('M20.4 -4L25.6 -4L27.4 8L18.6 8Z'),
      fill('gold', 'M20.4 -4L25.6 -4L27.4 8L18.6 8Z'),
      fill('goldMid', 'M23.6 -4L25.6 -4L27.4 8L23.8 8Z'),
      line('goldDark', 0.8, 'M21.6 0L20.6 7.6M23 0L23 7.6M24.6 0L25.4 7.6'),
      fill('blood', 'M20 -4.6L26 -4.6L26.2 -1.4L19.8 -1.4Z'),
      fill('bloodLight', 'M20 -4.6L22.6 -4.6L22.4 -1.4L19.8 -1.4Z'),
      fill('leafMid', 'M-22 -15.8L-19 -18.8L-16.6 -17.8L-20 -15.2Z'),
      line('leafLight', 0.7, 'M-21.4 -15.8L-17.4 -18'),
    ],
  },
];
