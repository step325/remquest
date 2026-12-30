import { type Art, art } from './art';
import { fill, limbOutline, line, outline } from './monsters_common_brush';

const CRAB_LEGS = 'M17 46L8 45L5 53M20 49L12 50L11 57M24 51L19 54L20 56.8M46 46L55 44L59 52M44 49L52 50L54 57M39 51L44 54L43 56.8';
const CRAB_SHELL = 'M11 41Q12 27 33 26Q53 27 54 41Q50 53 33 54Q15 53 11 41Z';
const CRAB_BIG = 'M4 21Q3 8 17 4L14.6 14L18 16L26 9Q29 22 19 29L18 36L12 38L10 30Q5 28 4 21Z';
const CRAB_SMALL = 'M45 24Q43 15 50 11L51.6 18L54 18L59.6 13Q62 24 55 29L54 38L48 37L49 29Q46 28 45 24Z';
const CRAB_ARMOR = 'M12 37Q14 24 27 22L30 17L35 17L38 22Q51 24 53 37L45 34L42 39L33 36L24 39L20 34Z';

/** Granchio corazzato: piastra chiodata sul guscio e una chela da fabbro */
export const CRAB_ART: Art = art([
  limbOutline(CRAB_LEGS, 3),
  outline(`${CRAB_SHELL}${CRAB_BIG}${CRAB_SMALL}${CRAB_ARMOR}`),
  line('flameDark', 3, CRAB_LEGS),
  line('flame', 1.2, 'M16 45.4L8 44.4L5 51M19 48.6L11.6 49.4L10.6 55M46 45.4L54.6 43.6M45 48.6L51.6 49.4'),
  // Chela grande
  fill('flameDark', CRAB_BIG),
  fill('flame', 'M4 21Q3.4 9 15.6 5L13 14.6L17.6 17.6L24.6 11.6Q25 20 17 25.6L13 26L13.6 36L12 37L10.4 29.6Q5 28 4 21Z'),
  fill('flameLight', 'M5 19Q5.4 10.4 13.6 6.6Q9.4 12 9.6 18L7 24Q5 22 5 19Z'),
  line('boneLight', 1.5, 'M14.8 9.6L14 13.4M20.6 15.4L23.6 12.6'),
  fill('steelMid', 'M8 24L20 22.6L21 27L18 30L10.6 30.6Z'),
  fill('steelLight', 'M8 24L18 23L17 25L9.4 26.6Z'),
  line('steelDark', 1, 'M12 28H12.1M17 27.6H17.1'),
  // Chela piccola
  fill('flameDark', CRAB_SMALL),
  fill('flame', 'M45.4 24Q44 16 49.6 12.4L51 19L54.6 19.4L58.6 15.6Q59 22 53 26L51.6 36L48.6 36L49.6 28.4Q46 27.6 45.4 24Z'),
  fill('flameLight', 'M46 22Q45.6 17 48.8 14.6L49 21L47.6 25Z'),
  // Guscio
  fill('flameDark', CRAB_SHELL),
  fill('flame', 'M11 41Q12 28 33 27Q46 28 47 38Q44 49 27 50Q15 49 11 41Z'),
  fill('flameLight', 'M13 43Q18 48.6 27 48.6L23 51Q15.6 48.6 13 43Z'),
  // Piastra
  fill('steelMid', CRAB_ARMOR),
  fill('steel', 'M12 37Q14 24 27 22L30 17L32 17Q34 27 30 36.6L24 38.6L20 33.6Z'),
  fill('steelLight', 'M13 34Q15.6 25 27.6 23.2L30.4 18L31.4 18L30 25Q20 26.6 16.6 33Z'),
  line('steelDark', 1.4, 'M20.4 33L22 25M44.6 33L43 25.6M33 35V28'),
  line('ink', 1.6, 'M25.6 27.6H25.7M38.6 28H38.7M17.6 32.6H17.7M48.6 33H48.7'),
  // Muso sotto la visiera
  fill('void', 'M18 37L29.6 40.4L29 45.6Q23 47 19.6 44ZM34 40.6L46 37Q47 44 41 46Q35.6 46.6 34 44.6Z'),
  fill('gold', 'M19.6 39L28.2 41.6L27.8 44.4Q23 45.4 20.8 43ZM35.4 41.8L44.6 39Q44.6 43.4 40.4 44.6Q36.4 45 35.4 43.8Z'),
  fill('void', 'M22.6 40H25V44.8H22.6ZM37.4 41.2H40V44.8H37.4Z'),
  fill('white', 'M22 40.4H23.6V42H22ZM36.8 41.4H38.4V43H36.8Z'),
  fill('void', 'M23 48.4Q31 46.6 40 48L37 52Q31 53 26 51.8Z'),
  fill('boneLight', 'M25.6 48L29 47.6L27.6 50.6ZM34.4 47.6L38 47.8L36 50.8Z'),
]);

const SNAIL_BODY = 'M4 58L6 54Q9 50 8 43Q5 33 12 29Q21 28 23 37Q25 46 34 47H50L60 56L58 58Z';
const SNAIL_SHELL = 'M20 35Q18 14 38 11Q58 13 59 32Q58 49 40 50Q23 49 20 35Z';
const SNAIL_SPIKES = 'M23 20L20 11L30 14ZM35 13L39 4L44 13ZM50 16L58 11L56 23Z';
const SNAIL_EYES = 'M11 31L7 20M17 30L17 18';

/** Lumaca corazzata: guscio ferrato e nessuna fretta */
export const SNAIL_ART: Art = art([
  limbOutline(SNAIL_EYES, 3),
  outline(`${SNAIL_BODY}${SNAIL_SHELL}${SNAIL_SPIKES}M3.8 19L6 14.6L10.6 15.4L11 20L7 22ZM13.6 17L16 12.4L20.6 14L20.4 18.6L16 20Z`),
  // Corpo molle
  fill('bloodMid', SNAIL_BODY),
  fill('bloodLight', 'M5 57L7 54Q10 50 9 43Q6.6 34 12 30Q17 30 18 38Q19 48 30 51L50 52L54 55.4Q36 56 24 54.6Q12 54 5 57Z'),
  fill('flameLight', 'M8.6 40Q7.6 33 12.4 30.8Q14 32 12.4 36Q11 42 12 47Q11 52 8 54Q10.4 48 8.6 40Z'),
  line('blood', 1.3, 'M16 55.6L18 52.4M24 56.6L26 53.6M33 57L34.6 54.4M42 57L43 54.6'),
  line('bloodLight', 3, SNAIL_EYES),
  line('flameLight', 1.1, 'M10 30L6.6 20.6M16.4 28V19'),
  // Guscio
  fill('goldDark', SNAIL_SHELL),
  fill('goldMid', 'M20 35Q18 14 38 11Q52 12 54 28Q53 42 38 45Q24 45 20 35Z'),
  fill('gold', 'M21 33Q20 16 37 12.4Q45 12.4 48 17Q35 16 29 25Q26 32 27 40Q22 38 21 33Z'),
  line('woodDark', 2.4, 'M26 47Q24 27 39 22Q51 22 51 33Q49 42 40 41Q33 39 35 32Q39 28 43 32'),
  line('goldLight', 1.3, 'M23 28Q25 18 35 14.4M30.6 32Q32 26 38 24.6'),
  // Ferri: fascia e punte
  fill('steelMid', SNAIL_SPIKES),
  fill('steelLight', 'M23 20L20 11L25 16ZM35 13L39 4L39 13ZM50 16L58 11L52.6 18Z'),
  fill('steelDark', 'M20.4 27L31 12.6L35 11.6L21.4 32ZM49 14Q58 19 59 32L57.6 39Q58 24 47 14Z'),
  fill('steel', 'M21 25L31 13L33.6 12.4L21.6 28.6Z'),
  line('ink', 1.4, 'M24 24H24.1M29 17.6H29.1M53.6 18.6H53.7M57.6 28H57.7'),
  // Occhi in cima ai peduncoli
  fill('ink', 'M3.8 19L6 14.6L10.6 15.4L11 20L7 22ZM13.6 17L16 12.4L20.6 14L20.4 18.6L16 20Z'),
  fill('void', 'M4.6 17.4H7.6V20.6H4.6ZM14.4 15.4H17.6V18.8H14.4Z'),
  fill('white', 'M5 17.6H6.2V18.8H5ZM15 15.6H16.2V16.8H15Z'),
  line('bloodDark', 1.9, 'M5 15.2L10.2 16.4M14.8 14.2L19.8 13.6'),
  // Muso
  fill('void', 'M7.6 38Q13 40 19 37Q19 44 14 45Q9 44.6 7.6 38Z'),
  fill('boneLight', 'M9.4 38.8L12 39.2L11 42ZM14.6 39L17.4 38.2L16.6 41.4Z'),
]);
