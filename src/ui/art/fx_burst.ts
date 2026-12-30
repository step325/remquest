import { type Art, art, type ColorName } from './art';
import { disc, fill, line, outline } from './props_base';

/* Fumo, sudore, folgore della combo: le figure di contorno alla battaglia. */

const PUFF_1 = `${disc(24, 38, 12)}${disc(40, 36, 13)}${disc(32, 26, 11)}`;
const PUFF_2 = `${disc(15, 42, 12)}${disc(49, 40, 13)}${disc(22, 22, 13)}${disc(42, 20, 12)}${disc(32, 46, 13)}${disc(32, 32, 12)}`;

/** Lo sbuffo: si gonfia, si apre, si disfa */
export const POOF_FRAMES: readonly Art[] = [
  art([
    outline(PUFF_1),
    fill(PUFF_1, 'steelLight'),
    fill(`${disc(22, 35, 8)}${disc(31, 23, 7)}${disc(38, 32, 8)}`, 'white'),
  ]),
  art([
    outline(PUFF_2),
    fill(PUFF_2, 'steel'),
    fill(`${disc(14, 40, 9.6)}${disc(48, 38, 10)}${disc(21, 20, 10.6)}${disc(41, 18, 9.6)}${disc(31, 43, 10)}${disc(31, 30, 10)}`, 'steelLight'),
    fill(`${disc(12, 37, 5.4)}${disc(18, 16, 6)}${disc(38, 14, 5)}${disc(46, 34, 5)}`, 'white'),
  ]),
  art([
    fill(`${disc(9, 40, 7)}${disc(55, 38, 7)}${disc(16, 14, 7)}${disc(47, 11, 6)}${disc(30, 55, 6)}`, 'steel'),
    fill(`${disc(8, 38, 4.4)}${disc(54, 36, 4.4)}${disc(15, 12, 4.4)}${disc(46, 9.6, 3.6)}${disc(29, 53.4, 3.6)}`, 'steelLight'),
  ]),
];

const DROP = 'M33 4Q52 29 52 42Q52 60 33 60Q14 60 14 42Q14 29 33 4Z';

/** La goccia di sudore del mostro ferito: dice «ce la fai», senza sangue */
export const SWEAT_ART: Art = art([
  outline(DROP, 6),
  fill(DROP, 'sky'),
  fill('M33 4Q52 29 52 42Q52 60 33 60Q28 60 24 58Q42 54 42 38Q41 22 33 4Z', 'skyMid'),
  line('M24 34Q20 42 24 48', 'white', 5),
]);

const BOLT = 'M38 3L13 35H27L20 61L51 25H35L46 3Z';

type Tones = readonly [dark: ColorName, base: ColorName, light: ColorName];

const bolt = ([dark, base, light]: Tones, aura?: ColorName): Art =>
  art([
    ...(aura ? [{ d: BOLT, fill: aura, stroke: aura, width: 13 } as const] : []),
    outline(BOLT, 6),
    fill(BOLT, base),
    fill('M46 3L35 25H51L20 61L30 33H25L41 3Z', dark),
    fill('M38 3L13 35H20L41 3Z', light),
  ]);

/** Un grado di combo, una folgore: oro, arancio, e poi con l'alone */
export const COMBO_ARTS: readonly Art[] = [
  bolt(['goldMid', 'gold', 'goldLight']),
  bolt(['flameDark', 'flame', 'flameLight']),
  bolt(['flame', 'goldLight', 'white'], 'blood'),
];
