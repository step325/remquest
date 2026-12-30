/**
 * I compagni: otto creature decorative, ognuna in tre pose.
 *
 * Nessun bonus, per la stessa ragione per cui il negozio non vende
 * potenziamenti (vedi src/lib/wallet.ts). I mostri minacciano, questi fanno
 * compagnia: testa grande, occhi grandi, rivolti a destra verso il mostro.
 */

import { type Art, art } from './art';
import { AXOLOTL } from './companions_axolotl';
import { CAT } from './companions_cat';
import { DRAGONLING } from './companions_dragonling';
import { FIRE } from './companions_fire';
import { FOX } from './companions_fox';
import { FROG } from './companions_frog';
import { GHOSTLING } from './companions_ghostling';
import { GOLEM } from './companions_golem';
import { HEDGEHOG } from './companions_hedgehog';
import { type Mood, line, outline, fill } from './companions_kit';
import { MIMIC_PUP } from './companions_mimic';
import { OCTOPUS } from './companions_octopus';
import { OWL } from './companions_owl';
import { PHOENIX } from './companions_phoenix';
import { RAVEN } from './companions_raven';
import { SLIME } from './companions_slime';
import { TOME } from './companions_tome';

export type { Mood };

export const COMPANION_ART: Readonly<Record<string, Readonly<Record<Mood, Art>>>> = {
  'pet:tome': TOME,
  'pet:cat': CAT,
  'pet:owl': OWL,
  'pet:dragonling': DRAGONLING,
  'pet:ghostling': GHOSTLING,
  'pet:golem': GOLEM,
  'pet:fire': FIRE,
  'pet:slime': SLIME,
  'pet:fox': FOX,
  'pet:frog': FROG,
  'pet:raven': RAVEN,
  'pet:axolotl': AXOLOTL,
  'pet:octopus': OCTOPUS,
  'pet:hedgehog': HEDGEHOG,
  'pet:mimic': MIMIC_PUP,
  'pet:phoenix': PHOENIX,
};

/**
 * Il disegno di un compagno nella posa richiesta, o null se l'id non esiste.
 * Senza umore da' la posa normale: la usa il negozio, dove il compagno sta in
 * vetrina e non ha ancora una giornata alle spalle.
 */
export function companionArt(id: string, mood: Mood = 'idle'): Art | null {
  return Object.hasOwn(COMPANION_ART, id) ? COMPANION_ART[id][mood] : null;
}

const ZED_BIG = 'M6 24L34 24L34 31L18 51L34 51L34 59L6 59L6 52L22 32L6 32Z';
const ZED_SMALL = 'M40 5L60 5L60 11L50 23L60 23L60 30L40 30L40 24L50 12L40 12Z';

/** Le zeta del sonno: due sole, perche' a 16 px la terza e' una macchia */
export const ZZZ_ART: Art = art([
  outline(ZED_BIG, ZED_SMALL),
  fill('skyLight', ZED_BIG + ZED_SMALL),
  fill('sky', 'M34 24L34 31L18 51L34 51L34 59L6 59L6 57L30 57L30 53L14 53L31 30L31 24ZM60 5L60 11L50 23L60 23L60 30L40 30L40 28L57 28L57 25L46 25L57 10L57 5Z'),
]);

const STAR_BIG = 'M24 18L30 33L45 39L30 45L24 60L18 45L3 39L18 33Z';
const STAR_SMALL = 'M48 3L52 12L61 16L52 20L48 29L44 20L35 16L44 12Z';

/** Scintille di festa */
export const CHEER_ART: Art = art([
  outline(STAR_BIG, STAR_SMALL),
  fill('gold', STAR_BIG + STAR_SMALL),
  fill('goldLight', 'M24 18L24 39L3 39L18 33ZM48 3L48 16L35 16L44 12Z'),
  fill('goldMid', 'M45 39L30 45L24 60L24 39ZM61 16L52 20L48 29L48 16Z'),
  line('white', 2.4, 'M24 32L24 39L17 39M48 12L48 16L44 16'),
]);
