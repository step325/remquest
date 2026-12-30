/** Che pezzo della figura finisce nella targa: la testa, un quadrato [x, y, lato]. */

import type { Foe } from '../lib/bestiary';
import { monsterId } from '../lib/collection';

type Crop = readonly [x: number, y: number, side: number];

/** I due terzi alti, dove di solito sta la faccia */
const USUAL: Crop = [9, 1, 46];

/** Solo chi non ce l'ha li': i boss, piu' grandi, e chi la tiene in basso o di lato */
const HEADS: Readonly<Record<string, Crop>> = {
  'boss:0': [0, 0, 40],
  'boss:1': [14, 0, 37],
  'boss:2': [20, 1, 33],
  'boss:3': [13, 3, 38],
  'boss:4': [17, 3, 36],
  'boss:5': [14, 3, 33],
  'boss:6': [15, 3, 36],
  'boss:7': [6, 3, 34],
  'boss:8': [12, 1, 34],
  'boss:9': [14, 3, 36],
  'boss:10': [12, 11, 32],
  'common:0': [4, 10, 48],
  'common:2': [1, 7, 42],
  'common:4': [8, 17, 48],
  'common:7': [5, 16, 46],
  'common:9': [9, 16, 46],
  'common:10': [4, 1, 42],
  'common:11': [2, 1, 42],
  'common:12': [8, 19, 47],
  'common:13': [2, 2, 46],
  'common:14': [1, 6, 44],
  'common:15': [3, 1, 44],
  'common:16': [2, 6, 40],
  'common:17': [6, 9, 46],
  'uncommon:2': [5, 1, 46],
  'uncommon:7': [8, 4, 46],
  'uncommon:10': [7, 8, 48],
  'uncommon:14': [5, 1, 44],
};

export const headOf = (foe: Foe): Crop => HEADS[monsterId(foe)] ?? USUAL;
