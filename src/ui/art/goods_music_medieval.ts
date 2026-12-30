/** Il reparto musica, scaffale medievale. */

import type { Art } from './art';
import { ART_MINSTREL, ART_TAVERN } from './goods_music_medieval_inn';
import { ART_CAMPFIRE, ART_MARKET } from './goods_music_medieval_road';
import { ART_CASTLE, ART_SCRIPTORIUM } from './goods_music_medieval_stone';

export const MUSIC_MEDIEVAL_ART: Readonly<Record<string, Art>> = {
  'music:tavern': ART_TAVERN,
  'music:scriptorium': ART_SCRIPTORIUM,
  'music:minstrel': ART_MINSTREL,
  'music:castle': ART_CASTLE,
  'music:market': ART_MARKET,
  'music:campfire': ART_CAMPFIRE,
};
