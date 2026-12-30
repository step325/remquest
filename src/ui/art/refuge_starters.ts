/** Gli arredi di partenza, uno per punto: la stanza non e' mai vuota. */

import type { Spot } from '../../lib/goods/index';
import type { Art } from './art';
import { START_BED, START_DESK, START_RUG } from './refuge_starters_floor';
import { START_LAMP, START_PLANT } from './refuge_starters_small';
import { START_SHELF, START_WALL, START_WINDOW } from './refuge_starters_wall';

export const STARTER_ART: Readonly<Record<Spot, Art>> = {
  wall: START_WALL,
  window: START_WINDOW,
  rug: START_RUG,
  bed: START_BED,
  desk: START_DESK,
  shelf: START_SHELF,
  lamp: START_LAMP,
  plant: START_PLANT,
};
