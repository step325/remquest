import type { Art } from './art';
import { CRAB_ART, SNAIL_ART } from './monsters_common_armored';
import { BAT_ART, RAT_ART, SPIDER_ART } from './monsters_common_beasts';
import { CURSED_SKULL_ART, PLANT_ART } from './monsters_common_cursed';
import { IMP_ART, ZOMBIE_ART } from './monsters_common_fiends';
import { GOBLIN_ART, SKELETON_ART } from './monsters_common_folk';
import { KOBOLD_ART, SNAKE_ART } from './monsters_common_scaled';
import { MUSHROOM_ART, SLIME_ART, WISP_ART } from './monsters_common_spirits';
import { CROW_ART, HORNET_ART } from './monsters_common_winged';

/**
 * Mostri comuni: quelli delle giornate leggere.
 *
 * L'ordine non si tocca: il bestiario degli utenti salva l'indice, e spostare
 * una figura cambierebbe i mostri gia' incontrati. Le nuove vanno in fondo.
 */
export const COMMON_ART: readonly Art[] = [
  SLIME_ART,
  BAT_ART,
  RAT_ART,
  GOBLIN_ART,
  MUSHROOM_ART,
  SKELETON_ART,
  ZOMBIE_ART,
  SPIDER_ART,
  IMP_ART,
  WISP_ART,
  SNAKE_ART,
  CROW_ART,
  CRAB_ART,
  PLANT_ART,
  SNAIL_ART,
  KOBOLD_ART,
  HORNET_ART,
  CURSED_SKULL_ART,
];
