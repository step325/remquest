/** Ghirlanda e fiocco: roba da giorno di festa. */

import type { ColorName, Shape } from './art';
import { fill, line, outline, oval, place } from './companions_kit';
import type { Hat } from './hats_kit';

type Tones = readonly [dark: ColorName, base: ColorName, light: ColorName];

/* I tondini sono tratti lunghi zero: un cerchio vero pesa dieci volte tanto */

/** Cinque petali attorno all'origine */
const PETALS = ['M0 -4.2L0 -4.4', 'M4 -1.3L4.2 -1.4', 'M2.5 3.4L2.6 3.6', 'M-2.5 3.4L-2.6 3.6', 'M-4 -1.3L-4.2 -1.4'];

const bloom = ([dark, base, light]: Tones, x: number, y: number, size: number, turn = 0): Shape[] =>
  place(
    [
      line('void', 9.8, PETALS.join('')),
      line(base, 5.8, PETALS.join('')),
      line(dark, 5.2, PETALS[1] + PETALS[2]),
      line(light, 2.4, 'M-4.6 -2.2L-3.6 -2.6M-0.8 -5.6L0.4 -5.8'),
      line(dark, 0.7, 'M0 -2L0 -5M-1.8 -0.6L-4.6 -1.5M1.8 -0.6L4.6 -1.5M1.2 1.6L2.8 3.9'),
    ],
    { x, y, sx: size, turn },
  );

const HEARTS = 'M-17.6 3L-17.6 3M17.8 3L17.8 3M-9.4 -2.6L-9.4 -2.6M10 -2.6L10 -2.6M0 -4L0 -4';
const VINE = 'M-20 5Q-12 -2.6 0 -3Q12 -2.6 20 5';
const LEAVES = 'M-22 6Q-27 1 -23 -3Q-18 0 -19 4ZM-14 -1Q-17 -7 -12 -10Q-8 -6 -10 -1ZM5 -3Q3 -10 8 -12Q12 -8 9 -3ZM14 0Q17 -7 22 -6Q22 0 18 3ZM-5 -2Q-8 -8 -4 -11Q0 -7 -2 -2Z';

export const FLOWER_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      line('void', 6, VINE),
      outline(LEAVES),
      line('leafDark', 3, VINE),
      line('leafMid', 1.4, 'M-19 3.6Q-12 -3 0 -3.6Q12 -3 19 3.6'),
      fill('leafMid', LEAVES),
      fill('leaf', 'M-22 6Q-27 1 -23 -3Q-22 1 -20 4.6ZM-14 -1Q-17 -7 -12 -10Q-12.6 -5 -11.6 -1ZM5 -3Q3 -10 8 -12Q7 -7 7 -3ZM-5 -2Q-8 -8 -4 -11Q-4 -6 -3.4 -2Z'),
      line('leafDark', 0.7, 'M-20 4L-23 -1.6M-11.6 -2L-12 -8M7 -4L8 -10M17 1L21 -5M-3.4 -3L-4 -9'),
      ...bloom(['bloodMid', 'bloodLight', 'white'], -17.6, 3, 0.86, 10),
      ...bloom(['manaMid', 'mana', 'manaLight'], 17.8, 3, 0.86, 30),
      ...bloom(['goldMid', 'boneLight', 'white'], -9.4, -2.6, 0.86, 40),
      ...bloom(['skyMid', 'skyLight', 'white'], 10, -2.6, 0.9, 0),
      ...bloom(['bloodDark', 'blood', 'bloodLight'], 0, -4, 1.16, -8),
      // I cuori tutti insieme: tre tracciati invece di quindici
      line('goldDark', 4.4, HEARTS),
      line('gold', 3.2, HEARTS),
      line('goldLight', 1.2, 'M-18.2 2.4L-18.2 2.4M17.2 2.4L17.2 2.4M-10 -3.2L-10 -3.2M9.4 -3.2L9.4 -3.2M-0.7 -4.7L-0.7 -4.7'),
      // Un'ape arrivata prima delle lezioni
      outline(oval(13.4, -10.6, 2.8, 2)),
      fill('skyLight', oval(12, -13.2, 1.5, 2) + oval(14.8, -13.2, 1.5, 2)),
      fill('gold', oval(13.4, -10.6, 2.8, 2)),
      line('void', 0.9, 'M12.6 -12.2L12.6 -9M14.4 -12.2L14.4 -9'),
      fill('skyLight', 'M-19.6 0.2Q-18.6 1.8 -19.6 2.4Q-20.8 1.8 -19.6 0.2Z'),
    ],
  },
];

const LOOP = 'M-2 -2Q-9 -13 -17 -10Q-20.6 -2 -16.6 8Q-8 9 -2 3Z';
const TAILS = 'M-2 1L-11 11L-7.4 11L-5.6 14L1 4ZM2 1L11 10L7.6 10.6L6.4 13.6L-1 4Z';
const loop = (light: boolean): Shape[] => [
  fill(light ? 'blood' : 'bloodMid', LOOP),
  fill(light ? 'bloodMid' : 'bloodDark', 'M-2 3Q-8 9 -16.6 8Q-18 5 -18.6 1.6Q-10 5 -2 0Z'),
  fill('bloodDark', 'M-2 -1Q-9 -6.4 -13 -4.6Q-14 0 -12 3.6Q-7 3.6 -2 1.4Z'),
  fill(light ? 'bloodLight' : 'blood', 'M-4.4 -5.4Q-10 -11.6 -16.4 -9.4Q-18 -6 -18 -2Q-15.6 -8.6 -4.4 -5.4Z'),
  line(light ? 'bloodLight' : 'blood', 0.9, 'M-3 0Q-7 -2.6 -11 -2.4M-3 1Q-7 2 -10.6 1.8'),
  fill('boneLight', oval(-15.6, 4.4, 1.1, 1.1) + oval(-15.8, -5.4, 1.1, 1.1) + oval(-10, 6.2, 1.1, 1.1) + oval(-10.4, -8.2, 1.1, 1.1)),
];

export const BOW_HAT: Hat = [
  {
    at: 'head',
    dx: 13,
    dy: -6.5,
    turn: 14,
    scale: 0.8,
    shapes: [
      outline(TAILS),
      fill('bloodMid', TAILS),
      fill('blood', 'M-2 1L-11 11L-9 11L0 3Z'),
      fill('bloodDark', 'M2 1L11 10L9 10.4L0 3.6Z'),
      line('boneLight', 0.8, 'M-9 10L-1.6 2.6M9 9L2 2.4'),
      outline(LOOP),
      ...loop(true),
      ...place([outline(LOOP), ...loop(false)], { sx: -1, sy: 1 }),
      outline('M-4 -4Q0 -6 4 -4Q5 0 4 4.4Q0 6 -4 4.4Q-5 0 -4 -4Z'),
      fill('blood', 'M-4 -4Q0 -6 4 -4Q5 0 4 4.4Q0 6 -4 4.4Q-5 0 -4 -4Z'),
      fill('bloodMid', 'M2 -4.8L4 -4Q5 0 4 4.4Q0 6 -4 4.4Q2 3 2 -4.8Z'),
      fill('bloodLight', 'M-4 -4Q-2 -5 0 -5Q-2.6 -2 -2.8 2L-4.2 2Q-4.7 -1 -4 -4Z'),
      // Il campanellino: cosi' si sente arrivare
      outline(oval(0, 7, 2.8, 2.8)),
      fill('gold', oval(0, 7, 2.8, 2.8)),
      fill('goldDark', 'M2.8 7Q2.8 9.8 0 9.8Q-2 9.8 -2.6 8Q1 8.6 2.8 7Z'),
      fill('goldLight', oval(-0.9, 5.9, 0.9, 0.8)),
      line('void', 0.8, 'M-1.4 8L1.4 8M0 8L0 9.4'),
    ],
  },
];
