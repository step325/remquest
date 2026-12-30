/** I campi di battaglia, per identificativo d'articolo. */

import type { Scene } from './scene_kit';
import { SCENES_A } from './scenes_a';
import { SCENES_B } from './scenes_b';

const SCENE_ART: Readonly<Record<string, Scene>> = { ...SCENES_A, ...SCENES_B };

export const sceneArt = (id: string): Scene | null => SCENE_ART[id] ?? null;
