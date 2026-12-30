/** Ombra: quattro artigli insieme. La ferita e' nera, e dentro si vede qualcosa. */

import { art } from './art';
import { DIAGONAL, SWING, type Arc, type StrikeArt, crossed, paint, rim, scatter, sickle, trace } from './strikes_kit';

/* Il corpo e' nero: su fondo scuro lo tiene in vita solo il bordo viola */
const claw = (arc: Arc, thick: number, out: number, from = 0, to = 1) => ({
  glow: sickle(arc, thick, from, to, out),
  dark: sickle(arc, thick * 0.74, from + 0.03, to - 0.03, out - thick * 0.05),
  shine: sickle(arc, thick * 0.16, from + 0.1, to - 0.22, out - thick * 0.02),
  tears: sickle(arc, thick * 0.12, from + 0.3, to - 0.1, out - thick * 0.3),
});
type Claw = ReturnType<typeof claw>;

const rip = (claws: readonly Claw[]) => {
  const all = (part: keyof Claw) => claws.map((c) => c[part]).join('');
  return [
    rim('manaDark', all('glow'), 3),
    paint('mana', all('glow')),
    paint('void', all('dark')),
    paint('manaLight', all('shine')),
    paint('manaMid', all('tears')),
  ];
};

const WISP_D = 'M-7 9Q-9 3 -4 1Q0 -1 -2 -5Q-3 -10 4 -13Q1 -9 4 -6Q8 -2 5 2Q9 1 10 -2Q11 5 5 8Q-1 11 -7 9Z';
const WISP = [rim('manaMid', WISP_D, 2), paint('night', WISP_D), paint('manaMid', 'M-5.6 7Q-6 4 -2 2.4Q2 0 0 -5Q0 -8 1.4 -9.6Q0.4 -6 2.6 -4Q4.6 0 0.6 3Q-3 5 -5.6 7Z')];
const EYE = [
  rim('manaDark', 'M-9 0Q0 -8 9 0Q0 8 -9 0Z', 2.4),
  paint('void', 'M-9 0Q0 -8 9 0Q0 8 -9 0Z'),
  paint('blood', 'M0 -3.8Q4 -3.4 4 0Q4 3.4 0 3.8Q-4 3.4 -4 0Q-4 -3.4 0 -3.8Z'),
  paint('bloodLight', 'M0 -3.8Q-4 -3.4 -4 0L-1.4 0L0 -3.8Z'),
  paint('void', 'M0 -3.4L1.2 0L0 3.4L-1.2 0Z'),
];

const FOUR = [claw(SWING, 9, 5, 0.1, 0.94), claw(SWING, 12, -3), claw(SWING, 11, -12, 0.06, 0.98), claw(SWING, 8, -20, 0.14, 0.9)];
const THREE = [claw(DIAGONAL, 8, 7, 0.1, 0.92), claw(DIAGONAL, 12, 0), claw(DIAGONAL, 8, -9, 0.08, 0.9)];

export const SHADOW: StrikeArt = {
  slash: [
    art(rip([claw(SWING, 8, 5, 0.1, 0.5), claw(SWING, 10, -3, 0, 0.6), claw(SWING, 9, -12, 0.06, 0.54), claw(SWING, 7, -20, 0.14, 0.48)])),
    art([...scatter(WISP, [[58, 45, 0.6, 30], [45, 57, 0.5, 80], [18, 24, 0.55, -30], [35, 10, 0.4, 0]]), ...rip(FOUR)]),
    art([
      ...rip([claw(SWING, 3, 4, 0.2, 0.42), claw(SWING, 4, -3, 0.1, 0.34), claw(SWING, 4, -3, 0.5, 0.8), claw(SWING, 3.4, -12, 0.3, 0.62), claw(SWING, 3, -20, 0.5, 0.78)]),
      ...scatter(WISP, [[56, 40, 0.7, 20], [42, 54, 0.6, 60], [24, 28, 0.6, -20], [14, 56, 0.5, 90]]),
    ]),
  ],
  cross: [
    art([...rip(THREE), ...scatter(WISP, [[14, 32, 0.5, -20], [50, 30, 0.5, 40]])]),
    art([...crossed(rip(THREE)), ...scatter(WISP, [[32, 6, 0.6, -20], [31, 59, 0.6, 120], [5, 32, 0.6, 60], [58, 32, 0.6, 0]]), ...scatter(EYE, [[32, 32, 1.15]])]),
    art([
      ...crossed(rip([claw(DIAGONAL, 3, 7, 0.1, 0.28), claw(DIAGONAL, 4, 0, 0.02, 0.24), claw(DIAGONAL, 4, 0, 0.78, 1), claw(DIAGONAL, 3, -9, 0.72, 0.9)])),
      ...scatter(WISP, [[32, 16, 0.8, 0], [46, 28, 0.7, 40], [44, 45, 0.8, 90], [22, 46, 0.7, 180], [17, 29, 0.8, -40]]),
      // L'occhio si e' chiuso
      trace('manaDark', 3.4, 'M24 32Q32 37 40 32'),
      trace('manaLight', 1.3, 'M24 32Q32 37 40 32M27 34.4L26 37M32 35.4L32 38.4M37 34.4L38 37'),
    ]),
  ],
  contact: art([
    ...scatter(WISP, [[32, 12, 1.3, -10], [50, 24, 1.2, 60], [47, 46, 1.3, 120], [28, 53, 1.2, 180], [12, 41, 1.3, 240], [15, 20, 1.2, 300]]),
    rim('manaMid', 'M32 15Q48 17 48 32Q47 48 32 48Q16 47 16 32Q17 17 32 15Z', 1.6),
    paint('night', 'M32 15Q48 17 48 32Q47 48 32 48Q16 47 16 32Q17 17 32 15Z'),
    ...scatter(EYE, [[32, 32, 1.7]]),
  ]),
  shards: [
    art(scatter(WISP, [[29, 34, 3]])),
    // L'unghia rimasta li'
    art([
      rim('manaDark', 'M12 12Q44 8 54 54Q34 32 14 30Z', 6),
      paint('void', 'M12 12Q44 8 54 54Q34 32 14 30Z'),
      paint('mana', 'M12 12Q44 8 54 54Q40 20 12 17Z'),
      paint('manaLight', 'M14 13Q32 12 42 26Q30 16 14 16Z'),
      trace('manaMid', 2, 'M18 25Q32 26 42 36'),
    ]),
    art(scatter(EYE, [[32, 32, 2.8]])),
  ],
  detail: [
    art([
      ...rip([claw(SWING, 4, -3, 0.16, 0.8), claw(SWING, 4, -12, 0.2, 0.84), claw(SWING, 3, -20, 0.26, 0.74)]),
      ...scatter(WISP, [[48, 36, 0.7, 10], [36, 48, 0.7, 30], [22, 52, 0.6, -10]]),
    ]),
  ],
};
