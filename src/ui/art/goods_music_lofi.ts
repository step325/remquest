/** Le figure in vetrina dei brani lo-fi, per identificativo d'articolo. */

import type { Art } from './art';
import { ART_SNOW, ART_TRAIN } from './goods_music_lofi_away';
import { ART_LAMP, ART_PURR, ART_ROOFTOP } from './goods_music_lofi_home';
import { ART_LIBRARY } from './goods_music_lofi_library';
import { ART_ARCADE, ART_COFFEE } from './goods_music_lofi_play';

export const MUSIC_LOFI_ART: Readonly<Record<string, Art>> = {
  'music:rooftop': ART_ROOFTOP,
  'music:library': ART_LIBRARY,
  'music:cat': ART_PURR,
  'music:train': ART_TRAIN,
  'music:lamp': ART_LAMP,
  'music:snow': ART_SNOW,
  'music:coffee': ART_COFFEE,
  'music:arcade': ART_ARCADE,
};
