/** Corona e cappello da mago: i due pezzi da vetrina alta. */

import type { Shape } from './art';
import { fill, line, outline, oval } from './companions_kit';
import type { Hat } from './hats_kit';

/** La meta' di dietro: si vede fra le punte, e lascia uscire orecchie e fiamme */
const CROWN_BACK = 'M-19 -1L-16 -18L-8 -9L-5 -17L0 -9L5 -17L8 -9L16 -18L19 -1Q0 -8 -19 -1Z';
const CROWN = 'M-19.5 1L-22.5 -17L-13.5 -8L-10.5 -21L-4.5 -9.5L0 -25L4.5 -9.5L10.5 -21L13.5 -8L22.5 -17L19.5 1Q0 8 -19.5 1Z';
const ERMINE = 'M-21 -1.5Q0 5 21 -1.5Q22.5 1 21 4Q0 10 -21 4Q-22.5 1 -21 -1.5Z';
const TIPS = oval(-22.5, -18, 2.3, 2.3) + oval(-10.5, -22, 2.3, 2.3) + oval(10.5, -22, 2.3, 2.3) + oval(22.5, -18, 2.3, 2.3);

const gem = (x: number, y: number, dark: 'bloodMid' | 'skyDark' | 'leafMid', base: 'blood' | 'sky' | 'leaf', light: 'bloodLight' | 'skyLight' | 'leafLight'): Shape[] => [
  fill('goldDark', oval(x, y + 0.4, 3.5, 3.7)),
  fill(dark, `M${x} ${y - 3}L${x + 2.6} ${y}L${x} ${y + 3}L${x - 2.6} ${y}Z`),
  fill(base, `M${x} ${y - 3}L${x + 1.4} ${y}L${x} ${y + 1.4}L${x - 2.6} ${y}Z`),
  fill(light, `M${x} ${y - 3}L${x} ${y - 0.6}L${x - 2.6} ${y}Z`),
];

export const CROWN_HAT: Hat = [
  {
    at: 'head',
    behind: true,
    shapes: [
      outline(CROWN_BACK),
      fill('goldDark', CROWN_BACK),
      fill('goldMid', 'M-16 -18L-8 -9L-9 -6L-15 -4ZM5 -17L8 -9L7 -6L3 -7Z'),
      fill('bloodDark', 'M-18 -4Q0 -12 18 -4L19 0L-19 0Z'),
      line('bloodMid', 1.2, 'M-14 -5L-14 0M-7 -7L-7 0M0 -8L0 0M7 -7L7 0M14 -5L14 0'),
    ],
  },
  {
    at: 'head',
    dy: -1.5,
    shapes: [
      outline(CROWN, TIPS, 'M0 -30.5L3 -26.5L0 -22.5L-3 -26.5Z'),
      fill('gold', CROWN),
      fill('goldMid', 'M4.5 -9.5L10.5 -21L13.5 -8L22.5 -17L19.5 1Q12 4 5 4.4Q9 -2 4.5 -9.5ZM-13.5 -8L-10.5 -21L-9 -11L-11 -3Z'),
      fill('goldDark', 'M22.5 -17L19.5 1L14 2.6Q18 -5 22.5 -17ZM10.5 -21L13.5 -8L11.5 -5Q11.6 -12 10.5 -21ZM0 -25L4.5 -9.5L2.6 -8Z'),
      fill('goldLight', 'M-22.5 -17L-13.5 -8L-14.5 -6.5L-20.6 -12L-18 1.4L-19.5 1ZM0 -25L-4.5 -9.5L-3 -8.4L0 -17Z'),
      line('goldLight', 1, 'M-10.7 -19L-12.6 -9.4M10.3 -18.6L6.4 -10.8'),
      line('goldDark', 0.9, 'M-17.4 -6Q-14.6 -3 -11.6 -4.4M17 -6Q14.6 -3 11.8 -4.4M-4.6 -5Q-7 -2.4 -9 -4.4M4.6 -5Q7 -2.4 9 -4.4'),
      line('goldLight', 0.7, 'M-17.6 -5Q-14.6 -2 -11.4 -3.4M4.8 -4Q7 -1.4 9 -3.4'),
      fill('boneLight', TIPS),
      fill('white', oval(-23.2, -18.7, 0.9, 0.9) + oval(-11.2, -22.7, 0.9, 0.9) + oval(9.8, -22.7, 0.9, 0.9) + oval(21.8, -18.7, 0.9, 0.9)),
      fill('boneDark', 'M-9 -23.4Q-8 -20.6 -10.8 -19.8Q-9.2 -21 -9 -23.4ZM12 -23.4Q13 -20.6 10.2 -19.8Q11.8 -21 12 -23.4ZM24 -19.4Q25 -16.6 22.2 -15.8Q23.8 -17 24 -19.4Z'),
      fill('skyMid', 'M0 -30.5L3 -26.5L0 -22.5L-3 -26.5Z'),
      fill('skyLight', 'M0 -30.5L0 -26L-3 -26.5Z'),
      fill('sky', 'M0 -30.5L3 -26.5L0 -26ZM0 -22.5L0 -26L-3 -26.5Z'),
      ...gem(-13.6, -1.6, 'leafMid', 'leaf', 'leafLight'),
      ...gem(13.6, -1.6, 'skyDark', 'sky', 'skyLight'),
      fill('goldDark', oval(0, -3.6, 5, 5.4)),
      fill('bloodMid', 'M-3 -7L3 -7L4 -3.6L0 1.4L-4 -3.6Z'),
      fill('blood', 'M-3 -7L3 -7L1.8 -4L0 1.4L-4 -3.6Z'),
      fill('bloodLight', 'M-3 -7L1 -7L-1.6 -4.2L-4 -3.6Z'),
      outline(ERMINE),
      fill('ink', ERMINE),
      fill('steelLight', 'M-21.4 2.2Q0 8.4 21.8 0.6Q22 2.4 21 4Q0 10 -21 4Z'),
      line('white', 1.2, 'M-20 -0.2Q-10 3 0 3'),
      line('void', 1.3, 'M-17 1.4L-16.6 3M-10 3L-9.8 4.8M-2.6 4.2L-2.6 6M5 4L4.8 5.8M12 2.6L11.6 4.4M18 0.8L17.4 2.6'),
    ],
  },
];

const CONE = 'M-17 0Q-12 -10 -11 -20Q-11.6 -25.4 -16 -25.6Q-19.6 -25.4 -22 -21.6Q-22.6 -29 -15 -32Q-4 -35 4 -24Q12 -12 17 0Q0 6 -17 0Z';
const BRIM = 'M-29 1Q-27 -4.4 -17 -3.4Q0 1.4 17 -3.4Q27 -4.4 29 1Q24 3.6 15 4.6Q0 7 -15 4.6Q-24 3.6 -29 1Z';
const STAR = (x: number, y: number, r: number) => {
  const q = Math.round(r * 3) / 10;
  return `M${x} ${y - r}L${x + q} ${y - q}L${x + r} ${y}L${x + q} ${y + q}L${x} ${y + r}L${x - q} ${y + q}L${x - r} ${y}L${x - q} ${y - q}Z`;
};

export const WIZARD_HAT: Hat = [
  {
    at: 'head',
    shapes: [
      outline(CONE, BRIM),
      line('goldMid', 1, 'M-22 -21.6L-23 -17'),
      outline(STAR(-23, -13.4, 4)),
      fill('manaMid', CONE),
      fill('manaDark', 'M4 -24Q12 -12 17 0Q8 3 -1 3Q9 -6 4 -24ZM-11 -20Q-11.6 -25.4 -16 -25.6Q-10 -28 -7.6 -22Q-8 -14 -12 -9Z'),
      fill('mana', 'M-17 0Q-12 -10 -11 -20Q-8 -22 -5 -20Q-4 -10 -8 1.8ZM-21.8 -24Q-20.4 -30.6 -13 -31.6Q-8 -32 -4 -29.4Q-13 -30.6 -16 -25.6Q-19.6 -25.4 -22 -21.6Z'),
      fill('manaLight', 'M-17 0Q-12 -10 -11 -20L-9.4 -20.6Q-10 -9 -14 0.8ZM-20.6 -26Q-18.6 -30.6 -12 -31.4Q-17 -29 -18.4 -25.2Z'),
      line('night', 1.1, 'M-9.6 -18Q-3 -16 3 -19M-8 -21.6Q-2 -20.6 1.6 -24M7 -14Q4 -10 -1 -9.6'),
      line('mana', 0.9, 'M-9 -16.8Q-3 -14.8 3.4 -17.8M8 -12.4Q5 -8.6 0 -8.4'),
      // La toppa: qualcuno e' passato troppo vicino a una candela
      fill('skyMid', 'M7.4 -11.4L12.6 -9.4L13 -4.4L7.6 -5.2Z'),
      line('skyLight', 0.8, 'M7 -9.6L8.4 -9.4M9.4 -11.4L9.2 -10M11.4 -10.6L11.2 -9.2M12.2 -7L13.4 -6.8M10.4 -5.6L10.2 -4.2M7 -7.2L8.4 -7'),
      fill('goldMid', 'M-1.6 -17.4Q-6.6 -15.6 -5.4 -10.8Q-3.4 -7 1.2 -8.8Q-3 -9.8 -3 -13Q-3 -15.8 -1.6 -17.4Z'),
      fill('goldLight', 'M-1.6 -17.4Q-6.6 -15.6 -5.4 -10.8Q-5 -14.6 -1.6 -17.4Z'),
      fill('gold', STAR(3.4, -13, 2.6) + STAR(-1, -26.6, 2.2) + STAR(-12.2, -5, 1.8)),
      fill('gold', STAR(-23, -13.4, 4)),
      fill('goldLight', 'M-23 -17.4L-23 -13.4L-27 -13.4L-24.2 -14.6Z'),
      fill('goldDark', 'M-23 -9.4L-23 -13.4L-19 -13.4L-21.8 -12.2Z'),
      fill('goldDark', 'M-16.6 -5.6Q0 0 14.6 -5.6L17.4 0Q0 6 -17.4 0Z'),
      fill('goldMid', 'M-16.6 -5.6Q0 0 14.6 -5.6L16 -2.4Q0 3.4 -17 -2Z'),
      fill('gold', 'M-16.6 -5.6Q-8 -2.6 1 -2.6L1 1Q-9 1 -17 -2Z'),
      fill('manaMid', BRIM),
      fill('mana', 'M-29 1Q-27 -4.4 -17 -3.4Q-6 -0.2 4 -0.6Q-10 1.6 -26 0Z'),
      fill('manaDark', 'M29 1Q24 3.6 15 4.6Q0 7 -15 4.6Q-24 3.6 -29 1Q-12 4.4 4 3.4Q20 2.4 29 1Z'),
      line('manaLight', 1, 'M-27 -1Q-24 -3.4 -17 -2.6Q-10 -0.8 -4 -0.4'),
      line('night', 0.8, 'M20 -2.6L23 1M-21 0.6L-19 3M9 -0.6L10 2.8'),
      outline('M-4.4 -4.8L4.4 -4.8L4.4 2.6L-4.4 2.6Z'),
      fill('gold', 'M-4.4 -4.8L4.4 -4.8L4.4 2.6L-4.4 2.6Z'),
      fill('goldDark', 'M4.4 -4.8L4.4 2.6L-4.4 2.6L-3 1.2L3 1.2L3 -3.4Z'),
      fill('goldLight', 'M-4.4 -4.8L4.4 -4.8L3 -3.4L-3 -3.4L-3 1.2L-4.4 2.6Z'),
      fill('skyMid', 'M-2 -2.6L2 -2.6L2 0.4L-2 0.4Z'),
      fill('skyLight', 'M-2 -2.6L1 -2.6L-2 0Z'),
    ],
  },
];
