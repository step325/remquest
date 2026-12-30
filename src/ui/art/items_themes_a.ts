/** Le illustrazioni dei temi di paesaggio e di stanza, per identificativo d'articolo. */

import type { Art } from './art';
import { ART_LIBRARY, ART_OBSERVATORY, ART_TAVERN } from './items_themes_a_rooms';
import { ART_AUTUMN, ART_SAKURA, ART_SWAMP } from './items_themes_a_seasons';
import { ART_DESERT, ART_FOREST, ART_OCEAN, ART_SNOW } from './items_themes_a_wild';

export const THEME_ART_A: Readonly<Record<string, Art>> = {
  'theme:ocean': ART_OCEAN,
  'theme:forest': ART_FOREST,
  'theme:desert': ART_DESERT,
  'theme:snow': ART_SNOW,
  'theme:autumn': ART_AUTUMN,
  'theme:sakura': ART_SAKURA,
  'theme:swamp': ART_SWAMP,
  'theme:library': ART_LIBRARY,
  'theme:tavern': ART_TAVERN,
  'theme:observatory': ART_OBSERVATORY,
};
