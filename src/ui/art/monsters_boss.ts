/**
 * Boss: le giornate pesanti.
 *
 * Riempiono la tela fino ai bordi, mentre gli altri lasciano aria attorno.
 * L'ordine non si tocca: l'indice e' salvato nel bestiario di chi gioca.
 */

import type { Art } from './art';
import { KRAKEN, REAPER } from './monsters_boss_abyss';
import { CRYSTAL_COLOSSUS } from './monsters_boss_crystal';
import { DEMON, MINOTAUR } from './monsters_boss_horned';
import { DARK_PHOENIX, MEDUSA } from './monsters_boss_myth';
import { DRAGON, HYDRA } from './monsters_boss_serpents';
import { BLACK_KNIGHT, LICH } from './monsters_boss_throne';

export const BOSS_ART: readonly Art[] = [
  DRAGON,
  DEMON,
  LICH,
  MINOTAUR,
  BLACK_KNIGHT,
  HYDRA,
  KRAKEN,
  DARK_PHOENIX,
  MEDUSA,
  CRYSTAL_COLOSSUS,
  REAPER,
];
