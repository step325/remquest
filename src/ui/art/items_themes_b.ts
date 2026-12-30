/**
 * I dieci temi piu' rari, per identificativo d'articolo.
 *
 * Le figure stanno in tre file, divise per soggetto: qui solo l'elenco.
 */

import type { Art } from './art';
import { ART_ALCHEMY, ART_CLOCKWORK, ART_TERMINAL } from './items_themes_b_craft';
import { ART_AURORA, ART_COSMOS, ART_HOARD, ART_ROYAL } from './items_themes_b_legends';
import { ART_CATHEDRAL, ART_NEON, ART_VOLCANO } from './items_themes_b_places';

export const THEME_ART_B: Readonly<Record<string, Art>> = {
  'theme:alchemy': ART_ALCHEMY,
  'theme:volcano': ART_VOLCANO,
  'theme:cathedral': ART_CATHEDRAL,
  'theme:clockwork': ART_CLOCKWORK,
  'theme:neon': ART_NEON,
  'theme:terminal': ART_TERMINAL,
  'theme:hoard': ART_HOARD,
  'theme:cosmos': ART_COSMOS,
  'theme:aurora': ART_AURORA,
  'theme:royal': ART_ROYAL,
};
