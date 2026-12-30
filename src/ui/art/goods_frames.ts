/** Le cornici dello stemma, e come si vedono in vetrina. */

import { type Art, art } from './art';
import { BONES_ART } from './goods_frame_bones';
import { DRAGONS_ART } from './goods_frame_dragons';
import { FLAMES_ART } from './goods_frame_flames';
import { GEARS_ART } from './goods_frame_gears';
import { ICE_ART } from './goods_frame_ice';
import { ROSES_ART } from './goods_frame_roses';
import { STARS_ART } from './goods_frame_stars';
import { VINES_ART } from './goods_frame_vines';
import { placed } from './goods_frames_kit';
import { CREST_ART } from './ui_crest';

const FRAMES: Readonly<Record<string, Art>> = {
  'frame:vines': VINES_ART,
  'frame:bones': BONES_ART,
  'frame:gears': GEARS_ART,
  'frame:roses': ROSES_ART,
  'frame:ice': ICE_ART,
  'frame:flames': FLAMES_ART,
  'frame:dragons': DRAGONS_ART,
  'frame:stars': STARS_ART,
};

/** La cornice scelta; niente se non se n'e' scelta nessuna */
export const frameArt = (id: string): Art | null => FRAMES[id] ?? null;

/**
 * Lo stemma dentro alla cornice, nelle stesse proporzioni della testata
 * (`.rq-crest.is-framed` in panel_frames.css): 76 pixel su 104, centrato.
 */
const CREST = placed(CREST_ART[0].shapes, { x: 8.6, y: 8.6, scale: 76 / 104 });

/** In vetrina la cornice ha dentro uno scudo: vuota, non si capisce cos'e' */
export const FRAME_ITEM_ART: Readonly<Record<string, Art>> = Object.fromEntries(
  Object.entries(FRAMES).map(([id, { shapes }]) => [id, art([...shapes, ...CREST])])
);
