/**
 * Lo stemma del livello, uno per grado di prestigio.
 *
 * Lo scudo sta sempre nello stesso posto, cosi' il numero scritto sopra non si
 * sposta quando si sale. I fregi si sommano: alloro, poi spade, poi corona, poi
 * i cristalli che spuntano da dietro.
 */

import type { PrestigeRank } from '../../lib/prestige';
import { type Art, art, type ColorName, type Shape } from './art';
import { fill, line, outline } from './props_base';

const SHIELD = 'M13 13L32 9L51 13V36Q50 51 32 60Q14 51 13 36Z';
const FIELD = 'M17.5 17L32 13.8L46.5 17V36Q45.6 47.6 32 55Q18.4 47.6 17.5 36Z';

interface Metal {
  dark: ColorName;
  base: ColorName;
  light: ColorName;
  /** Lo smalto: scuro in ogni grado, perche' ci va scritto sopra il numero */
  field: ColorName;
  fieldLight: ColorName;
}

const shield = (m: Metal): readonly Shape[] => [
  outline(SHIELD),
  fill(SHIELD, m.base),
  fill('M51 13V36Q50 51 32 60V55Q45.6 47.6 46.5 36V17Z', m.dark),
  line('M14.2 36V14L32 10.2L48 13.6', m.light, 1.8),
  fill(FIELD, 'void'),
  fill('M19 18.4L32 15.4L45 18.4V36Q44 46.6 32 53.2Q20 46.6 19 36Z', m.field),
  fill('M19 18.4L32 15.4V22L19 34Z', m.fieldLight),
  fill('M32 53.2Q20 46.6 19 36L25 42L32 46L39 42L45 36Q44 46.6 32 53.2Z', 'void', 0.35),
];

const rivets = (color: ColorName, shine: ColorName): readonly Shape[] => [
  line('M15.4 22V22.1M15.4 34V34.1M48.6 22V22.1M48.6 34V34.1M32 57.4V57.5', color, 3.2),
  line('M15 21.6V21.7M15 33.6V33.7M48.2 21.6V21.7M48.2 33.6V33.7', shine, 1.2),
];

const STEMS = 'M24 60Q3 54 4 28M40 60Q61 54 60 28';
const LEAVES_LEFT =
  'M4 29L0.6 21L4.4 14L8 21ZM4.6 38L10 31L13 28L12 36ZM4.4 40L1 33L1.4 26L5 32ZM8 48L12 40L15 38L14.6 46ZM7.6 50L2 45L1 38L7 42ZM14 56L15 48L18 45L20 53ZM13 57L6 55L3 49L10 50ZM22 61L15 62L9 58L16 56Z';
const LEAVES_RIGHT =
  'M60 29L63.4 21L59.6 14L56 21ZM59.4 38L54 31L51 28L52 36ZM59.6 40L63 33L62.6 26L59 32ZM56 48L52 40L49 38L49.4 46ZM56.4 50L62 45L63 38L57 42ZM50 56L49 48L46 45L44 53ZM51 57L58 55L61 49L54 50ZM42 61L49 62L55 58L48 56Z';

/** L'alloro del primo grado: due rami che abbracciano lo scudo da fuori */
const laurel = (stem: ColorName, base: ColorName, light: ColorName): readonly Shape[] => [
  { d: LEAVES_LEFT + LEAVES_RIGHT, fill: 'void', stroke: 'void', width: 3 },
  line(STEMS, stem, 2),
  fill(LEAVES_RIGHT, base),
  fill(LEAVES_LEFT, light),
];

const BLADES = 'M3 1L12 4L44 40L38 45L6 11ZM61 1L52 4L20 40L26 45L58 11Z';

/** Le spade del secondo: dallo scudo escono solo le punte */
const SWORDS: readonly Shape[] = [
  outline(BLADES, 3.4),
  fill(BLADES, 'steelLight'),
  fill('M3 1L41 42.5L38 45L6 11ZM61 1L58 11L26 45L23 42.5Z', 'steel'),
  line('M5 3L11 5.4L20 15.6M59 3L53 5.4L44 15.6', 'white', 1.4),
];

const CROWN = 'M18 14L15 2L24 7L32 0.8L40 7L49 2L46 14Q32 10.6 18 14Z';

const CROWNED: readonly Shape[] = [
  outline(CROWN, 3.4),
  fill(CROWN, 'gold'),
  fill('M18 14L15 2L24 7L32 0.8V11.6Q24 11.8 18 14Z', 'goldLight'),
  fill('M46 14L49 2L40 7L39 11.9Z', 'goldMid'),
  fill('M32 5L34.8 8L32 11L29.2 8Z', 'blood'),
  fill('M32 5V11L29.2 8Z', 'bloodLight'),
];

/** Lo svolazzo in fondo, solo oro */
const GEM: readonly Shape[] = [
  outline('M32 52L37 57L32 62.4L27 57Z', 3),
  fill('M32 52L37 57L32 62.4L27 57Z', 'blood'),
  fill('M32 52V62.4L27 57Z', 'bloodLight'),
];

const IRON: Metal = { dark: 'steelDark', base: 'steelMid', light: 'steel', field: 'night', fieldLight: 'steelDark' };
const BRONZE: Metal = { dark: 'woodMid', base: 'wood', light: 'woodLight', field: 'bloodDark', fieldLight: 'bloodMid' };
const SILVER: Metal = { dark: 'steel', base: 'steelLight', light: 'white', field: 'steelDark', fieldLight: 'skyDark' };
const GOLD: Metal = { dark: 'goldDark', base: 'gold', light: 'goldLight', field: 'manaDark', fieldLight: 'manaMid' };

const CRYSTAL: Metal = { dark: 'skyMid', base: 'sky', light: 'white', field: 'skyDark', fieldLight: 'skyMid' };

const SPIKES = 'M6 26L0.8 12L7 6L14 20ZM58 26L63.2 12L57 6L50 20ZM17 20L15 6L22 0.8L27 14ZM47 20L49 6L42 0.8L37 14Z';

/** I cristalli dell'ultimo: quattro punte dietro a tutto il resto */
const SHARDS: readonly Shape[] = [
  outline(SPIKES, 3.4),
  fill(SPIKES, 'sky'),
  fill('M6 26L0.8 12L7 6ZM17 20L15 6L22 0.8ZM50 20L58 26L57 6ZM37 14L47 20L42 0.8Z', 'skyLight'),
];

export const CREST_ART: Readonly<Record<PrestigeRank, Art>> = {
  0: art([...shield(IRON), ...rivets('steelLight', 'white')]),
  1: art([...laurel('leafDark', 'leafMid', 'leaf'), ...shield(BRONZE), ...rivets('woodDark', 'woodLight')]),
  2: art([...SWORDS, ...laurel('leafDark', 'leafMid', 'leaf'), ...shield(SILVER), ...rivets('steelMid', 'white')]),
  3: art([...SWORDS, ...laurel('goldDark', 'goldMid', 'gold'), ...shield(GOLD), ...CROWNED, ...GEM]),
  4: art([...SHARDS, ...SWORDS, ...laurel('goldDark', 'goldMid', 'gold'), ...shield(CRYSTAL), ...CROWNED, ...GEM]),
};
