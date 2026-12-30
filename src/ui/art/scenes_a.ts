import type { Scene } from './scene_kit';
import { DESERT } from './scenes_a_desert';
import { FOREST } from './scenes_a_forest';
import { GRAVEYARD } from './scenes_a_graveyard';
import { HARBOR } from './scenes_a_harbor';
import { LIBRARY } from './scenes_a_library';
import { SEABED } from './scenes_a_seabed';

export const SCENES_A: Readonly<Record<string, Scene>> = {
  'scene:forest': FOREST,
  'scene:graveyard': GRAVEYARD,
  'scene:desert': DESERT,
  'scene:harbor': HARBOR,
  'scene:library': LIBRARY,
  'scene:seabed': SEABED,
};
