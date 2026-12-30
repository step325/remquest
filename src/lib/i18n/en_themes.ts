/** Names and descriptions of the landscape and room themes. */

import type { IT_THEMES } from './it_themes';

export const EN_THEMES: Record<keyof typeof IT_THEMES, string> = {
  'item.theme:ocean': 'Abyss',
  'item.theme:ocean.desc': 'No phone signal down there. Consider it a feature',
  'item.theme:forest': 'Ancient Forest',
  'item.theme:forest.desc': 'Trees older than you, and not one of them has an exam',
  'item.theme:desert': 'Dunes and Ruins',
  'item.theme:desert.desc': 'Sand everywhere, even between one card and the next',
  'item.theme:snow': 'Tundra',
  'item.theme:snow.desc': 'Light and freezing, to stay awake after lunch',
  'item.theme:autumn': 'Autumn',
  'item.theme:autumn.desc': 'Leaves and fog: exam season, but in the right colours',
  'item.theme:sakura': 'Cherry Blossom',
  'item.theme:sakura.desc': 'They bloom one week a year. Reviews are daily',
  'item.theme:swamp': 'Swamp',
  'item.theme:swamp.desc': 'Smell not included in the price',
  'item.theme:library': 'Library',
  'item.theme:library.desc': 'Green wood and brass. Please get it wrong quietly',
  'item.theme:tavern': 'Tavern',
  'item.theme:tavern.desc': 'Candles, wood, and a table that always wobbles on your side',
  'item.theme:observatory': 'Observatory',
  'item.theme:observatory.desc': 'Midnight blue and brass. You have seen the stars already: it was late',
};
