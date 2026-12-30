/** L'armadio: identificativo d'articolo -> pezzi, e il compagno gia' vestito. */

import { ANCHORS } from './anchors';
import type { Art } from './art';
import { companionArt } from './companions';
import type { Mood } from './companions_kit';
import { GLASSES_HAT, HEADPHONES_HAT, MONOCLE_HAT } from './hats_face';
import { faceOf } from './hats_fit';
import { BOW_HAT, FLOWER_HAT } from './hats_garden';
import { type Hat, dress } from './hats_kit';
import { CAPE_HAT, SCARF_HAT } from './hats_neck';
import { HALO_HAT, HORNS_HAT } from './hats_omen';
import { CROWN_HAT, WIZARD_HAT } from './hats_royal';
import { BEANIE_HAT, CHEF_HAT, GRADUATE_HAT } from './hats_school';
import { HELMET_HAT, PIRATE_HAT } from './hats_voyage';

export const HAT_PARTS: Readonly<Record<string, Hat>> = {
  'hat:scarf': SCARF_HAT,
  'hat:bow': BOW_HAT,
  'hat:beanie': BEANIE_HAT,
  'hat:flower': FLOWER_HAT,
  'hat:glasses': GLASSES_HAT,
  'hat:chef': CHEF_HAT,
  'hat:headphones': HEADPHONES_HAT,
  'hat:pirate': PIRATE_HAT,
  'hat:graduate': GRADUATE_HAT,
  'hat:monocle': MONOCLE_HAT,
  'hat:helmet': HELMET_HAT,
  'hat:horns': HORNS_HAT,
  'hat:wizard': WIZARD_HAT,
  'hat:cape': CAPE_HAT,
  'hat:halo': HALO_HAT,
  'hat:crown': CROWN_HAT,
};

/** Un vestito si cuce una volta: la coda ridisegna a ogni card */
const wardrobe = new Map<string, Art>();

/**
 * Il compagno con l'accessorio addosso, o com'e' se l'accessorio non esiste o
 * se di lui non si sa dove ha la testa. Null solo se non esiste il compagno.
 */
export function dressedArt(id: string, mood: Mood, hat: string): Art | null {
  const figure = companionArt(id, mood);
  if (!figure || !Object.hasOwn(HAT_PARTS, hat) || !Object.hasOwn(ANCHORS, id)) return figure;
  const key = `${id}|${mood}|${hat}`;
  const ready = wardrobe.get(key);
  if (ready) return ready;
  const anchor = ANCHORS[id][mood];
  const dressed = dress(figure, HAT_PARTS[hat], anchor, faceOf(id, mood, anchor));
  wardrobe.set(key, dressed);
  return dressed;
}
