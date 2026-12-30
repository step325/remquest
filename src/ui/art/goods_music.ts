/** Le copertine di tutti i brani. A parte, cosi' il lettore non si porta dietro l'Emporio. */

import type { Art } from './art';
import { MUSIC_FLUTE_ART } from './goods_music_flute';
import { MUSIC_LOFI_ART } from './goods_music_lofi';
import { MUSIC_MEDIEVAL_ART } from './goods_music_medieval';
import { MUSIC_NATURE_ART } from './goods_music_nature';

export const MUSIC_ITEM_ART: Readonly<Record<string, Art>> = {
  ...MUSIC_LOFI_ART,
  ...MUSIC_MEDIEVAL_ART,
  ...MUSIC_FLUTE_ART,
  ...MUSIC_NATURE_ART,
};
