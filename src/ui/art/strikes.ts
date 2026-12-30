/** Gli stili di colpo, per identificativo d'articolo. */

import { CROSS_FRAMES, HIT_ART, SHARD_ARTS, SLASH_FRAMES } from './fx_strike';
import { FIRE } from './strikes_fire';
import { ICE } from './strikes_ice';
import { INK } from './strikes_ink';
import type { StrikeArt } from './strikes_kit';
import { LIGHTNING } from './strikes_lightning';
import { PETALS } from './strikes_petals';
import { PIXEL } from './strikes_pixel';
import { SHADOW } from './strikes_shadow';
import { STARS } from './strikes_stars';

export const STRIKE_ART: Readonly<Record<string, StrikeArt>> = {
  'strike:ink': INK,
  'strike:petals': PETALS,
  'strike:pixel': PIXEL,
  'strike:fire': FIRE,
  'strike:ice': ICE,
  'strike:lightning': LIGHTNING,
  'strike:shadow': SHADOW,
  'strike:stars': STARS,
};

/** Il colpo di sempre: taglio azzurro, incrocio rovente, tre schegge */
const PLAIN: StrikeArt = {
  slash: SLASH_FRAMES,
  cross: CROSS_FRAMES,
  contact: HIT_ART,
  shards: SHARD_ARTS,
  detail: [],
};

export const strikeArt = (id: string): StrikeArt => STRIKE_ART[id] ?? PLAIN;
