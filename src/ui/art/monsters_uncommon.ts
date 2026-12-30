/**
 * Mostri non comuni: le giornate di mezzo.
 *
 * L'ordine non si tocca: l'indice e' salvato nel bestiario di chi gioca.
 */

import type { Art } from './art';
import { EYE, FIRE_ELEMENTAL, WITCH } from './monsters_uncommon_arcane';
import { BASILISK } from './monsters_uncommon_basilisk';
import { GARGOYLE, WEREWOLF } from './monsters_uncommon_beasts';
import { GOLEM, ORC, TROLL } from './monsters_uncommon_brutes';
import { CULTIST, VAMPIRE } from './monsters_uncommon_cursed';
import { ANIMATED_ARMOR, MIMIC } from './monsters_uncommon_relics';
import { GHOST, MUMMY } from './monsters_uncommon_undead';
import { CYCLOPS, HARPY } from './monsters_uncommon_wilds';

export const UNCOMMON_ART: readonly Art[] = [
  ORC,
  TROLL,
  WEREWOLF,
  GHOST,
  MUMMY,
  GOLEM,
  GARGOYLE,
  WITCH,
  EYE,
  FIRE_ELEMENTAL,
  MIMIC,
  HARPY,
  CYCLOPS,
  VAMPIRE,
  BASILISK,
  ANIMATED_ARMOR,
  CULTIST,
];
