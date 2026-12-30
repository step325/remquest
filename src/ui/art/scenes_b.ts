/** Sei campi di battaglia: la cima, il giardino, il vulcano, la torre, il trono, lo spazio. */

import type { Scene } from './scene_kit';
import { CLOCKTOWER } from './scenes_b_clocktower';
import { GARDEN } from './scenes_b_garden';
import { SNOWPEAK } from './scenes_b_snowpeak';
import { SPACE } from './scenes_b_space';
import { THRONE } from './scenes_b_throne';
import { VOLCANO } from './scenes_b_volcano';

export const SCENES_B: Readonly<Record<string, Scene>> = {
  'scene:snowpeak': SNOWPEAK,
  'scene:garden': GARDEN,
  'scene:volcano': VOLCANO,
  'scene:clocktower': CLOCKTOWER,
  'scene:throne': THRONE,
  'scene:space': SPACE,
};
