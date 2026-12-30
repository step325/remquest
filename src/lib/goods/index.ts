/**
 * Tutta la merce che si indossa o si mette in casa, oltre ai temi.
 *
 * Ogni reparto ha il suo file: aggiungere un articolo vuol dire aggiungere una
 * riga li', la figura in src/ui/art e le due frasi nei dizionari.
 */

import type { Rarity } from '../theme_catalog';
import { CHESTS } from './chests';
import { DECOR, type Spot } from './decor';
import { FRAMES } from './frames';
import { HATS } from './hats';
import { MUSIC } from './music';
import { PETS } from './pets';
import { SCENES } from './scenes';
import { SOUNDS } from './sounds';
import { STRIKES } from './strikes';

/** I reparti nuovi: ognuno ha un posto solo in cui si indossa */
export const GEAR_KINDS = ['scene', 'strike', 'chest', 'frame', 'sound', 'hat', 'music'] as const;
export type GearKind = (typeof GEAR_KINDS)[number];

export const GEAR: Readonly<Record<GearKind, Readonly<Record<string, Rarity>>>> = {
  scene: SCENES,
  strike: STRIKES,
  chest: CHESTS,
  frame: FRAMES,
  sound: SOUNDS,
  hat: HATS,
  music: MUSIC,
};

/** Dove si indossa una cosa: il reparto, o il punto della stanza per gli arredi */
export type Slot = 'theme' | 'companion' | GearKind | `decor:${Spot}`;

export { DECOR, PETS, type Spot };
