/** Copertine della natura, per identificativo d'articolo; il camino, l'unica al chiuso, sta qui. */

import type { Art } from './art';
import { box, cover, fill, gon, line, outline } from './goods_music_kit';
import { ART_FOREST, ART_SHORE, ART_STORM } from './goods_music_nature_wild';

const SHELF = 'M3 26H61V31L57 34H7L3 31Z';
const BODY = 'M6 33H58V56H61V60H3V56H6Z';
const MOUTH = 'M17 56V44Q17 36.4 32 36.4Q47 36.4 47 44V56Z';

/** Il camino: uno stivale ad asciugare, l'accetta di chi ha lavorato */
const ART_HEARTH: Art = cover({ x: 45, y: 18, label: ['bloodMid', 'flame', 'flameLight'] }, [
  outline(`${SHELF}${BODY}`),
  // Muro di pietra
  fill(BODY, 'steelDark'),
  fill(box([7, 35, 8, 4], [7, 40, 5, 4.4], [13, 40, 4, 4.4], [7, 45.4, 8.6, 4.4], [7, 50.8, 5, 4.6], [13, 50.8, 3.6, 4.6], [16, 35, 7, 2.6]), 'steel'),
  fill(box([24.4, 34.6, 7, 2], [41, 35, 7, 2.6], [49.4, 35, 7.6, 4], [48, 40, 4, 4.4], [53, 40, 4, 4.4], [48.4, 45.4, 8.6, 4.4], [48, 50.8, 3.4, 4.6], [52.4, 50.8, 4.6, 4.6]), 'steelMid'),
  line('M7.4 35.4H14M7.4 40.4H11.4M7.4 45.8H15M7.4 51.2H11.4M16.4 35.4H22', 'steelLight', 0.9),
  // Bocca e arco di conci
  outline(MOUTH, 3),
  fill(MOUTH, 'night'),
  line('M15.8 55V44Q15.8 35 32 35Q48.2 35 48.2 44V55', 'boneDark', 2.6),
  line('M15.4 54V44Q15.8 35 31 34.6', 'boneLight', 1),
  fill('M29 33H35L34 38H30Z', 'void'),
  fill('M30 33.4H34L33.4 37H30.6Z', 'gold'),
  fill('M18.6 55V45Q19 39 32 39Q45 39 45.4 45V55Z', 'bloodDark'),
  // Fuoco, dal rosso al bianco
  fill('M20 54Q18 47 23 43Q23.4 46 25.6 46.4Q25 40.6 31 37.8Q31 42 35 44Q36.6 42.6 36.4 40.4Q42 44 40.4 47.6Q42.4 47 42.6 45.4Q45.4 50 43 54Z', 'blood'),
  fill('M22.6 54Q21.4 50 23.6 46.6Q25 49.4 27.4 48.6Q26.4 43.4 30.4 41Q31 45 35 47Q37 46.4 37.4 44.4Q40 48 38.6 50Q41 50 41 48.6Q42.4 51.6 40.6 54Z', 'flame'),
  fill('M25.6 54Q25.4 51.4 28.6 51Q28 47.4 30.6 45.4Q31.4 48.6 34.8 50Q37 50 37.6 48.8Q38.4 52 36.6 54Z', 'gold'),
  fill('M29 54Q29.4 51.4 31 50.4Q32 52.4 34.6 52.4L34 54Z', 'white'),
  line('M22 41.6H22.1M40.4 42.4H40.5M27 40.4H27.1', 'gold', 1.2),
  // Ceppi sugli alari
  line('M22 55.4L41 51.6M23 51.8L42 55.4', 'void', 5),
  line('M22 55.4L41 51.6', 'woodMid', 3),
  line('M23 51.8L42 55.4', 'wood', 3),
  line('M24 51.4L39 54.2', 'woodLight', 0.9),
  line('M28 53.2L31 53.8M34 54.2L36.6 54.6', 'flame', 1.1),
  fill(gon(42, 55.2, 1.6, 8), 'woodLight'),
  // Focolare
  fill('M3 56H61V60H3Z', 'steelMid'),
  line('M3.6 56.5H60', 'steelLight', 1.1),
  fill('M19 56H45L48 58.4H16Z', 'flameDark'),
  line('M14 57V60M26 58.6V60M38 58.6V60M51 57V60', 'night', 0.9),
  // Mensola
  fill(SHELF, 'woodMid'),
  fill('M3 26H61V28.4H3Z', 'wood'),
  fill('M44 28.4H61V31L57 34H40Z', 'woodDark'),
  line('M3.6 26.6H59', 'woodLight', 1.2),
  line('M8 30.6H18M22 31.6H30M46 30.6H53', 'woodDark', 0.9),
  // Candela, orologio, vasetto
  fill('M6 26V23H7.6V14H12.4V23H14V26Z', 'void'),
  fill('M8.8 15.4H11.2V23H8.8Z', 'boneLight'),
  fill('M10.4 15.4H11.2V23H10.4Z', 'boneDark'),
  fill('M7 23.4H13V25H7Z', 'gold'),
  fill('M10 4.6Q14.4 9.6 12.4 12.6Q10 15.4 7.6 12.6Q5.8 9.6 10 4.6Z', 'void'),
  fill('M10 7Q12.6 10 11.4 12Q10 13.6 8.6 12Q7.4 10 10 7Z', 'flame'),
  fill('M10 9.6Q11.2 11.2 10 12.6Q8.8 11.2 10 9.6Z', 'goldLight'),
  fill('M16.6 26V17Q17 10 23.4 10Q29.8 10 30.2 17V26Z', 'void'),
  fill('M18 25.4V17Q18.4 11.4 23.4 11.4Q28.4 11.4 28.8 17V25.4Z', 'wood'),
  fill('M26 12Q28.6 13.4 28.8 17V25.4H26Z', 'woodDark'),
  line('M18.8 24V17Q19.2 12.6 22.6 12.2', 'woodLight', 1),
  fill(gon(23.4, 17.4, 4, 12), 'goldMid'),
  fill(gon(23.4, 17.4, 3, 12), 'boneLight'),
  line('M23.4 17.4V15.4M23.4 17.4L25 18.2', 'void', 1),
  line('M20.4 23.4H26.4', 'gold', 1.1),
  // Accetta appoggiata
  line('M47 58.4L53.8 36', 'void', 4.6),
  fill('M51 35.6L62.4 33.4Q63.4 42 58.6 48L48.6 43.4Z', 'void'),
  fill('M52.4 37L56 36.4L54 44.2L50.4 42.6Z', 'steelMid'),
  fill('M56 36.4L61.2 35.2Q61.8 41.4 58.2 46.2L54 44.2Z', 'steelLight'),
  line('M60.8 36.4Q61 41.4 58.2 45', 'white', 1.1),
  line('M47 58.4L53.8 36', 'woodLight', 2),
  line('M48.2 57L50.6 49.2', 'wood', 0.9),
  // Stivale davanti al fuoco
  fill('M5 47H11.4V53.6L16.6 56V60H5Z', 'void'),
  fill('M6.4 48.4H10V54.4L15.2 57V58.6H6.4Z', 'wood'),
  fill('M6.4 48.4H10V50.4H6.4Z', 'boneLight'),
  line('M7.2 51V57', 'woodLight', 1),
  line('M6.4 59H15.4', 'woodDark', 1.2),
  line('M9 53H10M9.4 55H10.8', 'goldLight', 0.9),
]);

export const MUSIC_NATURE_ART: Readonly<Record<string, Art>> = {
  'music:storm': ART_STORM,
  'music:forest': ART_FOREST,
  'music:shore': ART_SHORE,
  'music:hearth': ART_HEARTH,
};
