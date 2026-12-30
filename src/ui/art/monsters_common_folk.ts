import { type Art, art } from './art';
import { fill, line, outline } from './monsters_common_brush';

const GOBLIN_HEAD =
  'M16 20L4 9Q3 22 15 28Q17 35 27 39L37 38Q44 34 45 29Q59 25 60 7L45 17Q42 6 29 6Q18 8 16 20Z';

/** Goblin: gilet rubato, coltellaccio e sorriso da truffatore */
export const GOBLIN_ART: Art = art([
  outline(`${GOBLIN_HEAD}M22 37H40L50 42L53 48L47 52L44 50L45 54L49 56V58H34L33 54H30L29 58H14L15 55L19 53L20 48L15 49L11 47.4L11 45.6Q4 43 3.6 33L13 39L23 40Z`),
  // Gambe e piedi
  fill('leafDark', 'M34 50H44L45 55L49 56.4V58H34Z'),
  fill('leafMid', 'M20 50H30L29 58H14L15 55.4L19 54Z'),
  fill('leaf', 'M20 51H25L24 55L19 57H14.4L15.4 55.6L19 54.4Z'),
  line('leafDark', 1, 'M17 58L18 56M20.6 58L21.4 56'),
  line('leafMid', 1.4, 'M36 51.6L36.6 56.6L42 57'),
  // Braccio sul fianco
  fill('leafMid', 'M38 39L49 42L53 48L47 52L42 50L46 47L38 45Z'),
  fill('leaf', 'M39 39.6L48 42.6L50 46L46 45L38 43Z'),
  // Gilet
  fill('woodMid', 'M22 37H40Q45 44 44 52H20Q19 44 22 37Z'),
  fill('wood', 'M22 37H29L26 52H20Q19 44 22 37Z'),
  fill('woodLight', 'M22 38H24.6Q22 44 22 49H20.4Q20 43 22 38Z'),
  fill('leaf', 'M28 38H36L32 47Z'),
  fill('woodDark', 'M19.6 48H44.4V52H19.6Z'),
  fill('gold', 'M27.6 47.4H33.6V52.6H27.6Z'),
  fill('woodDark', 'M29.4 49H31.8V51H29.4Z'),
  line('woodDark', 1.1, 'M38 41L41 42.6M38 44L41.4 45.4'),
  // Coltello e mano
  fill('steel', 'M3.6 33L13 40L11 45.6Q4 43 3.6 33Z'),
  fill('ink', 'M3.6 33L13 40L12.2 42Q5 39 3.6 33Z'),
  line('goldMid', 2.4, 'M14.4 39.6L11 47.4'),
  fill('leafMid', 'M25 39L23 46L15 49L12.4 46L14 41.6L19 42Z'),
  fill('leaf', 'M24 39L22 44L15.6 47L13.4 45L14.6 42L19 42.4Z'),
  // Orecchie e testa
  fill('leafMid', GOBLIN_HEAD),
  fill('leafDark', 'M46 20L57 11.4Q55 22 45 26ZM15 21L6 13Q7 21 14 25Z'),
  fill('leaf', 'M16 20Q18 8 29 6.6Q38 7 40 16Q41 26 33 33L24 37Q16 33 15 26Z'),
  fill('leafLight', 'M17.4 19Q19 9 29 7.4Q34 7.4 36 10Q26 10 21.6 17L17 22Z'),
  line('leafLight', 1.4, 'M5 11L15 20.4M59 8.6L46 17.6'),
  line('gold', 1.6, 'M52 22.6A2.6 2.6 0 1 0 54.6 20.4'),
  // Bocca
  fill('void', 'M17 29Q27 33 40 26Q39 34 31 36.4Q21 37 17 29Z'),
  fill('boneLight', 'M20 30.4L23.6 31L21.6 34ZM29 31L33 29.6L32.4 33.4ZM35.6 28.4L38.6 27L37.4 30ZM25 36L26.6 32.6L28.6 36Z'),
  // Occhi
  fill('leafDark', 'M15.6 17L25 19.6L23 25.4L17 24ZM27 20L41 14L39 24L30 25.6Z'),
  fill('gold', 'M17 19.4L23.6 20.6L22.6 24Q18.6 24.6 17 22.6ZM29 21L38.6 17Q38.6 22.4 35 24Q30.6 25 29 23.6Z'),
  fill('void', 'M18.6 19.6H21V24H18.6ZM31 20.2L33.6 19V24.2H31Z'),
  fill('white', 'M18.6 20H19.8V21.4H18.6ZM31 20.6H32.4V22H31Z'),
  // Naso adunco
  fill('leafDark', 'M25 18L29 21L28 29L20 31.6L12.6 32.4L13 29Z'),
  fill('leaf', 'M25 18L27.6 21L26 27L19 30L12.6 31.4Q12 28 16 25.4Q21 22 25 18Z'),
  line('leafLight', 1.3, 'M23.6 21L15.6 27.4'),
  line('leafDark', 1, 'M37 11H37.1M40.6 14H40.7'),
]);

const SKULL = 'M15 17Q15 4 29 4Q43 5 43 18Q43 24 39 26L38 32L33 35H22L19 32V26Q15 23 15 17Z';

/** Scheletro: spada scheggiata, scudo spaccato, fazzoletto da ex soldato */
export const SKELETON_ART: Art = art([
  outline(`${SKULL}M18 34H42L44 50L45 58H35L33 50H29L27 58H16L19 55L22 48L20 43L14 45L9 40.4L12 38.6L9 30L10.6 28L8 27L4 13L6.6 11.6L16 37L20 36Z`),
  outline('M49 30L58 34L59 46L51 54L42 48L41 36Z'),
  // Gambe e bacino
  line('boneDark', 3.4, 'M36 48L39.6 56'),
  line('bone', 3.4, 'M27 48L23.4 56'),
  line('boneLight', 1.4, 'M26 48L22.6 55'),
  fill('bone', 'M23 55H26.6V58H16.4L18 56Z'),
  fill('boneDark', 'M38 55H42L45 58H35.6Z'),
  fill('bone', 'M23 45H39L38 50L32 49L31 51L29 49L24 50Z'),
  fill('boneDark', 'M34 45H39L38 50L33.6 49Z'),
  line('boneDark', 0.9, 'M19.4 57.8L20.4 56.2M22 57.8L22.8 56.4'),
  line('woodDark', 0.9, 'M39 57.8L38.6 56.4M41.8 57.8L41 56.4'),
  // Costole
  line('boneDark', 2.6, 'M31 35V46'),
  line('bone', 2.4, 'M22 37Q31 35.4 40 37M22.6 40.4Q31 39 39.4 40.4M24 43.6Q31 42.4 38 43.6'),
  line('boneLight', 1.1, 'M22 36.6Q26 35.8 30 35.8M22.6 40Q26 39.2 29 39.2'),
  // Spada
  fill('steel', 'M4 13L6.6 11.6L16 37L12 38.6L9 30L10.6 28L8 27Z'),
  fill('ink', 'M4 13L5.4 12.2L14 37.8L12 38.6L9 30L10.6 28L8 27Z'),
  line('goldMid', 2.4, 'M9 40.4L18.6 36.6'),
  line('woodMid', 2.4, 'M14 39L16.4 45.6'),
  line('bone', 2.8, 'M23 37.6L22 43.6L17 42.6'),
  fill('boneLight', 'M12.6 40.6L17.6 38.8L19.4 43L15 45Z'),
  line('boneDark', 0.9, 'M14 42L17.4 40.8M14.6 43.6L18 42.4'),
  // Scudo
  fill('woodDark', 'M49 30L58 34L59 46L51 54L42 48L41 36Z'),
  fill('woodMid', 'M49 32L56.6 35L57.4 45L51 51.6L43.6 47L42.8 37Z'),
  fill('wood', 'M49 32L51 33L50 50.6L43.6 47L42.8 37Z'),
  line('steel', 1.6, 'M49 30.6L57.6 34.4L58.4 45.6L51 53L42.4 47.6L41.6 36.4Z'),
  line('steelLight', 1.4, 'M42.4 47L41.6 36.4L49 30.6'),
  fill('steelLight', 'M47.6 39L51.6 38.4L53.4 42L51 45L47.4 44Z'),
  line('void', 1.2, 'M54.6 34.6L53 37.6L55 39.6'),
  // Fazzoletto
  fill('bloodMid', 'M21 32H39L42 36L35 38L31 41L27 38L20 37Z'),
  fill('blood', 'M21 32H34L33 36L30 40L27 37L20 36.4Z'),
  // Teschio
  fill('boneDark', SKULL),
  fill('bone', 'M15 17Q15 4 29 4Q38 5 39 15Q39 22 35 25L34 32L31 34.6H22L19 32V26Q15 23 15 17Z'),
  fill('boneLight', 'M16 17Q16 6 28 5Q33 5 35 8Q26 8 22 14L17.6 21Z'),
  fill('void', 'M17 16L25 18L24.4 23.6L19.6 24.6L17 21ZM28 18L37.6 15L38 22L33.6 25L29 23.6Z'),
  fill('flame', 'M20 19H22.8V22H20ZM31.4 18.8H34.4V22H31.4Z'),
  fill('white', 'M20.4 19.2H21.6V20.4H20.4ZM31.8 19H33V20.2H31.8Z'),
  fill('void', 'M24.6 24L26.4 23.4L28 27H24.4Z'),
  fill('void', 'M20 28.4Q27 30.4 36 27.6L35.4 31.4Q28 33.4 21 31.6Z'),
  line('boneLight', 1.7, 'M22.6 29.6V31M25.6 30V31.4M28.8 30V31.4M32 29.4V31'),
  line('boneDark', 1.2, 'M31 5L30 9L33 11L32 13.4'),
]);
