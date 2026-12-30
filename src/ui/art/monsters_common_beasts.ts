import { type Art, art } from './art';
import { fill, limbOutline, line, outline } from './monsters_common_brush';

const BAT_WINGS =
  'M25 35Q15 29 9 15Q3.6 24 4 37Q8.6 35 9 47Q14 42 18 51Q21 46 27 48ZM37 34Q46 26 50 6Q59 16 60 33Q55 31 55 45Q50 40 46 51Q42 45 35 48Z';
const BAT_CLAWS = 'M9.6 16L5.6 14.4L8.4 10L11 14.6ZM51.6 8.4L48.4 8L50 4L54.4 5.4Z';
const BAT_HEAD =
  'M18 21L17 4.6Q24 7 27 16L29 14L30.6 16.4L33 15Q37 8 47 7L42 23L46 30L41 31L42 35L37 35L30 40L22 36L17 35L18 31L13 29Z';

/** Pipistrello: in picchiata, orecchie enormi e muso a porcellino */
export const BAT_ART: Art = art([
  outline(`${BAT_WINGS}${BAT_CLAWS}${BAT_HEAD}M22 34H41Q43 46 36 53L37 58H32L31 55L29 58H24L26 53Q19 46 22 34Z`),
  fill('manaDark', BAT_WINGS),
  fill('manaMid', 'M24 36Q15 31 9.6 19Q6 26 6 34.6Q10 35 11 44Q15 41 19 48Q21 45 25 45ZM38 35Q46 28 50 12Q54 20 55 29Q50 32 51 39Q47 38 45 45Q42 42 37 43Z'),
  line('mana', 1.8, 'M24 35Q15 29 9 16L4.6 36M9 17L9.6 45M9.4 17.6L18 49M38 34Q46 26 50 7L59.5 32M50 9L55 43M49.5 10L46 49'),
  line('manaLight', 1.4, 'M17 27.6Q12 23 9 16L5.4 29M43.6 26.6Q48 19 50 9'),
  fill('boneLight', BAT_CLAWS),
  // Corpo peloso e zampe
  line('goldMid', 1.8, 'M28 52L25 57M28 52L28.5 57M34 52L33 57M34 52L36.5 57'),
  fill('manaMid', 'M22 34H41Q43 46 36 54L33 52L31 55L28 52L25 53Q19 45 22 34Z'),
  fill('mana', 'M22 34H36Q37 45 31 52L28 51L25 52Q19 45 22 34Z'),
  fill('manaLight', 'M23 38L27 42L30 39L33 43Q32 48 28 50L26 47L25 48Q22 43 23 38Z'),
  // Testa, con la sua ombra sul petto
  fill('manaDark', 'M22 35H40.6L36 38.4L30 41.6L24 38Z'),
  fill('manaMid', BAT_HEAD),
  fill('mana', 'M18 21L17 4.6Q23.4 8 26 17L29 14L30.6 16.4L33 15Q35 12 40 9L36 21L38 27L34 32L30 38L22 36L17 35L18 31L13 29Z'),
  fill('bloodDark', 'M20 19L19 8.6Q22.6 11 24 17ZM36 18Q38 12 44 9.5L40 21Z'),
  fill('bloodLight', 'M20.4 18L20 11Q22 13 23 17ZM37 17.5Q39 13 42.5 11L39.5 18Z'),
  line('manaLight', 1.4, 'M18.6 20L17.8 6.6M19 23L16 28M27 18Q29 17.4 31 18'),
  // Muso
  fill('white', 'M16.5 23L24 26L23 30Q18 31 17 27ZM29 26L38 22.5Q38 29 34 30.5Q30 31 29 29Z'),
  fill('blood', 'M17.4 24.5L21.5 26L21 30Q18 30 17.5 27ZM29.6 26.6L34 25L34 30Q30.5 30.6 29.6 28.6Z'),
  fill('void', 'M18.4 26H20.2V29H18.4ZM30.8 26.6H32.6V29.6H30.8Z'),
  fill('white', 'M19 25.6H20.4V27H19ZM31.6 26H33V27.4H31.6Z'),
  line('manaDark', 1.8, 'M16 21.5L24.5 25.4M28.6 25.6L38.5 21'),
  fill('manaDark', 'M23.5 29L26 27.5L28.8 29L28.5 32H24Z'),
  fill('void', 'M20 32.5Q26 34 34 32Q32 38.5 27 38.5Q22 38 20 32.5Z'),
  fill('blood', 'M24 37Q27 34.8 30 37Q27 39 24 37Z'),
  fill('white', 'M21.4 33L24 33.4L23 37ZM29.4 33.4L32 32.8L31 36.8Z'),
]);

const RAT_TAIL = 'M48 54Q59 55 57 43Q53 32 57 23Q58 14 50 11';
const RAT_BODY = 'M28 28Q38 20 47 28Q54 35 53 47Q54 54 52 58H11L10 55L16 52L21 45Z';
const RAT_HEAD =
  'M5 36L12 30L17 26Q10 16 17 11Q24 10 27 21Q24 10 33 7Q43 6 43 17Q42 24 37 27Q41 36 35 43Q30 48 21 49L13 49L10 43Q5 41 5 36Z';

/** Ratto gigante: ingobbito, orecchio mozzicato, incisivi in mostra */
export const RAT_ART: Art = art([
  limbOutline(RAT_TAIL, 3.6),
  outline(`${RAT_BODY}${RAT_HEAD}`),
  line('bloodMid', 3.6, RAT_TAIL),
  line('bloodLight', 1.6, 'M50 53.4Q57 53 55.8 43Q52 32 56 23Q57 15 50 11'),
  // Corpo
  fill('steelMid', 'M28 28Q38 20 47 28Q54 35 53 47Q54 54 52 58H20L21 45Z'),
  fill('steel', 'M28 28Q38 21 45 28Q49 34 46 42Q36 40 34 50L32 57H20L21 45Z'),
  fill('steelDark', 'M52 40Q54 54 52 58H42Q51 54 52 40Z'),
  line('steelLight', 1.5, 'M38 25.4Q43 25 46 29M42 31L45 33M40 35L43 37'),
  fill('steelMid', 'M34 55Q34 44 42 42Q51 43 51 52L49 56Z'),
  fill('steel', 'M34.6 54Q35 45 42 43Q46 43.6 47 46Q40 47 38 55Z'),
  line('steelDark', 1.3, 'M47 33L49.5 36M48.4 38L50.6 41M34 54Q34 44 42 42'),
  fill('steelLight', 'M22 48L31 46L29.6 50L31 51.4L28 53L28.6 57H20Z'),
  // Zampe
  fill('bloodMid', 'M37 53.6Q45 52 50 55V58H30.6L31 56Z'),
  fill('bloodLight', 'M37 54Q43 53 46 54.6L45 56.2H32Z'),
  fill('steelDark', 'M22 45L32 45L29 52L21 57L15 54.4Z'),
  fill('steel', 'M21 45L30 45L26.6 50.6L20 55L15 53.4Z'),
  fill('steelLight', 'M20.6 46L25 46L20 52L16 53Z'),
  fill('bloodLight', 'M18 52L21 55.5L18 58H11L10 55.5L14 53Z'),
  line('boneLight', 1.3, 'M11 56L9 58M14 56.4L12.6 58.4M17.4 56.4L16.6 58.4M32.4 56.6L30.4 58.2M36 56.8L34.4 58.4M39.6 57L38.4 58.4'),
  // Orecchie, quella vicina con il morso
  fill('steelMid', 'M17 27Q10 16 17 11Q24 10 27 21L26 26Z'),
  fill('steel', 'M17.4 26Q11.6 17 17.4 11.6L20 12Q15 17 19 25Z'),
  fill('bloodMid', 'M19 24Q15 17 19 13.6Q23 14.6 24.4 22Z'),
  fill('steelMid', 'M27 24Q23 10 33 7Q37 6 40 8.6L37.6 12L43 14Q44 24 34 28Z'),
  fill('steelLight', 'M26.6 20Q25 10 33 7.4Q36 6.6 38.6 8Q31 9 29.6 14L29 22Z'),
  fill('bloodMid', 'M30 23Q28 13 34 11L36 13.6L40.4 16Q40 22 34 25Z'),
  fill('bloodLight', 'M31 21Q30 14 33.6 12.6L35 15L34 22Z'),
  // Testa
  fill('steelMid', 'M5 36L12 30L20 24Q30 20 37 27Q41 36 35 43Q30 48 21 46L10 43Q5 41 5 36Z'),
  fill('steel', 'M5 36L12 30L20 24Q28 21 33 25Q35 34 28 40Q20 43 10 42Q5 41 5 36Z'),
  fill('steelLight', 'M6 35L12 30.6L20 25Q26 22.6 30 24Q22 27 18 32Q12 34 8 37Z'),
  // Bocca
  fill('void', 'M9 42Q18 44 28 40Q26 48 20 49L13 49Z'),
  fill('blood', 'M14 48.4Q18 44.6 23 46.4L20 48.6Z'),
  fill('boneLight', 'M10 42H13V48.6L10.6 47.6ZM13.6 42.4H16.6L16 48L13.6 48.4Z'),
  fill('bloodLight', 'M4.6 34.6L8.6 33L10 36.6L7 39L4.6 37.6Z'),
  fill('white', 'M5.8 35H7.4V36.4H5.8Z'),
  // Occhio cattivo, cicatrice, baffi
  fill('void', 'M17 31L26 28.6Q27 35 21.6 36Q17.6 35.6 17 31Z'),
  fill('blood', 'M18.6 32L24.6 30.4Q24.6 34 21.6 34.4Q19 34.4 18.6 32Z'),
  fill('white', 'M20 31.4H21.8V33.2H20Z'),
  line('steelDark', 1.8, 'M16.4 30.6L26.6 27.4'),
  line('steelLight', 1.2, 'M29.6 36L32.6 34.4M28.6 39L32 37.6'),
  line('steelDark', 1.1, 'M12 37.6H12.1M14.6 39H14.7M15.4 36.6H15.5'),
  line('bloodMid', 1.3, 'M18.4 37L20.4 40M21.6 37L23.2 39.4'),
  line('ink', 0.8, 'M13 39L4 44M15 40.4L7 48'),
]);

const SPIDER_RIGHT_LEGS = 'M42 34L53 14L59 38M36 39L53 31L58 57M34 43L45 42L47.6 57';
const SPIDER_LEGS = `M22 37L12 21L5 41M20 41L9 35L6.6 57${SPIDER_RIGHT_LEGS}`;
const SPIDER_FRONT = 'M20 45L14.6 47L15.6 57M34 44L38.4 47L37.6 57';
const SPIDER_ABDOMEN = 'M27 28Q24 14 34 7Q46 3 53 14Q57 27 48 36Q38 42 30 37Z';
const SPIDER_HEAD = 'M14 39Q14 29 24 28Q35 27 38 37Q38 47 31 50L30 55L27 57L25.6 52H23.6L21 57L18.6 54L19 49Q14 46 14 39Z';

/** Ragno gigante: addome con il teschio, otto zampe, troppi occhi */
export const SPIDER_ART: Art = art([
  limbOutline(`${SPIDER_LEGS}${SPIDER_FRONT}`, 3.4),
  outline(`${SPIDER_ABDOMEN}${SPIDER_HEAD}`),
  line('steelMid', 3.4, SPIDER_LEGS),
  // Le zampe di destra sono in ombra: senza questo tono spariscono sul pannello
  line('steel', 3.4, SPIDER_RIGHT_LEGS),
  line('steel', 3.4, SPIDER_FRONT),
  line('steelLight', 1.2, 'M14 47.4L14.8 55M37.8 47.6L37 55'),
  line('steel', 1.4, 'M21 35L12 20.4L5 38M18 39.6L8.6 34.4L6 52'),
  line('steelLight', 1.2, 'M43 32L52.8 13.6L56 24M39 37L52.6 30.4L55.6 44M37 42L44.6 41.4'),
  line('bloodMid', 2.4, 'M12 21H12.1M9 35H9.1M53 14H53.1M53 31H53.1M45 42H45.1'),
  // Addome
  fill('steelDark', SPIDER_ABDOMEN),
  fill('steelMid', 'M27 28Q24 14 34 7Q43 4 48 11Q51 23 42 32Q35 36 29 34Z'),
  fill('steel', 'M27.6 27Q25 14 34 8Q38 6.4 42 7.6Q33 11 31 18Q30 24 30.6 29Z'),
  line('steelLight', 1.4, 'M28 22Q28 13 34.6 9M31 20L33.4 17M32.4 24L34 21.6'),
  line('steel', 1.2, 'M49 28L51 30M45 33L46.6 35M51 22L53 23'),
  fill('blood', 'M36 13Q42 9 47 14Q49 19 46 22L45 26L38 27L37 23Q33 18 36 13Z'),
  fill('void', 'M37.4 17L41 17.6L40.4 21.4L37.4 21ZM43 17L46.4 15.6L46.6 19.6L43.6 20.6ZM41 22L42.6 21.6L42.6 23.6Z'),
  line('void', 0.9, 'M40 25V27M42.4 24.8V26.6'),
  // Capo
  fill('steelMid', SPIDER_HEAD),
  fill('steel', 'M14.6 39Q15 30 24 29Q30 28.6 33 32Q33 41 25 45Q18 46 16 43Z'),
  fill('steelLight', 'M15.4 37Q16.4 31 24 30Q27 29.8 29 31Q21 32 18 38Z'),
  line('steelDark', 1.2, 'M27 29.6L26 32M31 30.6L29 33M35.6 38L33 39'),
  // Zanne
  fill('void', 'M19 47.6H31.6L30 51H20Z'),
  fill('boneLight', 'M19.4 48.6H24L23 52L20.8 57L18.8 54ZM25.6 48.6H30.6L30 54.4L27.2 57L26 52Z'),
  fill('boneDark', 'M22.4 48.6H24L23 52L20.8 57L21 53ZM29 48.6H30.6L30 54.4L27.2 57L28.6 53Z'),
  // Occhi
  fill('void', 'M15.6 37L23 39.6Q23 45 19.6 45Q15.6 43 15.6 37ZM25 39.8L34 36Q34.4 44 29.6 45.4Q25 45 25 39.8Z'),
  fill('blood', 'M16.6 38.8L22 40.6Q21.8 44 19.6 44Q16.8 42.4 16.6 38.8ZM26 40.6L33 37.8Q32.8 43 29.4 44.2Q26.2 44 26 40.6Z'),
  fill('white', 'M18 40.2H19.8V42H18ZM28 40.4H29.8V42.2H28Z'),
  fill('void', 'M18 33H21.4V36.4H18ZM26 32.6H29.6V36.2H26Z'),
  fill('bloodLight', 'M18.8 33.8H20.6V35.6H18.8ZM26.8 33.4H28.8V35.4H26.8Z'),
]);
