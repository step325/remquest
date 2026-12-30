import { type Art, art, type Shape } from './art';
import { fill, line, outline } from './props_base';

export { CHEST_CLOSED_ART, CHEST_OPEN_ART } from './props_chest';
export { FLAME_ART } from './props_flame';

/**
 * Il fendente. Niente contorno void: si sovrappone al mostro per un istante e
 * deve sembrare luce, non un oggetto.
 */
export const SLASH_ART: Art = art([
  fill('M57 1Q82 56 1 62Q46 43 57 1Z', 'skyDark'),
  fill('M57 5Q76 53 7 60Q47 43 57 5Z', 'sky'),
  fill('M57 10Q70 49 14 58Q48.5 43 57 10Z', 'skyLight'),
  fill('M56.6 17Q63 45 23 54.6Q49.6 42 56.6 17Z', 'white'),
  fill('M43 4Q47 35 5 47Q35 31 43 4Z', 'skyMid', 0.9),
  fill('M42.4 10Q43.6 32 14 42.6Q35.4 30 42.4 10Z', 'skyLight'),
  fill('M29 8Q30 23 10 31Q24 21 29 8Z', 'sky', 0.8),
  fill('M59 48L60.3 52.7L64 54L60.3 55.3L59 60L57.7 55.3L54 54L57.7 52.7Z', 'white'),
  fill('M40 57L40.8 59.2L43 60L40.8 60.8L40 63L39.2 60.8L37 60L39.2 59.2Z', 'skyLight'),
]);

const BURST =
  'M32 3L37 20L50 11L44 25L61 32L44 38L52 53L38 44L32 61L27 44L13 53L20 38L3 32L20 26L12 11L27 20Z';

/** La scintilla: colpo critico e annunci */
export const SPARK_ART: Art = art([
  outline(BURST, 4),
  fill(BURST, 'gold'),
  // Ogni punta ha una faccia in ombra, come una gemma tagliata
  fill('M32 61L38 44L52 53L44 38L61 32L32 32ZM50 11L44 25L32 32L37 20ZM13 53L27 44L32 32L20 38ZM32 61L32 32L27 44Z', 'goldMid'),
  fill('M52 53L38 44L32 32ZM32 61L38 44L32 32ZM61 32L44 38L32 32Z', 'goldDark'),
  fill('M32 13L35.5 25L43 21L39 28.5L51 32L39 35.5L43 43L35.5 39L32 51L28.5 39L21 43L25 35.5L13 32L25 28.5L21 21L28.5 25Z', 'goldLight'),
  fill('M32 21L35 29L43 32L35 35L32 43L29 35L21 32L29 29Z', 'white'),
]);

const HORN = 'M4 23H15L34 6V58L15 41H4Z';

const horn = (dark: 'goldDark' | 'steelDark', mid: 'goldMid' | 'steelMid', base: 'gold' | 'steel', light: 'goldLight' | 'steelLight'): readonly Shape[] => [
  fill(HORN, mid),
  fill('M4 23H15L34 6V32H4Z', base),
  fill('M4 37H15L34 53V58L15 41H4Z', dark),
  line('M5.4 24.4H15.6L31 10.6', light, 2),
  line('M15 23V41', dark, 2.4),
  fill('M28 11.4L34 6V58L28 52.6Z', light),
  fill('M31.5 8.2L34 6V58L31.5 55.8Z', dark),
];

const WAVES = 'M43 24Q48 32 43 40M51 15Q62 32 51 49';

export const SPEAKER_ON_ART: Art = art([
  outline(HORN),
  line(WAVES, 'void', 9),
  ...horn('goldDark', 'goldMid', 'gold', 'goldLight'),
  line(WAVES, 'skyMid', 5),
  line('M42.6 24.4Q47 32 42.6 39M50.6 15.6Q60.4 31 51 47.6', 'skyLight', 2.4),
]);

const CROSS = 'M43 24L57 40M57 24L43 40';

export const SPEAKER_OFF_ART: Art = art([
  outline(HORN),
  line(CROSS, 'void', 10),
  ...horn('steelDark', 'steelMid', 'steel', 'steelLight'),
  line(CROSS, 'bloodMid', 6),
  line(CROSS, 'blood', 4.4),
  line('M42.6 23.6L48 29.8M56 23.8L53 27.2', 'bloodLight', 1.6),
]);
