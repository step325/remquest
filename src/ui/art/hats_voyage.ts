/** Cappelli di chi parte e torna ammaccato: pirata ed elmo. */

import { fill, line, outline, oval } from './companions_kit';
import type { Hat } from './hats_kit';

const COCKED = 'M-28 -4Q-26 -13 -16 -14.6Q-9 -24.6 1 -24Q12 -24.4 16.6 -14.6Q26 -13 28 -4Q14 -1.4 0 2.6Q-14 -1.4 -28 -4Z';
const KERCHIEF = 'M-19.5 -3L19.5 -3Q21 1 20 5Q0 1 -20 5Q-21 1 -19.5 -3Z';
const KNOT = 'M17 2Q23 -1 27 3L22 5.6L25.6 12L19 9.6Q16 6 17 2Z';
const PLUME = 'M12 -13Q14 -27 3 -34Q-8 -39 -18 -33Q-13 -32 -11.6 -29.6Q-16 -29.4 -18 -26.6Q-10 -28 -6 -24Q4 -22 8 -12Z';
const SKULL = 'M-6 -12Q-6.4 -18.4 0 -18.6Q6.4 -18.4 6 -12Q5.6 -10 3.6 -9.2L3.4 -6L-3.4 -6L-3.6 -9.2Q-5.6 -10 -6 -12Z';

export const PIRATE_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      outline(KERCHIEF, KNOT),
      fill('bloodMid', KNOT),
      fill('blood', 'M17 2Q23 -1 27 3L22 5.6Q19.6 3.6 17 2Z'),
      fill('blood', KERCHIEF),
      fill('bloodMid', 'M4 -3L19.5 -3Q21 1 20 5Q12 3.2 4 2.8Z'),
      line('bloodLight', 1, 'M-19 2.6Q-12 1 -5 0.6'),
      fill('boneLight', oval(-15, 0.4, 1.1, 1.1) + oval(-9.4, 1.4, 1.1, 1.1) + oval(11, 1.8, 1.1, 1.1) + oval(16.4, 0.8, 1.1, 1.1)),
      outline(PLUME),
      fill('boneLight', PLUME),
      fill('bone', 'M12 -13Q14 -27 3 -34Q9 -24 6 -17Q0 -24 -6 -24Q4 -22 8 -12Z'),
      line('boneDark', 1, 'M9.6 -13Q8 -26 -3 -31.6Q-9 -34 -14 -33M4 -26L4.6 -30M8.6 -20L11.6 -22M-1 -30.6L-5 -27M4.6 -24.6L0 -23.4'),
      outline(COCKED),
      fill('steelDark', COCKED),
      fill('night', 'M16.6 -14.6Q26 -13 28 -4Q14 -1.4 0 2.6Q-6 0.4 -12 -1Q12 -4 16.6 -14.6Z'),
      fill('steelMid', 'M-28 -4Q-26 -13 -16 -14.6Q-9 -24.6 1 -24Q-7 -21 -11 -13Q-20 -11 -23 -4Z'),
      line('steel', 0.9, 'M-14.6 -15.6Q-9 -22.4 -1 -22.8'),
      line('night', 1.1, 'M-13 -13Q-8 -16 -8 -19M13 -13Q9 -16 9.6 -19'),
      line('goldDark', 2.8, 'M-26.4 -5Q-24 -12 -15 -13.2Q-8 -4 0 -3.4Q8 -4 15.6 -13.2Q24 -12 26.4 -5'),
      line('gold', 1.6, 'M-26.4 -5.4Q-24 -12.4 -15 -13.6Q-8 -4.4 0 -3.8Q8 -4.4 15.6 -13.6'),
      line('goldLight', 0.8, 'M-25 -8Q-22 -12.6 -15.4 -13.8M-10 -8.4Q-5 -4.4 0 -4.2'),
      line('goldMid', 1.4, 'M-24 -4.2Q-12 -2 0 1.4Q12 -2 24 -4.2'),
      // Le tibie sono due matite: anche i pirati prendono appunti
      line('void', 4, 'M-9 -5.4L9 -13.6M9 -5.4L-9 -13.6'),
      line('gold', 2, 'M-8.4 -5.7L8.4 -13.3M8.4 -5.7L-8.4 -13.3'),
      line('bloodLight', 2, 'M8.4 -13.3L9 -13.6M-8.4 -13.3L-9 -13.6'),
      outline(SKULL),
      fill('boneLight', SKULL),
      fill('bone', 'M0 -18.6Q6.4 -18.4 6 -12Q5.6 -10 3.6 -9.2L3.4 -6L1 -6Q5 -12 0 -18.6Z'),
      fill('white', oval(-2.6, -16.4, 1.8, 1)),
      fill('void', oval(-2.5, -12.4, 1.7, 1.9) + oval(2.7, -12.4, 1.7, 1.9) + 'M0 -10.4L1 -8.8L-1 -8.8Z'),
      line('void', 0.7, 'M-1.2 -7.8L-1.2 -6.2M1.2 -7.8L1.2 -6.2M3 -18L2 -16L3.4 -15'),
      fill('goldDark', oval(-21, -8.4, 2.6, 2.6)),
      fill('gold', oval(-21.3, -8.7, 1.9, 1.9)),
      fill('goldLight', oval(-21.9, -9.3, 0.8, 0.8)),
    ],
  },
];

const DOME = 'M-20 6Q-23 -9 -15 -17Q-8 -23 0 -23Q8 -23 15 -17Q23 -9 20 6L15 4Q0 0.4 -15 4Z';
const VISOR = 'M-23 -4Q-22 -13 -13 -15.6Q0 -19 13 -15.6Q22 -13 23 -4Q12 -1 0 1Q-12 -1 -23 -4Z';
const CREST = 'M4 -21Q3 -30 -7 -33Q-20 -36 -27 -26Q-23 -28 -21 -26.6Q-27 -23 -27 -15Q-23 -20 -19 -19.4Q-21 -16 -19.6 -12Q-14 -21 -3 -21Z';

export const HELMET_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      outline(CREST),
      fill('blood', CREST),
      fill('bloodMid', 'M4 -21Q3 -30 -7 -33Q0 -27 -4 -24Q-14 -24 -19 -19.4Q-21 -16 -19.6 -12Q-14 -21 -3 -21Z'),
      fill('bloodLight', 'M-7 -33Q-20 -36 -27 -26Q-19 -32 -8 -30.6Z'),
      line('bloodDark', 1, 'M1 -23Q-3 -29 -13 -30M-4 -23.6Q-12 -27 -21 -24M-9 -22.4Q-15 -23 -19 -20'),
      outline(DOME),
      fill('steel', DOME),
      fill('steelMid', 'M15 -17Q23 -9 20 6L15 4Q9 2.4 3 2Q15 -5 15 -17Z'),
      fill('steelDark', 'M20 6L15 4Q0 0.4 -15 4L-20 6L-20.6 2Q0 -4 20.6 2Z'),
      fill('steelLight', 'M-19.6 -5Q-19 -13 -13 -17.4Q-8 -21.4 -1 -21.6Q-12 -17 -15 -5Z'),
      fill('white', 'M-15.6 -13.4Q-12 -18 -7 -19.8Q-12 -15.6 -13.4 -11.6Z'),
      fill('goldDark', 'M-2.6 -24L2.6 -24L3.4 -12L-3.4 -12Z'),
      fill('gold', 'M-2.6 -24L1 -24L1 -12L-3.4 -12Z'),
      fill('goldLight', 'M-2.6 -24L-1 -24L-1.6 -12L-3.4 -12Z'),
      outline(VISOR),
      fill('steel', VISOR),
      fill('steelMid', 'M13 -15.6Q22 -13 23 -4Q12 -1 0 1Q-6 0 -12 -1.4Q13 -3 13 -15.6Z'),
      fill('steelLight', 'M-23 -4Q-22 -13 -13 -15.6Q-6 -17.2 1 -17.2Q-13 -14 -16 -2.4Z'),
      line('white', 1.2, 'M-21 -6.4Q-19.6 -12 -13 -14Q-8 -15.4 -3 -15.8'),
      line('void', 2, 'M-14 -8.6L-4 -7.2M4 -7.2L14 -8.6'),
      line('void', 1.4, 'M-11 -4.6L-5 -3.4M5 -3.4L11 -4.6'),
      line('steelLight', 0.7, 'M-14 -7L-4 -5.6M4 -5.6L14 -7'),
      line('steelDark', 1, 'M0 -16.6L0 -0.4'),
      // Graffi e un bollo: il mostro di ieri mirava alla testa
      line('steelDark', 0.9, 'M8 -13.6L12.6 -10.8M10.4 -14L13.6 -12M-10 -11.6L-7.4 -13'),
      fill('steelDark', oval(16.6, -7.4, 2, 1.5)),
      line('steelLight', 0.7, 'M15 -6.4Q16.6 -5 18.4 -6.4'),
      line('goldMid', 1.6, 'M-21.6 -3.6Q-11 -0.8 0 0.2Q11 -0.8 21.6 -3.6'),
      line('goldLight', 0.8, 'M-21 -4Q-14 -2 -7 -1'),
      fill('goldDark', oval(-19.4, 0.2, 3.2, 3.2) + oval(19.4, 0.2, 3.2, 3.2)),
      fill('gold', oval(-19.8, -0.2, 2.3, 2.3) + oval(19, -0.2, 2.3, 2.3)),
      fill('goldLight', oval(-20.4, -0.9, 0.9, 0.9) + oval(18.4, -0.9, 0.9, 0.9)),
      fill('steelDark', oval(-9, 1, 0.9, 0.9) + oval(9, 1, 0.9, 0.9)),
    ],
  },
];
