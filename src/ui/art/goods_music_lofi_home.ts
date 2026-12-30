/** Copertine lo-fi di casa: il tetto sotto la pioggia, il gatto, la lampada. */

import type { Art } from './art';
import { box, cover, disc, fill, gon, line, outline, star } from './goods_music_kit';

const ROOF = 'M26 7L49 33L45.4 37.6L26 16L7 37.6L4 33Z';
const WALL = 'M10 34L26 16.4L42 34V59H10Z';
const BARREL = 'M47.6 45H59.4Q61.4 52 59.4 59.6H47.6Q45.6 52 47.6 45Z';

/** Pioggia sul tetto: dentro si legge, fuori la grondaia riempie la botte */
export const ART_ROOFTOP: Art = cover({ x: 46, y: 18, label: ['skyDark', 'skyMid', 'skyLight'] }, [
  outline(`${ROOF}${WALL}${box([11, 9, 7, 14])}`),
  outline(BARREL, 3),
  // Comignolo di mattoni
  fill(box([11, 10, 7, 14]), 'bloodMid'),
  fill(box([11, 10, 2.4, 14]), 'blood'),
  fill(box([10.4, 8.6, 8.2, 2.4]), 'steel'),
  line('M11 14H18M11 17.4H16M14 11.4V14M16 14V17.4M12.6 17.4V20', 'bloodDark', 0.8),
  // Facciata: assi, travi a vista, zoccolo di pietra
  fill(WALL, 'wood'),
  fill('M26 16.4L42 34V59H34V26L22 21Z', 'woodMid'),
  line('M14.6 31V54M19 26V54M33.6 26V54M38 31V54M26 17V24', 'woodDark', 0.8),
  line('M12 34V53', 'woodLight', 1.2),
  fill(box([10, 53, 32, 6]), 'steelMid'),
  fill(box([10, 53, 6, 2.6], [17, 53, 8, 2.6], [26, 53, 6, 2.6], [13, 56.4, 7, 2.6], [21, 56.4, 7, 2.6]), 'steel'),
  line('M10.4 53.2H41', 'steelLight', 0.9),
  // Finestra accesa, con chi legge
  fill('M15 51V33Q15 26 26 26Q37 26 37 33V51Z', 'void'),
  fill('M17 49V34Q17 28 26 28Q35 28 35 34V49Z', 'gold'),
  fill('M17 49V34Q17 28 26 28L20 49Z', 'goldLight'),
  fill('M31 32Q35 36 35 49H29Z', 'goldMid'),
  fill(`${disc(24, 38, 3)}M18.6 49Q18.6 42 24 41.6Q28.6 42 29 46L33.4 44.6V47.4L30 49Z`, 'woodDark'),
  fill('M28.6 45.4L31.4 42L34.4 43.6L32 47Z', 'boneLight'),
  line('M26 28V33.4M17 34.4H35', 'woodDark', 1.4),
  fill(box([13.6, 49, 24.8, 2.8]), 'woodLight'),
  fill(box([13.6, 50.8, 24.8, 1]), 'woodDark'),
  // Tetto a scandole
  fill(ROOF, 'skyDark'),
  fill('M26 7L4 33L7 37.6L26 16Z', 'skyMid'),
  line('M22.6 11L25.4 16.6M18.8 15.6L21.6 21M15 20L17.8 25.2M11.2 24.4L14 29.6M7.4 29L10.2 33.8', 'skyDark', 1.1),
  line('M29.6 11L26.8 16.6M33.4 15.4L30.8 21.2M37.2 19.8L34.6 25.4M41 24L38.4 29.6M44.8 28.4L42 34', 'night', 1.1),
  line('M25.6 8.4L5.4 32.4', 'skyLight', 1.4),
  line('M27 17.6L44.6 37', 'night', 1.2),
  // Grondaia e botte che trabocca
  line('M46 37.4L52.6 40V44', 'void', 4),
  line('M46 37.4L52.6 40V44', 'steelLight', 1.7),
  fill(BARREL, 'woodMid'),
  fill('M47.6 45H52V59.6H47.6Q45.6 52 47.6 45Z', 'wood'),
  fill('M56.6 45H59.4Q61.4 52 59.4 59.6H56.6Z', 'woodDark'),
  line('M47 48.6H60M46.8 55.6H60.2', 'steelLight', 1.4),
  fill('M46.6 45.6L48 42.8H59L60.4 45.6Z', 'void'),
  fill('M48 45L49 43.6H58L59 45Z', 'sky'),
  line('M59.4 46L60.2 50', 'skyLight', 1.4),
  // Pioggia: ogni goccia ha il suo contorno, o sul chiaro sparirebbe
  line('M36 5L34.6 9M58 34L56.6 38M5 14L3.6 18M7 45L5.6 49M50 9L48.6 13M57 20L55.6 24M43 19L41.6 23', 'void', 3.4),
  line('M36 5L34.6 9M58 34L56.6 38M5 14L3.6 18M7 45L5.6 49M50 9L48.6 13M57 20L55.6 24M43 19L41.6 23', 'skyLight', 1.5),
]);

const PELT = 'M13 52Q8 45 13 38H28Q38 30 48 34Q58 39 58 52Z';
const FACE = 'M8 34L8.6 18L16 23Q21 21.6 26 23L33.4 18L34 34Q33 43 21 44Q9 43 8 34Z';
const NOTES = 'M3 52L10 49H56L61 53V59.6H3Z';

/** Fusa: gli appunti ci sono, sotto */
export const ART_PURR: Art = cover({ x: 46, y: 20, label: ['flameDark', 'flame', 'flameLight'] }, [
  outline(`${PELT}${NOTES}`),
  outline(FACE),
  // La pila di appunti
  fill(NOTES, 'bone'),
  fill('M3 52L10 49H56L61 53Z', 'boneLight'),
  fill('M44 53H61V59.6H48Z', 'boneDark'),
  line('M3.4 54.6H60.6M3.4 57.2H60.6', 'boneDark', 0.9),
  line('M6 51.4H10M5 53H12', 'skyMid', 0.9),
  // Corpo a pagnotta, bianco con le macchie
  fill(PELT, 'ink'),
  fill('M58 52Q58 39 48 34Q53 42 46 48L30 52Z', 'steel'),
  fill('M13 44Q14 40 18 39H28Q38 31 46 34.4Q36 35 29 42Z', 'white'),
  fill('M37 33.2Q44 31.4 50 35.4Q53 41 47 43Q40 42 37 33.2Z', 'flame'),
  fill('M50 35.4Q53 41 47 43L43.6 41.4Q49 40 47.6 34Z', 'flameDark'),
  fill('M31 37Q35 33.4 36.4 34Q38 39 33.6 41Z', 'steelMid'),
  line('M40 35.4Q41.6 38 45 38.8M44 34.6Q45 36.4 47.6 37', 'flameLight', 0.9),
  // Coda che chiude il giro
  line('M55 47Q58 55 46 54.4L33 54', 'void', 8),
  line('M55 47Q58 55 46 54.4L33 54', 'flame', 4.6),
  line('M54.6 47Q56 53 46 53L38 52.8', 'flameLight', 1.1),
  line('M34.6 54H33', 'ink', 4.6),
  // Zampe
  fill('M12 52.6Q11.6 47 17 47Q21 47.4 21.4 52.6ZM22.4 52.6Q22 47.4 26.6 47.4Q31 47.4 31 52.6Z', 'void'),
  fill('M13.2 52Q13 48.2 17 48.2Q20 48.4 20.2 52ZM23.6 52Q23.4 48.6 26.6 48.6Q29.8 48.6 29.8 52Z', 'white'),
  line('M16 50.6V52M18 50.6V52M25.6 50.8V52M27.6 50.8V52', 'steel', 0.9),
  // Muso
  outline(FACE, 2.6),
  fill(FACE, 'ink'),
  fill('M34 34Q33 43 21 44Q13 43.6 10 39.6Q24 42 29 34L33 21Z', 'steelLight'),
  fill('M8 32L8.6 18L16 23L20 22.4Q21 30 15 32Z', 'flame'),
  fill('M26 23L33.4 18L34 33Q28 32 26 23Z', 'steelMid'),
  fill('M10.4 25.6L10.6 21.4L14 24ZM31.6 25.6L31.4 21.4L28 24Z', 'bloodLight'),
  line('M9.2 31L9.6 19.6L15.6 23.8', 'flameLight', 1.1),
  line('M17 23L17.6 26M20.4 22.8V25.6', 'flameDark', 1),
  // Occhi chiusi, naso, baffi
  line('M12 34Q14.6 37 17.4 34M24.8 34Q27.6 37 30.2 34', 'void', 1.7),
  fill('M19.2 36H23L21.1 38.2Z', 'blood'),
  line('M21.1 38.2V39M18.4 39.4Q20 41 21.1 39Q22.4 41 24 39.4', 'void', 1.1),
  line('M11 38L6 37M11.4 40L7 41M31 38L36 37M30.6 40L35 41', 'void', 0.9),
  // Matita rosicchiata
  line('M7 57.6L24 56', 'void', 4),
  line('M9.6 57.4L22.6 56.2', 'gold', 2),
  line('M7.6 57.5H7.7', 'woodDark', 1.6),
  line('M23.6 56.1H23.9', 'bloodLight', 2),
]);

const SHADE = 'M20 6L32 13L30 20Q27 29 21 33L4 23Q5 15 12 10Z';
const FOOT = 'M35 59.6V56Q37 52 47 52Q57 52 59 56V59.6Z';
const ARM = 'M47 53L55 33L29 13';

/** Lampada accesa: un libro, una tazza e una falena puntuale */
export const ART_LAMP: Art = cover({ x: 45, y: 18, label: ['leafDark', 'leafMid', 'leafLight'] }, [
  fill('M4 23L21 33L31 53H5Z', 'gold', 0.4),
  fill('M8 25L19 32L27 56H6Z', 'goldLight', 0.5),
  // Braccio a pantografo
  line(ARM, 'void', 7.4),
  outline(FOOT),
  line(ARM, 'steelMid', 3.6),
  line('M46.4 52L54 33.4L29 14', 'steelLight', 1.2),
  line('M50 49L52.6 42.6M50 28L42 21.6', 'void', 3),
  line('M50 49L52.6 42.6M50 28L42 21.6', 'gold', 1.2),
  fill(gon(54.6, 33, 4.4, 10), 'void'),
  fill(gon(54.6, 33, 3.2, 10), 'goldMid'),
  fill(gon(54, 32.4, 1.6, 8), 'goldLight'),
  // Piede
  fill(FOOT, 'leafDark'),
  fill('M35 56Q37 52 47 52Q52 52 55 53.2Q42 53 38 57.4H35Z', 'leaf'),
  fill('M38 57.4Q42 53 55 53.2L58 55Q46 55 44 59.6H37Z', 'leafMid'),
  line('M36.4 55.6Q39 53 46 53', 'leafLight', 1.1),
  fill(box([49.6, 54.4, 4, 2.2]), 'void'),
  fill(box([50.2, 54.8, 1.6, 1.4]), 'blood'),
  // Paralume smaltato
  outline(SHADE),
  fill(SHADE, 'leafMid'),
  fill('M20 6L12 10Q5 15 4 23L11 27Q13 16 24 8.4Z', 'leaf'),
  fill('M32 13L30 20Q27 29 21 33L17 30.6Q25 23 27.6 10.4Z', 'leafDark'),
  line('M18.6 7.8Q8 12 5.6 21.6', 'leafLight', 1.6),
  line('M14.6 12.4Q11.4 15.4 10.4 19', 'white', 1.2),
  line('M24 9.6L29.4 12.8M22.6 12L28.6 15.4', 'night', 1),
  fill('M19 6.6L23 4L33 9.8L32.6 14.4Z', 'void'),
  fill('M20.6 6.6L23.2 5.2L31.8 10.2L31.6 12.8Z', 'goldMid'),
  line('M21.6 6.6L23.2 6L30 10', 'goldLight', 0.9),
  // Orlo e lampadina
  line('M4 23.6L20.6 33.2', 'void', 4),
  line('M4.4 23.4L20.6 32.6', 'goldLight', 2),
  fill('M9 27.6L16 31.6Q13.6 35.6 10.4 33.8Q7.6 31.8 9 27.6Z', 'white'),
  // Libro aperto
  outline('M5 50Q12 47 18 50Q24 47 31 50V58Q24 56 18 59Q12 56 5 58Z', 3.4),
  fill('M4.4 51L18 53L31.6 51V59.4H4.4Z', 'bloodMid'),
  fill('M5.6 50Q12 47.4 18 50.4V58.2Q12 55.4 5.6 57.4Z', 'boneLight'),
  fill('M30.4 50Q24 47.4 18 50.4V58.2Q24 55.4 30.4 57.4Z', 'bone'),
  line('M8 51.4Q12 50.2 15.6 51.8M8 53.8Q12 52.6 15.6 54.2M20.6 51.8Q24 50.2 28 51.4M20.6 54.2Q24 52.6 26 53.2', 'steelMid', 0.9),
  line('M18 50.6V58.2', 'boneDark', 1),
  // Falena
  line('M33 38.4L31.4 35M33 38.4L35 35.2', 'void', 2.8),
  outline('M33 40L26.8 36.4Q26 41 30 42.4L29.4 45.6L33 43.6L36.6 45.6L36 42.4Q40 41 39.2 36.4Z', 2.4),
  fill('M32.6 40.4L26.8 36.4Q26 41 30 42.4L29.4 45.6L32.6 43.4ZM33.4 40.4L39.2 36.4Q40 41 36 42.4L36.6 45.6L33.4 43.4Z', 'bone'),
  fill('M32.6 40.4L26.8 36.4Q26 39 27.4 40.6ZM33.4 40.4L39.2 36.4Q40 39 38.6 40.6Z', 'white'),
  line('M29.4 40.4H29.5M36.5 40.4H36.6', 'flameDark', 1.3),
  line('M33 39.4V44.4M33 38.4L31.4 35.4M33 38.4L34.8 35.6', 'wood', 1.2),
  fill(star(9, 40, 1.8, 0.7) + star(20, 43, 1.5, 0.6), 'white'),
]);

