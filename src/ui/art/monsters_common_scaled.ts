import { type Art, art } from './art';
import { fill, limbOutline, line, outline } from './monsters_common_brush';

const SNAKE_TAIL = 'M50 50Q60 47 56.6 36';
const SNAKE_LOW = 'M5 50Q6 42 20 42H44Q57 43 57 50Q56 58 44 58H18Q5 58 5 50Z';
const SNAKE_MID = 'M13 40Q14 33 27 33H41Q51 34 51 40Q50 46 40 46H24Q13 46 13 40Z';
const SNAKE_HOOD = 'M26 41Q29 35 24 30Q14 22 20 11Q25 4 34 4Q46 5 49 15Q50 25 42 31Q39 35 41 41Z';
const SNAKE_HEAD = 'M7 17L14 11Q22 7 31 9Q39 12 38 20Q35 26 28 27L22 33L12 32L10 28L15 25L8 22Z';

/** Serpente: cappuccio aperto, arrotolato e pronto a scattare */
export const SNAKE_ART: Art = art([
  limbOutline(SNAKE_TAIL, 4),
  limbOutline('M14 28.6L7 30.4L4.8 28.8M7 30.4L5.4 33', 1.3),
  outline(`${SNAKE_LOW}${SNAKE_MID}${SNAKE_HOOD}${SNAKE_HEAD}M54 37L53.4 29L56 24L59.4 28.6L59 37Z`),
  line('skyDark', 4, SNAKE_TAIL),
  line('skyMid', 1.8, 'M50 49Q58 46 55.8 37'),
  fill('boneDark', 'M54 37L53.4 29L56 24L59.4 28.6L59 37Z'),
  fill('boneLight', 'M54.4 36L54 29.4L56 25.4L57 29L56.4 36Z'),
  line('woodMid', 1, 'M54 33.4H59M54 29.6H59'),
  // Spire
  fill('skyDark', SNAKE_LOW),
  fill('skyMid', 'M5 50Q6 42 20 42H42Q51 43 50 48Q48 53 38 53H16Q6 53 5 50Z'),
  fill('sky', 'M6 48.6Q8 43 20 43H26Q14 45 11 50Q7 51 6 48.6Z'),
  fill('goldMid', 'M7.4 54Q18 55.6 30 55.4Q44 55.4 54 54Q51 58 44 58H18Q10 58 7.4 54Z'),
  fill('goldLight', 'M7.4 54Q18 55.6 32 55.4L31 58H18Q10 58 7.4 54Z'),
  line('goldMid', 1, 'M14 55.4V57.4M20 56V57.8M26 56V57.8'),
  fill('night', 'M17 42.6L22 42L25 47L20 52L16 47.6ZM34 45L39 46L41 49L37 53L32 49.6ZM47 44L52 45L54 49L50 52L46 49Z'),
  fill('skyDark', SNAKE_MID),
  fill('skyMid', 'M13 40Q14 33 27 33H38Q46 34 45 38Q42 42 34 42H22Q14 42 13 40Z'),
  fill('sky', 'M14 38.6Q16 34 27 34Q19 35.6 18 39.6Q15 40.6 14 38.6Z'),
  fill('night', 'M43 34L48 35.4L49.6 39L46 42.6L42.4 39Z'),
  // Cappuccio
  fill('skyDark', SNAKE_HOOD),
  fill('skyMid', 'M26 41Q29 35 24 30Q14 22 20 11Q25 4 34 4Q43 5 45 14Q45 23 39 28Q35 33 36 41Z'),
  fill('skyDark', 'M22 33L28 29Q38 27 41 19Q42 27 37 31L24 34Z'),
  fill('goldMid', 'M27 41Q30 36 26 32L31 28.6Q38 26 40 20Q41.6 27 37 31Q34.6 35 35.4 41Z'),
  fill('gold', 'M27 41Q30 36 26 32L31 28.6L35 27.4Q33 34 33 41Z'),
  fill('goldLight', 'M27 41Q30 36 26 32L29 30Q31 35 30.4 41Z'),
  line('goldMid', 1.1, 'M30 32.6L35.4 31.4M29.8 36L34.4 35.6M29 39.4H34.6'),
  line('night', 2, 'M41.6 9Q46.6 14 43 21.6'),
  line('sky', 1.5, 'M23 8.6Q28 5 34 5.4'),
  // Testa
  fill('void', 'M9 21L30 22L23 32.4L12 31.4L10 28Z'),
  fill('skyMid', 'M11 28.6L14 30L22 28L30 22L31 25L23 33L12 32Z'),
  fill('bloodMid', 'M14 29.6L17 25.6L25 24L22 28Z'),
  fill('skyMid', 'M7 17L14 11Q22 7 31 9Q39 12 38 20Q35 25 29 26L25 22.6L9 22.6Z'),
  fill('sky', 'M7 17L14 11Q22 7.4 30 9.4Q34 13 31 18L22 21L8.4 22Z'),
  fill('skyLight', 'M7.6 17L14.4 11.6Q20 8.6 26 9.4Q19 12 16 15.6L8 18.6Z'),
  fill('white', 'M10.4 22L14 22.2L12.4 28.4ZM19 22.4L22.6 22.4L20 28.4Z'),
  line('blood', 1.3, 'M14 28.6L7 30.4L4.8 28.8M7 30.4L5.4 33'),
  fill('void', 'M18.6 13L29 12.4Q29.4 18.6 24 18.6Q19.6 18 18.6 13Z'),
  fill('gold', 'M20 14.4L27.6 13.8Q27.4 17.4 24 17.4Q20.8 17 20 14.4Z'),
  fill('void', 'M22.8 14H24.6V17.4H22.8Z'),
  fill('white', 'M21.4 14.4H22.8V15.8H21.4Z'),
  line('skyDark', 1.8, 'M17.6 13.6L29.6 11.4'),
  line('skyDark', 1, 'M10.4 17.6L11.4 17M33 14.6L35 16M32.6 18.6L34.6 20'),
]);

const KOBOLD_HEAD = 'M5 30L9 25L19 21Q23 15 32 16Q38 17 40 21L50 15L45 28L41 31Q39 38 31 39L15 38Q6 37 5 30Z';
const KOBOLD_BODY = 'M22 36H38L43 50L40 53L42 58H31L29 54L27 58H15L19 53L20 47L13 49L8 48L7 43L13 42L20 40Z';
const KOBOLD_PICK = 'M41 29Q42 19 53 19.6Q60 24 59.6 36L54 28L51.6 27.6L48.4 27Z';

/** Coboldo: minatore di galleria, candela in testa e piccone in spalla */
export const KOBOLD_ART: Art = art([
  limbOutline('M53 24L45 57', 2.8),
  limbOutline('M39 50Q50 57 57 48', 3.4),
  limbOutline('M8 44.4L5 43.8M8.4 47L5.6 48.4M12 48.4L10.6 50.4', 1.3),
  outline(`${KOBOLD_HEAD}${KOBOLD_BODY}${KOBOLD_PICK}M37 38L46 42L50 40L52 45L47 48L38 46ZM24 18V11L27.6 4L31 11V17Z`),
  // Coda e piccone
  line('goldMid', 3.4, 'M39 50Q50 57 57 48'),
  line('woodMid', 2.8, 'M53 24L45 57'),
  line('woodLight', 1, 'M52 25L44.4 56'),
  fill('steelMid', KOBOLD_PICK),
  fill('steelLight', 'M41 29Q42 19.6 52 20Q56 21 57 25Q50 21.6 45.6 25Z'),
  // Gambe
  fill('goldDark', 'M31 49H41L40 53L42 58H31L29 53Z'),
  fill('goldMid', 'M20 49H30L27 58H15L19 53Z'),
  line('boneLight', 1.3, 'M16 57.4L17 56M19.6 57.4L20.4 56M33 57.4L33.6 56M36.6 57.4L37 56'),
  // Tunica
  fill('skyDark', 'M22 36H38L43 50L38 49L35 52L30 49.6L26 52L20 49Z'),
  fill('skyMid', 'M22 36H31Q32 44 29 49.8L26 51L20.4 48.6Z'),
  line('woodDark', 2.2, 'M21.4 45.6L41 46'),
  fill('gold', 'M27 44H31V48H27Z'),
  line('sky', 1.2, 'M22.6 39L21.8 43'),
  // Braccia
  fill('goldMid', 'M24 38L22 45.6L13 48.6L8 47.6L7 43.4L13 42.4L19 40Z'),
  fill('gold', 'M23 38.6L20 43L12.6 45L7.6 44.6L7.4 43.6L13 42.6L19 40.4Z'),
  line('boneLight', 1.3, 'M8 44.4L5 43.8M8.4 47L5.6 48.4M12 48.4L10.6 50.4'),
  fill('goldDark', 'M36 38L46 42L50 40.4L52 45L47 48L37 45Z'),
  fill('goldMid', 'M36 38.4L46 42.4L50 41L50.8 43L46 45L37 42Z'),
  // Candela sciolta sulla fronte
  fill('flameDark', 'M24.6 9.6L27.6 3.8L30.6 9.4L28 12Z'),
  fill('goldLight', 'M26 9.6L27.6 6L29.2 9.4L27.8 11Z'),
  // Testa
  fill('goldMid', KOBOLD_HEAD),
  fill('wood', 'M36 18L40 21L50 15L45 28L41 31Q39 38 31 39L17 38Q34 36 36 18Z'),
  fill('woodDark', 'M41 23L47.6 18L44 26.6L41 28.6Z'),
  fill('gold', 'M5 30L9 25L19 21Q23 15.4 31 16.4Q33 22 28 27L17 31.6L6 32Z'),
  fill('goldLight', 'M6 29L9.6 25.6L19.4 21.8Q22 18 26 17Q26 21 21 24.6L11 27.6Z'),
  fill('bone', 'M23 19L24.4 11.4H31L32 18L30 20.6L28.6 18L27 21L25 18.6Z'),
  fill('boneLight', 'M23.4 18.6L24.6 11.8H27.6L27 19L25 18Z'),
  // Muso, denti, occhio
  fill('void', 'M7 32.6L21 33L33 29.4Q32 36 27 37L15 37Q8 36 7 32.6Z'),
  fill('boneLight', 'M8.6 32.6H11.4L10.4 35.4ZM13.6 33L16.6 33L15.4 36.4ZM19 33L22 32.6L21.4 35.6ZM25 32L28 31L27.4 34Z'),
  fill('woodDark', 'M5 29.6L7 27L9.6 28L8 30.4Z'),
  fill('void', 'M20 23L31 20.6Q32 28 26.6 28.6Q21 28 20 23Z'),
  fill('blood', 'M21.8 24L29.6 22.2Q29.6 26.8 26.4 27.2Q22.6 27 21.8 24Z'),
  fill('white', 'M23.4 23.6H25.4V25.6H23.4Z'),
  line('woodDark', 1.8, 'M19 23L31.6 19.6'),
  line('woodMid', 1.1, 'M34 25L36 26M33.6 28.4L36 29.4M36.6 22H36.7'),
]);
