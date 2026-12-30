/**
 * Vetrina degli altri sei campi di battaglia.
 *
 * Stesso teatrino degli altri, cosi' lo scaffale e' uno solo; il modellino sta
 * sullo zoccolo e la punta esce dalla cornice.
 */

import type { Art, ColorName, Shape } from './art';
import { line, model, stamp } from './goods_scenes_b_kit';
import { ART_CLOCKTOWER, ART_SPACE, ART_THRONE } from './goods_scenes_b_halls';
import { ART_GARDEN, ART_SNOWPEAK, ART_VOLCANO } from './goods_scenes_b_wild';
import { diorama } from './goods_scenes_kit';
import { fill, specks } from './scenes_b_kit';

type Soil = readonly [dark: ColorName, mid: ColorName, light: ColorName];

const PEBBLE = 'm0 0l2 -2l3 .4l1.4 1.6l-1.6 1.6l-3 .4z';

/** Il modellino a otto decimi, coi piedi un poco dentro il bordo dello zoccolo */
const stage = (figure: Art, sky: ColorName, soil: Soil, back: readonly Shape[]): Art =>
  diorama({
    sky,
    soil,
    back,
    cast: model(figure.shapes, 5.4, 0, 0.83),
    ground: [
      fill('void', stamp(PEBBLE, [8, 54.4, 1.1], [50, 55, 1.1], [30, 56.6, 1.1]), 0.5),
      fill(soil[2], stamp(PEBBLE, [8.4, 54, 0.9], [50.4, 54.6, 0.9], [30.4, 56.2, 0.9]), 0.7),
      line('void', 0.9, 'M20 53.6l3 2l-1 3M42 54l-2 2.6l2 2.4'),
    ],
  });

const stars = (seed: number, color: ColorName = 'ink') => fill(color, specks(seed, 11, [10, 9, 53, 34], 0.7, 1.3));

export const SCENE_ITEMS_B: Readonly<Record<string, Art>> = {
  'scene:snowpeak': stage(ART_SNOWPEAK, 'skyDark', ['steelDark', 'steel', 'ink'], [stars(5), fill('leaf', 'M9 20L22 14L36 19L55 12V18L36 25L22 20L9 26Z', 0.3)]),
  'scene:garden': stage(ART_GARDEN, 'manaDark', ['woodDark', 'leafDark', 'leaf'], [stars(9, 'bloodLight'), fill('bloodMid', 'M9 30H55V46H9Z', 0.5)]),
  'scene:volcano': stage(ART_VOLCANO, 'bloodDark', ['bloodDark', 'steelDark', 'flame'], [stars(13, 'flame'), fill('bloodMid', 'M9 28L20 22L32 27L46 20L55 26V46H9Z', 0.6)]),
  'scene:clocktower': stage(ART_CLOCKTOWER, 'night', ['steelDark', 'steelMid', 'steelLight'], [stars(17), fill('steelDark', 'M9 34H14V28H19V36H24V46H9ZM55 30H50V24H46V34H40V46H55Z')]),
  'scene:throne': stage(ART_THRONE, 'night', ['steelDark', 'steelMid', 'steel'], [line('void', 0.9, 'M9 18H55M9 26H55M9 34H55M15 10V18M49 10V18M12 26V34M52 26V34')]),
  'scene:space': stage(ART_SPACE, 'void', ['night', 'steelDark', 'sky'], [stars(21), stars(33, 'skyLight'), fill('manaDark', 'M9 24H24V18H42V24H55V34H40V40H20V34H9Z', 0.6)]),
};
