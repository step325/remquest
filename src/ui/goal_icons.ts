/** Che icona tocca a ogni missione e a ogni impresa: decide il tipo, non il singolo traguardo. */

import type { StringKey } from '../lib/i18n/index';
import type { Art } from './art/art';
import { COMBO_ART, NOTES_ART, SWORD_ART } from './art/ui_arms';
import {
  BOLT_ART,
  CARDS_ART,
  CLEAR_ART,
  CRIT_ART,
  FLAG_ART,
  STREAK_ART,
  XP_ART,
} from './art/ui_goals';
import { CALENDAR_ART, VOLUME_ART } from './art/ui_records';
import { TAB_ART } from './art/ui_tabs';

export const GOAL_ART: Partial<Record<StringKey, Art>> = {
  'mission.cards': CARDS_ART,
  'mission.xp': XP_ART,
  'mission.queueClear': CLEAR_ART,
  'mission.bossDamage': SWORD_ART,
  'mission.easy': BOLT_ART,
  'mission.firstWins': FLAG_ART,
  'mission.combo': COMBO_ART,
  'mission.crits': CRIT_ART,
  'mission.notes': NOTES_ART,
  'feat.cards': CARDS_ART,
  'feat.xp': XP_ART,
  'feat.streak': STREAK_ART,
  'feat.combo': COMBO_ART,
  'feat.boss': SWORD_ART,
  'feat.bossFirst': SWORD_ART,
  'feat.days': CALENDAR_ART,
  'feat.bestiaryFirst': VOLUME_ART,
  'feat.bestiaryPart': TAB_ART.bestiario,
  'feat.bestiary': TAB_ART.bestiario,
};

/** Un tipo nuovo senza disegno prende la bandiera: un traguardo resta un traguardo */
export const goalArt = (key: StringKey): Art => GOAL_ART[key] ?? FLAG_ART;
