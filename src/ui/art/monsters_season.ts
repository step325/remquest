/**
 * Boss di stagione: uno per periodo dell'anno.
 *
 * L'ordine non si tocca: l'indice e' salvato nel bestiario di chi gioca.
 */

import type { Art } from './art';
import { FROST_GIANT } from './monsters_season_frost';
import { SPRING_HARE } from './monsters_season_hare';
import { HARLEQUIN } from './monsters_season_harlequin';
import { PUMPKIN_KING } from './monsters_season_pumpkin';
import { HARVEST_SCARECROW } from './monsters_season_scarecrow';
import { SUN_SCARAB } from './monsters_season_scarab';

export const SEASON_ART: readonly Art[] = [
  PUMPKIN_KING,
  FROST_GIANT,
  HARLEQUIN,
  SPRING_HARE,
  SUN_SCARAB,
  HARVEST_SCARECROW,
];
