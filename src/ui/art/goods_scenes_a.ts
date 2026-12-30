/**
 * Vetrina dei primi sei campi di battaglia: bosco, cimitero e deserto, e l'elenco.
 *
 * I personaggi del teatrino sono gli stessi pezzi della scena, rimpiccioliti:
 * chi compra vede in vetrina proprio quello che trovera' nella striscia.
 */

import type { Art } from './art';
import { diorama, mini } from './goods_scenes_kit';
import { HARBOR, LIBRARY, SEABED } from './goods_scenes_a_water';
import { at, disc, fill, line, pine, rect } from './scenes_a_kit';
import { CACTUS, COLOSSUS } from './scenes_a_desert';
import { TREE_HOUSE } from './scenes_a_forest';
import { CROW_TREE, HAND } from './scenes_a_graveyard';

const CROWN = 'M4.4 14Q2.6 8 7 6.4Q9 3 13 4.4Q17 2.4 20.4 5Q25 3.6 27 7Q31.4 8.6 29.4 13Q25 16.4 21 14Q17 17 13 14.6Q8 17 4.4 14Z';
const FOREST = diorama({
  sky: 'night',
  soil: ['woodDark', 'leafDark', 'leaf'],
  back: [
    fill('skyDark', 'M9 24Q32 18 55 26V46H9Z', 0.6),
    fill('steelLight', disc(44, 16, 4.6)),
    fill('ink', 'M39.4 16Q40 11.4 44 11.4Q46 11.6 47 13Q43 13 42 16Q41.8 18 42.6 20Q39.6 19 39.4 16Z'),
    fill('ink', rect(34, 11, 1, 1) + rect(51, 22, 1, 1) + rect(37, 22, 1, 1)),
    fill('steelDark', [30, 36, 42, 48, 53].map((x, i) => pine(x, 46, 8, 17 + (i % 2) * 5, 4)).join('')),
    fill('leafDark', [33, 40, 47].map((x, i) => pine(x, 46, 10, 14 + (i % 2) * 3, 4)).join('')),
    line('leafMid', 0.8, 'M33 34L30.6 38M40 31L37 36M47 34L44.6 38'),
  ],
  ground: [
    line('leaf', 0.9, 'M7 45L6 42.6M9 45L9.6 42M36 45L35 42.8M38 45L39 42.6M58 45L59 42.4'),
    fill('steelMid', 'M10 55L13 53.4H17L19 55.4L15 57ZM30 56L33 54.4L38 55L36 57.6H32ZM45 54.6L48 53.6L51 55L48 56.6Z'),
    line('woodMid', 1.2, 'M22 51Q21 55 24 58M41 51.6Q43 54 42 58'),
  ],
  cast: [
    ...mini(TREE_HOUSE, 78, -4, 0.36),
    // La chioma copre il taglio del tronco
    { d: CROWN, fill: 'void', stroke: 'void', width: 3 },
    fill('leafDark', CROWN),
    fill('leafMid', 'M5 12Q3 7.6 7.4 6.6Q9 3.4 13 4.6Q17 2.6 20 5Q15 6 14 9Q9 8 8 12.4Z'),
    line('leaf', 1, 'M7 8.6Q9 6.4 11.4 7.4M14.6 6Q16.6 4.6 18.6 5.8M22 9Q24 7.6 26 9M12 12Q14 10.4 16 12'),
    fill('void', 'M43.6 47L44.6 42Q38.6 42 40 37.6Q42 32.4 47 32.4Q53 33 54 38Q54.4 42 49.4 42L50.4 47Z'),
    fill('bone', 'M45 46L45.8 40.6H48.4L49 46Z'),
    fill('blood', 'M41 39Q42.4 33.8 47 33.8Q52 34.4 52.8 39Q47 41.8 41 39Z'),
    fill('bloodLight', 'M41.6 37.6Q43 34.4 46.4 34.2Q44 36 43.6 39Z'),
    fill('boneLight', rect(45.6, 35, 2, 1.6) + rect(49, 37, 1.8, 1.4) + rect(44.6, 38, 1.4, 1.2)),
    fill('goldLight', disc(37, 32, 1) + disc(53, 28, 0.9) + disc(33, 26, 0.8)),
  ],
});

const TOMB = 'M34 46V34Q34 27.6 41 27.6Q48 27.6 48 34V46Z';
const GRAVEYARD = diorama({
  sky: 'night',
  soil: ['night', 'leafDark', 'leafMid'],
  back: [
    fill('manaDark', 'M9 20Q32 14 55 22V46H9Z'),
    fill('manaMid', 'M9 34Q32 30 55 35V46H9Z', 0.5),
    fill('steelMid', 'M12 17Q17 13 22 15Q27 12 31 17Q22 19 12 17Z'),
    fill('steelDark', 'M12 46V32L14 30V24L16 19L18 24V30H27L29 33V46Z'),
    fill('goldMid', 'M20.6 39V36L22 34.6L23.4 36V39ZM25 39V36L26 34.8L27 36V39Z'),
    line('night', 1, 'M10 37H54M12 34V46M32 34V46M52 32V46'),
  ],
  ground: [
    line('leafMid', 0.9, 'M8 45L7 42.6M24 45L25 42.4M57 45L58 42'),
    fill('steelDark', 'M8 55L11 53.4H16L18 55.4L14 57ZM44 55L47 53.4H52L53 55.4L49 57Z'),
    fill('bone', 'M27 57.6V54.8Q27 52.6 30 52.6Q33 52.6 33 54.8L32.4 56V57.6Z'),
    fill('void', disc(28.8, 55, 0.7) + disc(31.2, 55, 0.7)),
    line('boneDark', 1.2, 'M36.4 57L40 55.4'),
  ],
  cast: [
    ...mini(CROW_TREE, -46, 1.6, 0.325).map((s) => ({ ...s, d: at(s.d, 60, 0, -1, 1) })),
    { d: TOMB, fill: 'void', stroke: 'void', width: 3 },
    fill('steelMid', TOMB),
    fill('steel', 'M34 46V34Q34 27.6 41 27.6L42 29Q36 29.4 36 34V46Z'),
    fill('steelDark', 'M48 46V34Q48 29 44 28L45.6 34V46Z'),
    line('night', 1.2, 'M38 34H44M37.6 37H43M38 40H44'),
    line('void', 0.9, 'M47 32L44.4 35L45.8 38L43.6 42'),
    fill('leafMid', 'M33 46Q34 42 36 43.6Q38 41 39 46Z'),
    ...mini(HAND, 1.4, -14.6, 0.43).map((s) => ({ ...s, d: at(s.d, -7, 0) })),
    fill('boneLight', rect(29, 41, 2, 5)),
    fill('flame', 'M30 41Q28.4 38.8 30 36.4Q31.8 38.8 30 41Z'),
  ],
});

const DESERT = diorama({
  sky: 'bloodDark',
  soil: ['woodDark', 'wood', 'woodLight'],
  back: [
    fill('bloodMid', 'M9 20Q32 16 55 22V46H9Z'),
    fill('flameDark', 'M9 30Q32 27 55 31V46H9Z'),
    fill('flame', disc(45, 25, 7)),
    fill('flameLight', 'M38.4 24Q39.4 18.6 45 18.2Q41 21 41 25Z'),
    fill('flameDark', 'M37 27H52L50 28.2H38.6ZM39 30H50L48 31H41Z'),
    fill('bloodDark', 'M30 42L42 28L54 42Z'),
    fill('wood', 'M30 42L42 28L40 42Z'),
    line('bloodDark', 0.7, 'M37 34L41 34.8M34.6 37L40.6 38'),
    fill('woodMid', 'M9 40Q24 36 36 40Q46 43 55 38V46H9Z'),
  ],
  ground: [
    line('woodMid', 1, 'M8 48.4Q12 47 16 48.4Q20 49.6 24 48.4M40 49Q44 47.6 48 49'),
    fill('bone', 'M30 53.6H36L37 55.6L35 57V59H31V57L29 55.6Z'),
    line('bone', 1.3, 'M30 54Q26.6 54.4 26 51.8M36 54Q39.4 54.4 40 51.8'),
    fill('void', disc(31.6, 55.6, 0.7) + disc(34.4, 55.6, 0.7)),
    fill('flameDark', 'M10 55L14 53.6L17 56L12 57.4ZM46 54L51 53.6L50 56.4Z'),
  ],
  cast: [...mini(COLOSSUS, 84.4, -8.4, 0.385), ...mini(CACTUS, -17, -16, 0.435)],
});

export const SCENE_ITEMS_A: Readonly<Record<string, Art>> = {
  'scene:forest': FOREST,
  'scene:graveyard': GRAVEYARD,
  'scene:desert': DESERT,
  'scene:harbor': HARBOR,
  'scene:library': LIBRARY,
  'scene:seabed': SEABED,
};
