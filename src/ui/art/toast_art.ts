import { type Art, art, type Shape } from './art';
import { disc, fill, line, outline } from './props_base';

/* Le figure degli avvisi: una per tipo, riconoscibile prima di leggere. */

const BADGE = 'M32 3L57 12V33Q55 51 32 61Q9 51 7 33V12Z';

/** Livello nuovo: lo stemma con i galloni che salgono */
export const LEVEL_ART: Art = art([
  outline(BADGE),
  fill(BADGE, 'goldMid'),
  fill('M32 3L7 12V33Q9 51 32 61Z', 'gold'),
  line('M31 5.6L9.4 13.4V32', 'goldLight', 2.4),
  fill('M32 10.4L50 17V33Q48.6 46 32 54Q15.4 46 14 33V17Z', 'manaDark'),
  fill('M32 13L47.6 18.8V33Q46 44.4 32 51.2Q18 44.4 16.4 33V18.8Z', 'manaMid'),
  fill('M32 13L16.4 18.8V33Q18 44.4 32 51.2Z', 'mana'),
  fill('M32 16.6L44.6 28.4V37L32 25.4L19.4 37V28.4ZM32 30L43 40.6L38 45.6L32 40L26 45.6L21 40.6Z', 'void'),
  fill('M32 18.8L43 29V33.4L32 23.4L21 33.4V29Z', 'goldLight'),
  fill('M32 18.8V23.4L21 33.4V29Z', 'white'),
  fill('M32 32.4L40.8 40.8L38 43.4L32 37.6L26 43.4L23.2 40.8Z', 'gold'),
]);

const SHEET = 'M14 10H50V52H14Z';

/** Missione compiuta: l'incarico srotolato, con la spunta */
export const MISSION_ART: Art = art([
  outline(`${SHEET}M8 4H56V14H8ZM8 48H56V59H8Z`),
  fill(SHEET, 'bone'),
  fill('M14 10H28V52H14Z', 'boneLight'),
  fill('M44 10H50V52H44ZM14 14H50V17H14Z', 'boneDark'),
  fill('M8 4H56V14H8ZM8 48H56V59H8Z', 'woodMid'),
  fill('M8 4H56V8H8ZM8 48H56V52H8Z', 'woodLight'),
  fill('M8 4H14V14H8ZM50 4H56V14H50ZM8 48H14V59H8ZM50 48H56V59H50Z', 'goldMid'),
  fill('M8 4H14V8H8ZM50 4H56V8H50ZM8 48H14V52H8ZM50 48H56V52H50Z', 'goldLight'),
  line('M19 23H33M19 29H27', 'boneDark', 2.4),
  line('M20 33L30 43L52 19', 'void', 12),
  line('M20 33L30 43L52 19', 'leafMid', 7),
  line('M20 32L30 41.6L51.6 18', 'leafLight', 2.6),
]);

const HEART = 'M32 60L8 37Q0 26 6 14Q13 4 23 7Q30 9 32 16Q34 9 41 7Q51 4 58 14Q64 26 56 37Z';
const CRACK = 'M32 16L26 25L36 32L28 41L35 48L32 60';

/** Meta' battaglia: il cuore del mostro, mezzo svuotato e incrinato */
export const HALF_ART: Art = art([
  outline(HEART),
  fill(HEART, 'steelDark'),
  fill('M12 14Q17 9 23 11Q16 13 13 21Q11 28 15 34L10 34Q4 24 12 14Z', 'steelMid'),
  fill(`${CRACK}L56 37Q64 26 58 14Q51 4 41 7Q34 9 32 16Z`, 'blood'),
  fill('M58 14Q64 26 56 37L32 60L34 50L51 35Q58 26 54 13Z', 'bloodMid'),
  fill('M38 14Q42 9.6 48 11.6Q42 13 40 19Z', 'white'),
  line(CRACK, 'void', 3.4),
  line('M36 32L43 35M28 41L21 38M26 25L20 23', 'void', 2.4),
]);

const CUP = 'M16 5H48V19Q47 35 36 39V46H43V51H48V60H16V51H21V46H28V39Q17 35 16 19Z';
const EARS = 'M16 11H7Q6 26 20 29M48 11H57Q58 26 44 29';

/** Impresa: la coppa */
export const FEAT_ART: Art = art([
  line(EARS, 'void', 10),
  outline(CUP),
  line(EARS, 'goldMid', 5),
  line('M15 10H7.4Q7 18 12 23', 'goldLight', 2),
  fill(CUP, 'gold'),
  fill('M38 5H48V19Q47 35 36 39V46H43V51H48V60H36V39Q40 26 38 5Z', 'goldMid'),
  fill('M19 9H25Q25 24 29 34Q19 29 19 19Z', 'goldLight'),
  fill('M16 51H48V60H16Z', 'woodMid'),
  fill('M16 51H48V54H16Z', 'woodLight'),
  fill('M16 5H48V9H16Z', 'goldLight'),
  fill('M32 13L34.4 18.6L40 19.4L36 23.4L37 29L32 26.4L27 29L28 23.4L24 19.4L29.6 18.6Z', 'bloodMid'),
]);

const sword = (blade: string, edge: string, guard: string, grip: string, x: number): readonly Shape[] => [
  outline(blade + guard + grip + disc(x, 56, 4)),
  fill(blade, 'steelLight'),
  fill(edge, 'steel'),
  fill(grip, 'woodMid'),
  fill(guard, 'gold'),
  fill(disc(x, 56, 4), 'goldMid'),
  fill(disc(x - 1, 55, 1.8), 'goldLight'),
];

/** Fine sessione di chi gioca senza compagno: le armi riposte */
export const SWORDS_ART: Art = art([
  ...sword('M5 5L15 7L46 38L38 46L7 15Z', 'M5 5L46 38L38 46L7 15Z', 'M51 35L55 39L39 55L35 51Z', 'M47 43L57 53L53 57L43 47Z', 56),
  ...sword('M59 5L57 15L26 46L18 38L49 7Z', 'M59 5L57 15L26 46L22 42Z', 'M13 35L29 51L25 55L9 39Z', 'M17 43L21 47L11 57L7 53Z', 8),
]);
