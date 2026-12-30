/**
 * Le medaglie delle imprese: tre metalli, col centro vuoto.
 *
 * In mezzo ci va l'icona di quello che si e' fatto (src/ui/medal.tsx): disegnare
 * una medaglia per impresa vorrebbe dire rifarla a ogni traguardo nuovo.
 */

import { type Art, art, type ColorName } from './art';
import { disc, fill, line, outline } from './props_base';

const RIBBON = 'M14 2H50L41 25H23Z';
const RAYS =
  'M32 13L38 17.6L45.5 16.6L48.4 23.6L55.4 26.5L54.4 34L59 40L54.4 46L55.4 53.5L48.4 56.4L45.5 62L38 61.4L32 63L26 61.4L18.5 62L15.6 56.4L8.6 53.5L9.6 46L5 40L9.6 34L8.6 26.5L15.6 23.6L18.5 16.6L26 17.6Z';

interface Metal {
  dark: ColorName;
  base: ColorName;
  light: ColorName;
  cloth: ColorName;
  clothDark: ColorName;
}

const medal = (m: Metal, rayed: boolean): Art => {
  const body = rayed ? RAYS : disc(32, 39.5, 21.5);
  return art([
    outline(RIBBON),
    fill(RIBBON, m.cloth),
    fill('M41 2H50L41 25H35Z', m.clothDark),
    fill('M23 2H29L30 25H26Z', 'boneLight'),
    outline(body),
    fill(body, m.base),
    fill(rayed ? 'M55.4 26.5L54.4 34L59 40L54.4 46L55.4 53.5L48.4 56.4L45.5 62L38 61.4L32 63L26 61.4L18.5 62L32 40Z' : 'M50.6 28.6A21.5 21.5 0 0 1 17 54.8Z', m.dark),
    line(rayed ? 'M7 40L11.4 34L10.4 27.6L16.8 24.8L19.6 18.4L26.6 19.4L32 15.4' : 'M12.4 40A19.6 19.6 0 0 1 31 20', m.light, 2),
    fill(disc(32, 39.5, 17), 'void'),
    fill(disc(32, 39.5, 15.6), 'night'),
    fill('M20.6 28.8A15.6 15.6 0 0 1 43 28.4L21.2 50.6A15.6 15.6 0 0 1 20.6 28.8Z', 'steelDark'),
  ]);
};

/** Dal traguardo piu' vicino al piu' lontano */
export const MEDAL_ART = {
  bronze: medal({ dark: 'woodMid', base: 'wood', light: 'woodLight', cloth: 'leafMid', clothDark: 'leafDark' }, false),
  silver: medal({ dark: 'steel', base: 'steelLight', light: 'white', cloth: 'skyMid', clothDark: 'skyDark' }, false),
  gold: medal({ dark: 'goldMid', base: 'gold', light: 'goldLight', cloth: 'blood', clothDark: 'bloodMid' }, true),
} as const;

export type MedalMetal = keyof typeof MEDAL_ART;
