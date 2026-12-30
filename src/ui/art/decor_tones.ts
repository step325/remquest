/** Terne di toni pronte: dorsi dei libri e pozioni si tingono uguale. */

import type { ColorName } from './art';

export type Tones = readonly [dark: ColorName, base: ColorName, light: ColorName];
export const RED: Tones = ['bloodMid', 'blood', 'bloodLight'];
export const BLUE: Tones = ['skyDark', 'skyMid', 'skyLight'];
export const GREEN: Tones = ['leafDark', 'leafMid', 'leafLight'];
export const PURPLE: Tones = ['manaDark', 'manaMid', 'manaLight'];
export const AMBER: Tones = ['flameDark', 'flame', 'flameLight'];
export const BONE: Tones = ['boneDark', 'bone', 'boneLight'];
