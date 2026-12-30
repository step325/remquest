/** Le illustrazioni dell'Emporio, per identificativo d'articolo. */

import { type Art, art } from './art';
import { SCENE_ITEM_ART } from './goods_scenes';
import { STRIKE_ITEM_ART } from './goods_strikes';
import { CHEST_ITEM_ART } from './goods_chests';
import { FRAME_ITEM_ART } from './goods_frames';
import { MUSIC_FLUTE_ART } from './goods_music_flute';
import { MUSIC_LOFI_ART } from './goods_music_lofi';
import { MUSIC_MEDIEVAL_ART } from './goods_music_medieval';
import { MUSIC_NATURE_ART } from './goods_music_nature';
import { SOUND_ITEM_ART } from './goods_sounds';
import { HAT_ITEM_ART } from './goods_hats';
import { DECOR_ITEM_ART } from './goods_decor';
import { ART_FORGE, ART_PARCHMENT } from './items_craft';
import { ART_CRYPT, ART_GAMEBOY } from './items_themes';
import { THEME_ART_B } from './items_themes_b';
import { THEME_ART_A } from './items_themes_a';

/** Gettone salva-serie: la fiamma dei giorni di fila, chiusa in un amuleto */
export const ART_TOKEN: Art = art([
  // Catena: chiusa ad anello, col vuoto in mezzo
  { d: 'M25 18L14 10L19 4H45L50 10L39 18', stroke: 'void', width: 7 },
  { d: 'M27 13H37L45 18L54 29V49L43 61H21L10 49V29L19 18Z', fill: 'void' },
  { d: 'M25 18L14 10L19 4H45L50 10L39 18', stroke: 'goldMid', width: 3.4 },
  { d: 'M25 18L14 10L19 4H45L50 10L39 18', stroke: 'goldLight', width: 1.2 },
  { d: 'M22.5 13.5L20 17M18 10.5L15.5 13.5M18 7L14 6M24 2.5V5.5M29.5 2.5V5.5M35 2.5V5.5M40.5 2.5V5.5M46 7L50 6M46 10.5L48.5 13.5M41.5 13.5L44 17', stroke: 'void', width: 1.3 },
  // Corpo d'oro
  { d: 'M27 15H37L39 19L52 30V48.5L42 59.5H22L12 48.5V30L25 19Z', fill: 'goldMid' },
  { d: 'M27 15H37L38 17L27 19L15 31V48L12 48.5V30L25 19Z', fill: 'goldLight' },
  { d: 'M52 34V48.5L42 59.5H24L26 56H40L49 47Z', fill: 'goldDark' },
  { d: 'M27 21H37L49 31V47L41 56H23L15 47V31Z', fill: 'gold' },
  { d: 'M29.5 15H34.5V18H29.5Z', fill: 'void' },
  // Smalto
  { d: 'M28 24H36L46 32.5V45.5L39.5 53H24.5L18 45.5V32.5Z', fill: 'void' },
  { d: 'M28.6 26H35.4L44 33.4V44.8L38.6 51H25.4L20 44.8V33.4Z', fill: 'skyDark' },
  { d: 'M28.6 26H35.4L20 40V33.4Z', fill: 'skyMid' },
  // Fiamma
  { d: 'M33 27L39 35L41 41L38 48L34 50.5H29L25 47L23.5 41L27 35L28.5 38.5Z', fill: 'void' },
  { d: 'M33 30L37.4 36L39 41L36.6 46.8L33.4 49H29.8L26.6 46L25.4 41L27.2 38L29.4 41Z', fill: 'flame' },
  { d: 'M32.6 36L35.5 41.5L34.5 46L32.5 48H30.5L28.5 45L29 42.5L31 43Z', fill: 'goldLight' },
  { d: 'M37.4 36L39 41L36.6 46.8L33.4 49L36 42Z', fill: 'blood' },
  // Borchie
  { d: 'M16.5 27.5L19 30L16.5 32.5L14 30ZM47.5 27.5L50 30L47.5 32.5L45 30ZM19 49L21.5 51.5L19 54L16.5 51.5ZM45 49L47.5 51.5L45 54L42.5 51.5Z', fill: 'bloodMid' },
  { d: 'M16.5 27.5L19 30H14ZM47.5 27.5L50 30H45ZM19 49L21.5 51.5H16.5ZM45 49L47.5 51.5H42.5Z', fill: 'bloodLight' },
]);

/** Il borsellino dell'insegna: gonfio, col laccio che non chiude piu' bene */
export const PURSE_ART: Art = art([
  { d: 'M18 3H46L50 9L45 20L56 33L61 46L58 56L50 61H14L6 56L3 46L8 33L19 20L14 9Z', fill: 'void' },
  { d: 'M21 21H43L53 34L58 46L55.5 54.5L49 59H15L8.5 54.5L6 46L11 34Z', fill: 'woodMid' },
  { d: 'M21 21H34L20 34L15 46L17 59H15L8.5 54.5L6 46L11 34Z', fill: 'wood' },
  { d: 'M21 21H26L14.5 35L9.5 46L11 52L8.5 51L6 46L11 34Z', fill: 'woodLight' },
  { d: 'M43 21L53 34L58 46L55.5 54.5L49 59H38L48 52L50 44L47 34L38 23Z', fill: 'woodDark' },
  // Monete che spuntano dalla bocca
  { d: 'M22 4H31L33 7V13H20V7Z', fill: 'gold' },
  { d: 'M22 4H28L21 12H20V7Z', fill: 'goldLight' },
  { d: 'M35 5H41L44 8V13H33V8Z', fill: 'goldMid' },
  { d: 'M35 5H39L34 11H33V8Z', fill: 'gold' },
  // Bocca arricciata e laccio
  { d: 'M16.5 9L21 13L26 10L32 13.5L38 10L43 13L47.5 9L43 18H21Z', fill: 'wood' },
  { d: 'M16.5 9L21 13L26 10L28 11.2L25 18H21Z', fill: 'woodLight' },
  { d: 'M38 10L43 13L47.5 9L43 18H37Z', fill: 'woodMid' },
  { d: 'M20 19.5H44M40 20L46 26M40 20L41 29', stroke: 'void', width: 5 },
  { d: 'M20 19.5H44M40 20L46 26M40 20L41 29', stroke: 'blood', width: 2.4 },
  { d: 'M20 19H32', stroke: 'bloodLight', width: 1.2 },
  // Toppa cucita con la moneta
  { d: 'M26 34H36L41 39V48L36 53H26L21 48V39Z', fill: 'woodDark' },
  { d: 'M27 36H35L39 40V47L35 51H27L23 47V40Z', fill: 'goldMid' },
  { d: 'M27 36H35L23 47V40Z', fill: 'goldLight' },
  { d: 'M28 38.5H34L36.5 41V46L34 48.5H28L25.5 46V41Z', fill: 'gold' },
  { d: 'M29.5 40.5H32.5V46.5H29.5Z', fill: 'goldDark' },
]);

export const ITEM_ART: Readonly<Record<string, Art>> = {
  'theme:gameboy': ART_GAMEBOY,
  'theme:crypt': ART_CRYPT,
  'theme:forge': ART_FORGE,
  'theme:parchment': ART_PARCHMENT,
  ...THEME_ART_A,
  ...THEME_ART_B,
  ...SCENE_ITEM_ART,
  ...STRIKE_ITEM_ART,
  ...CHEST_ITEM_ART,
  ...FRAME_ITEM_ART,
  ...SOUND_ITEM_ART,
  ...MUSIC_LOFI_ART,
  ...MUSIC_MEDIEVAL_ART,
  ...MUSIC_FLUTE_ART,
  ...MUSIC_NATURE_ART,
  ...HAT_ITEM_ART,
  ...DECOR_ITEM_ART,
  token: ART_TOKEN,
};
