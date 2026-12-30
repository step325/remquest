/** Il reparto musica, scaffale dei flauti e del silenzio. */

import type { Art } from './art';
import { ART_FAUN, ART_SHEPHERD } from './goods_music_flute_folk';
import { ART_COCOON, ART_VALLEY } from './goods_music_flute_hush';
import { ART_BAMBOO, ART_MOONPOND } from './goods_music_flute_water';

export const MUSIC_FLUTE_ART: Readonly<Record<string, Art>> = {
  'music:faun': ART_FAUN,
  'music:valley': ART_VALLEY,
  'music:moonpond': ART_MOONPOND,
  'music:bamboo': ART_BAMBOO,
  'music:shepherd': ART_SHEPHERD,
  'music:cocoon': ART_COCOON,
};
