/** Tutti i brani in vendita. */

import { FLUTE_TRACKS } from './tracks_flute';
import { LOFI_TRACKS } from './tracks_lofi';
import { MEDIEVAL_TRACKS } from './tracks_medieval';
import { NATURE_TRACKS } from './tracks_nature';
import type { Track } from './types';

export const TRACKS: Readonly<Record<string, Track>> = {
  ...LOFI_TRACKS,
  ...MEDIEVAL_TRACKS,
  ...FLUTE_TRACKS,
  ...NATURE_TRACKS,
};
