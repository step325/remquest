/** Le figure in vetrina per i pacchetti di suoni, per identificativo d'articolo. */

import type { Art } from './art';
import { ART_SYNTH, ART_TYPEWRITER } from './goods_sounds_new';
import { ART_BELLS, ART_FLUTE } from './goods_sounds_old';

export const SOUND_ITEM_ART: Readonly<Record<string, Art>> = {
  'sound:bells': ART_BELLS,
  'sound:flute': ART_FLUTE,
  'sound:synth': ART_SYNTH,
  'sound:typewriter': ART_TYPEWRITER,
};
