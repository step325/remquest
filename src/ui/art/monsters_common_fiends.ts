import { type Art, art } from './art';
import { fill, line, outline } from './monsters_common_brush';

const ZOMBIE_HEAD = 'M20 16Q20 5 33 4Q46 4 48 15Q49 23 45 28L42 33L33 36L25 34L23 28Q19 24 20 16Z';

const ZOMBIE_FAR_ARM = 'M30 32.6L13 32.6L7 32L4 35.4L4 40L6 40L7 37.6L8 40.6L10 40L10.6 37.4L30 39Z';
const ZOMBIE_ARM =
  'M36 38L12 39.6L6 40.6L4 44L3.8 48.4L5.6 48.6L6.4 46L6.8 49L8.8 49L9.4 46L9.8 48.4L11.6 48.4L13 45L36 44.6Z';

/** Zombie: braccia avanti, mascella pendula, la camicia della sepoltura */
export const ZOMBIE_ART: Art = art([
  outline(`${ZOMBIE_HEAD}${ZOMBIE_FAR_ARM}${ZOMBIE_ARM}M30 33H44Q51 35 52 46L50 50L53 58H39L38 53L34 53L33 58H19L20 55L25 53L27 44Z`),
  // Gambe
  fill('steelDark', 'M37 45H51L50 50L51 55H41Z'),
  fill('steelMid', 'M27 45H40L37 51L34 52L33 55L31 53.6L29 55L25.4 53Z'),
  line('steel', 1.2, 'M28 48L27 52'),
  fill('leafDark', 'M41 54L44 55L47 53.6L51 55L53 58H39Z'),
  fill('leafMid', 'M25 53L29 55L31 53.6L33.4 55V58H19L20 55.4Z'),
  line('leafLight', 1.1, 'M20.6 56.4L25 54.8'),
  // Braccio lontano
  fill('leafDark', ZOMBIE_FAR_ARM),
  line('leafMid', 1.6, 'M7 34L14 34.4L24 34.4'),
  // Camicia a brandelli
  fill('woodMid', 'M29 33H44Q51 35 52 47L48 45.6L46 49L42 46L38 49.4L34 46.4L29 49L27 46Z'),
  fill('wood', 'M29 33H40Q43 40 40 46L38 48.4L34 45.6L29.6 48L27.6 46Z'),
  line('woodDark', 1.2, 'M48.6 40L50 44M46 43L46.4 45.4'),
  // Braccio vicino, con l'osso scoperto
  fill('leafMid', ZOMBIE_ARM),
  fill('leaf', 'M34 38.6L12 40.4L6.4 41.4L5 45L8 43.6L12.6 43L34 42Z'),
  fill('bloodMid', 'M16 40.6L25 39.8L24 44.4L17 44.8Z'),
  line('boneLight', 1.9, 'M18 42.8L23 42.4'),
  line('boneLight', 1.2, 'M4.6 48L4.2 49.4M7.6 48.6L7.4 50M10.6 48L10.6 49.4M5 40L4.8 41'),
  fill('woodMid', 'M33 36Q38 33 43 35.6Q46 40 42 45L35 46.6L33 45L30 46.6L28.6 43L30 41L28 38.4Z'),
  fill('woodLight', 'M33 36.4Q37 34 41 35.8L39 39L30 40.4L29 38.6Z'),
  line('woodDark', 1.2, 'M33 43.4L36.6 42.6M39.6 44L42 41.4M31.6 41.6H33'),
  // Testa
  fill('leafMid', ZOMBIE_HEAD),
  fill('leaf', 'M20 16Q20 5 33 4.6Q40 5 42 12Q42 20 37 26L33 34L25 33.6L23.6 28Q19 24 20 16Z'),
  fill('leafLight', 'M21 16Q21 7 31 5.6Q26 10 24.6 15L22 20Z'),
  fill('leafDark', 'M47 13Q49 23 45 28L42 33L34 36Q41 28 44 24Q47 19 47 13Z'),
  line('leafDark', 1.6, 'M43 16Q47 15 46 19Q45 22 43 21'),
  // Cervello e gli ultimi capelli
  fill('bloodDark', 'M31 4Q41 3 45 9L42 13L38 11L35 12L31 9Z'),
  fill('bloodLight', 'M32.6 5.4Q40 4.4 43 9L41.6 11L38 9.4L35 10.4L32.6 8Z'),
  line('bloodMid', 1, 'M35.6 5.4V8M39 6L38 8.6'),
  fill('woodDark', 'M20.4 13Q22 6 30 4L28 8L26 7.6L25.6 11L23.6 10.4L22.6 14Z'),
  // Occhi spaiati
  fill('leafDark', 'M21 15H28V22H22ZM30 15L35 13L40 15L41 21L36 24L31 22Z'),
  fill('ink', 'M22 17H27V21H22.6ZM31.4 16L35 14.4L39 16L39.4 20.6L36 22.6L32 21Z'),
  fill('blood', 'M22.8 17.6H25V20H22.8ZM32.6 17.4H35.4V20.4H32.6Z'),
  fill('white', 'M22.8 17.6H23.8V18.6H22.8ZM32.8 17.6H34V18.8H32.8Z'),
  line('leafDark', 1.8, 'M21 16L28.4 16.8'),
  fill('void', 'M26.6 22.4L29 22V25H26Z'),
  // Mascella pendula
  fill('void', 'M23.6 27Q30 25 37.6 27L34 33.4L26 33Z'),
  fill('bloodMid', 'M27 32.6L29 30H33L33.4 33.4L32 37H29Z'),
  fill('boneLight', 'M25 26.8H27.6V29.4H25.6ZM30 26.2H32.6V28.4H30.2ZM34 26.4L36.4 26.8L35 29Z'),
  line('void', 1, 'M39 24.6L43 27M42.4 24L39.6 27.6'),
]);

const IMP_WINGS = 'M42 34L49 20L60 16L57 26L60 32L54 34L53 41L44 42ZM17 34L11 24L4 22L6 29L4 33L9 34L10 39L18 40Z';
const IMP_HEAD = 'M17 17Q9 14 10 5Q15 11 21 11Q28 7 36 11Q42 11 47 4.6Q50 13 41 18L50 17L42 26Q40 34 30 37Q19 35 16 26L8 19Z';
const IMP_TAIL = 'M38 51Q50 56 53 48';

/** Diavoletto: corna, ali da poco e una palla di fuoco troppo grande per lui */
export const IMP_ART: Art = art([
  outline(`${IMP_WINGS}${IMP_HEAD}M23 34H38L42 46L40 50L43 58H33L31 52H28L26 58H16L20 50L20 46L14 50L10 53L8 52.6L4.6 47Q3 41 6.6 38L6 34.6L10 36L12 31.6L14 38L16 42L20 40Z`),
  { d: IMP_TAIL, stroke: 'void', width: 6.4 },
  outline('M53 40L58.6 47L54 50L48.6 47Z'),
  line('bloodMid', 2.4, IMP_TAIL),
  fill('blood', 'M53 40L58.6 47L54 49.6L48.6 47Z'),
  line('bloodLight', 1.1, 'M52.6 42L49.6 46.4'),
  // Ali
  fill('bloodDark', IMP_WINGS),
  fill('bloodMid', 'M44 35L50 22L57 18.6L54 26L56 30L51 32L50 38ZM16 34L10.6 25.6L6.6 24.4L8 29L12 31Z'),
  line('blood', 1.6, 'M43 34L49.4 20.6L59 16.8M49.4 21L53 33M16 33L11 24.6L5 22.6'),
  // Gambe caprine
  fill('bloodDark', 'M31 47H41L39.6 50.6L42 56H34.4L32 51Z'),
  fill('bloodMid', 'M21 47H31L28 52L26 56H17.6L21 50.6Z'),
  fill('blood', 'M21.6 47H26L23.6 51L20.6 55.6H18L21.4 50.6Z'),
  fill('boneDark', 'M17 55H26.6L26 58H16ZM34 55H42L43 58H33.4Z'),
  fill('bone', 'M17 55H22L21 58H16Z'),
  line('woodDark', 1.1, 'M20.6 55.8L20 58M38 55.8L38.6 58'),
  // Corpo
  fill('bloodMid', 'M23 34H38L42 46Q38 51 30 50.6Q22 50 20 46Z'),
  fill('blood', 'M23 34H34Q36 44 31 49.6Q23 50 20.4 46Z'),
  fill('flameLight', 'M24.6 39H31.6Q33 45 29.6 48Q24 48 23 44Z'),
  line('flameDark', 1, 'M24.6 42.4H30.6M25 45.4H30'),
  // Braccio sul fianco
  line('bloodDark', 4.6, 'M38 38L44.6 43L38.6 46.6'),
  line('blood', 2.8, 'M38 37.6L44 42.6L38.6 46'),
  // Palla di fuoco
  fill('flameDark', 'M4.6 47Q3 41 6.6 38L6 34.6L10 36L12 31.6L14 38Q18 43 15 49Q12 53 8 52.6Z'),
  fill('flame', 'M6 47Q5 42 8.4 39.4L11.4 36L13 41Q15.6 45 13 49Q9 52 6 47Z'),
  fill('goldLight', 'M8 47Q8 43.4 10.6 41.4Q13.4 45 11.6 48Q9.4 49.6 8 47Z'),
  line('bloodMid', 4, 'M23 39L20 47L14.6 50.6'),
  line('blood', 2.6, 'M23 38.6L19.4 46.4L14.4 50'),
  line('bloodLight', 1.4, 'M14.6 50.4L10.6 51.6M15 49L13.8 47'),
  // Corna e testa
  fill('blood', IMP_HEAD),
  fill('bloodMid', 'M36 10L41 18L50 17L42 26Q40 34 30 37Q24 36 21 33Q35 32 36 10Z'),
  fill('bloodDark', 'M41 20L47 18.4L42 23.6ZM16 24L10.6 20.4L15.6 20.6Z'),
  fill('boneDark', 'M17 17Q9 14 10 5Q15 11 23 10.4L20 13.4ZM34 10.4Q42 11 47 4.6Q50 13 41 18Z'),
  fill('bone', 'M16.6 15Q10 12.4 10.6 7Q15 11.4 21 11ZM36 10.8Q43 11 46.4 6.4Q47 12 40 14.6Z'),
  line('boneDark', 1.1, 'M13 12.6L15 10.4M41.4 13.4L40.4 11.6M44.6 11L43.4 9.4'),
  fill('bloodLight', 'M17 22Q17 13 25 11.6H31Q23 13.6 20.4 18.4L17.4 17.6Z'),
  // Ghigno
  fill('void', 'M17.6 26.4Q27 31 39.6 24.6Q38 32.6 29 34Q20 33 17.6 26.4Z'),
  fill('boneLight', 'M19.4 27.4L23 28.6L21.6 31.4ZM24.6 29L28 29.2L26.4 32ZM29.6 29L33 28.2L32 31.4ZM34.6 27.6L38 26L36.6 29.6Z'),
  // Occhi
  fill('void', 'M16.6 17.4L26 21L25 26H19.6L17 23ZM28 21L39.6 16L39 23L34 26H29Z'),
  fill('gold', 'M18 20L24.6 22.2L24 25H20L18.2 23ZM29.6 22.2L38 18.6L37.6 22.4L33.6 25H30Z'),
  fill('void', 'M20 21H21.8V25H20ZM32 21.4H34V25H32Z'),
  fill('white', 'M18.8 21H20V22.2H18.8ZM30.8 22H32V23.2H30.8Z'),
  fill('bloodDark', 'M25.4 25.6H28.4L27 27.6Z'),
]);
