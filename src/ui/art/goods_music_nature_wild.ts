/** Copertine della natura, all'aperto: il temporale, il bosco, la riva. Il disco fa da luna o da sole. */

import type { Art } from './art';
import { box, cover, disc, fill, gon, line, outline, star } from './goods_music_kit';

const CLOUD = 'M9 38Q2 36 3 29Q4 23 11 23Q11 13 21 12Q28 11 32 17Q38 14 43 19Q46 23 45 25Q55 23 57 31Q57 38 50 38Z';
const BOLT = 'M27 34H38L33 42H39L25 57L28 46H22Z';
const HILLS = 'M3 60V54Q14 48 26 54Q40 47 61 53V60Z';
const COTTAGE = 'M42 56V46L40 46.6L49 38.6L58 46.6L56 46V56Z';
const DROPS = 'M12 41L10 46M17 43L15.4 47.4M42 41L41 44M8 48.6L7.4 50M19 50L18.4 51.6M58 41L56.6 45';

/** Temporale lontano: il fulmine cade di la' dalla collina, la casa ha la luce accesa */
export const ART_STORM: Art = cover({ x: 45, y: 18, label: ['goldMid', 'gold', 'goldLight'] }, [
  outline(`${CLOUD}${HILLS}${COTTAGE}`),
  outline(BOLT, 3.6),
  // Nuvola: tre strati di pancia
  fill(CLOUD, 'steel'),
  fill('M9 38Q3 36 3 30Q10 34 17 30Q22 36 30 31Q36 36 43 31Q50 34 57 30Q57 38 50 38Z', 'steelMid'),
  fill('M9 38Q5 37 4 34.4Q12 37 19 34.6Q27 38 34 34.8Q43 37.6 56 34.4Q54 38 50 38Z', 'steelDark'),
  fill('M4.6 28Q6 24 12 24.4Q12 14.6 21 13.4Q27 13 30 17Q22 16 19 21Q17 26 12 26Q7 26 4.6 28Z', 'ink'),
  fill('M32 18.6Q38 16 42 20Q38 20 36 23Q33 24 30.6 22Z', 'steelLight'),
  fill('M45 26.4Q53 24.6 55.6 29Q50 27.6 46.6 29.4Z', 'steelLight'),
  line('M21 24Q24 20 28.4 21.6M14 29.4Q16 27 19 27.6M38 27.4Q40 25 43 25.8', 'steelMid', 1.2),
  line('M13 21Q14.4 16 19.4 14.4', 'white', 1.3),
  // Fulmine
  fill(BOLT, 'gold'),
  fill('M27 34H32L27 44.6H23.4Z', 'goldLight'),
  fill('M38 34L33 42H39L25 57L27 50.4L34 43.6H30L35 34Z', 'goldMid'),
  line('M28.4 35.6L25 43.4', 'white', 1.2),
  // Pioggia sotto la nuvola
  line(DROPS, 'void', 3.4),
  line(DROPS, 'skyLight', 1.4),
  // Colline
  fill(HILLS, 'leafMid'),
  fill('M26 54Q40 47 61 53V60H16Q18 56 26 54Z', 'leafDark'),
  line('M4 54Q14 49.4 24 53.8', 'leafLight', 1.2),
  line('M27.6 54.6Q34 51.6 41 51.4', 'leaf', 1),
  line('M8 57L9 55.4L10 57M15 56L16 54.4L17 56M22 58.4L23 56.8L24 58.4M33 57.6L34 56L35 57.6', 'leafDark', 1),
  // Casetta, col comignolo e la luce
  outline(COTTAGE, 2.6),
  fill('M52.4 37H55.6V43H52.4Z', 'void'),
  fill('M53.2 38H54.8V43H53.2Z', 'blood'),
  fill('M43.4 46L49 41L54.8 46V56H43.4Z', 'wood'),
  fill('M50.6 42.4L54.8 46V56H50.6Z', 'woodMid'),
  fill('M49 38.6L40 46.6L42 47.6L49 41.4L56 47.6L58 46.6Z', 'bloodMid'),
  line('M48.4 39.6L41.2 46', 'bloodLight', 1.1),
  fill(box([44.6, 47.6, 4.8, 4.8]), 'void'),
  fill(box([45.2, 48.2, 3.6, 3.6]), 'goldLight'),
  line('M47 48.2V51.8M45.2 50H48.8', 'woodDark', 0.7),
  fill('M51.2 56V49.8Q52.6 48.4 54 49.8V56Z', 'woodDark'),
  line('M53 53H53.1', 'gold', 1),
  fill(box([38, 57.4, 23, 2.6]), 'leafDark'),
  // Sentiero e albero piegato dal vento
  fill('M51 56H54.4L49 60H42.6Z', 'woodLight'),
  line('M12 56.4Q12.4 52 9.6 49', 'void', 4),
  fill('M15.4 53.6L8 54L2.2 50.4L4 48.6L2.6 45.4L5.6 44.4L6 41.2L11 42L14.6 46.6L14.4 49.6Z', 'void'),
  line('M12 56.4Q12.4 52 9.6 49', 'wood', 1.6),
  fill('M13.4 52.2L8.4 52.6L4.4 50.2L6 48.8L4.6 46.2L7 45.6L7.2 42.8L10.4 43.4L13.2 47L12.8 49.6Z', 'leafMid'),
  fill('M7.2 42.8L10.4 43.4L12 45.6L9 46L10.4 48L7.4 48.4L8.4 50.4L4.4 50.2L6 48.8L4.6 46.2L7 45.6Z', 'leaf'),
]);

const STUMP = 'M12 46H48L50 55L56 60H4L10 55Z';
const ROBIN = 'M20 37L8 44L6 40L18 30Q20 19 30 16Q34 11 40.6 12Q48 13 49 20L48 24Q50 36 40 43Q28 47 20 37Z';

/** Bosco al mattino: il maestro ripete, dal buco del ceppo si risponde */
export const ART_FOREST: Art = cover({ x: 19, y: 19, label: ['flameDark', 'goldMid', 'gold'] }, [
  // Rametto con foglie sulla destra
  line('M49 50Q57 42 56 29', 'void', 4.6),
  fill('M56 30Q50 27 52 21Q58 23 56 30ZM56 35Q61 33 62 27.4Q56 28 56 35ZM54.6 42Q60 42 62 37Q56 36 54.6 42Z', 'void'),
  outline('M56 30Q51 27 52.4 22Q58 24 56 30ZM56 35Q60.6 33 61 28.6Q56 29 56 35ZM54.6 42Q59.6 42 61 38Q56 37 54.6 42Z', 2),
  outline(`${STUMP}${gon(30, 46, 18, 18, 4.6)}`),
  outline(ROBIN),
  line('M49 50Q57 42 56 29', 'wood', 1.8),
  fill('M56 30Q51 27 52.4 22Q58 24 56 30ZM56 35Q60.6 33 61 28.6Q56 29 56 35ZM54.6 42Q59.6 42 61 38Q56 37 54.6 42Z', 'leaf'),
  line('M55.6 29L53.4 24M56.6 34L60 30M55.6 41.4L59.6 39', 'leafDark', 0.9),
  // Ceppo: corteccia, taglio con gli anelli, muschio
  fill(STUMP, 'woodMid'),
  fill('M12 46H20L17 55L10 60H4L10 55Z', 'wood'),
  fill('M40 47H48L50 55L56 60H43Z', 'woodDark'),
  line('M17 50L15.6 57M22 51V59M37 51L38 59M43.6 50L45 57M13 52L11.6 55', 'woodDark', 1.1),
  line('M13.4 48.6L12 54L7 58.6', 'woodLight', 1.1),
  fill(gon(30, 46, 18, 18, 4.4), 'woodLight'),
  fill(gon(30, 46.4, 14, 16, 3.2), 'wood'),
  line(`${gon(30, 46.4, 10, 14, 2.2)}${gon(30, 46.4, 5.4, 10, 1.1)}`, 'woodLight', 0.9),
  fill('M36 49.8Q42 50 48 46.4L49 51Q46.6 50.6 46 54Q44 51 42 52.4Q41 56 39.6 52Q37 53 36 49.8Z', 'leafMid'),
  line('M37.6 50.4Q43 50.4 47.6 47.6', 'leafLight', 1.1),
  // Il buco, e l'allievo a becco aperto
  fill('M24 60Q22.6 50.6 29.6 50.6Q36.6 50.6 35.4 60Z', 'void'),
  fill('M25.8 60Q25.6 54 29.8 54Q34 54 33.8 60Z', 'flame'),
  fill('M25.8 60Q25.6 54 29.8 54L28.4 60Z', 'flameLight'),
  fill('M28 58.4L30 56.8L32 58.4L30 60Z', 'gold'),
  line('M27.6 56.6H27.7M32 56.6H32.1', 'void', 1.3),
  // Pettirosso: dorso, petto, ventre
  fill(ROBIN, 'wood'),
  fill('M20 37L8 44L6 40L18 30Q24 33 23 38Z', 'woodMid'),
  line('M8 41L19 33.4M10 42.4L20 36', 'woodDark', 1),
  fill('M40 13Q48 14 48 20L47.6 24Q49 34 41 39Q33 38 33 28Q33 20 40 13Z', 'flame'),
  fill('M47.6 24Q49 34 41 39Q38 38.4 36.4 36.4Q45 33 45.6 22Z', 'flameDark'),
  fill('M41 38.6Q34 38 33 32Q26 36 24 40.4Q31 46 40 42.6Q44.6 39.8 46.6 35.6Q44.4 37.8 41 38.6Z', 'boneLight'),
  fill('M24 40.4Q31 46 40 42.6Q44.6 39.8 46.6 35.6Q40 41.4 26.6 38Z', 'bone'),
  line('M20.6 28Q22 20.4 30.4 17.6Q34 13.6 38 13.6', 'woodLight', 1.4),
  line('M36.6 24Q36 29 38 33M40 27Q40 30 41.4 32.4', 'flameLight', 1),
  // Ala a tre ordini di penne
  fill('M20 31Q22 22 30 23Q35 27 32 33Q27 39 13 41Z', 'void'),
  fill('M21 31Q23 24 29.6 24.4Q33 27.6 30.8 32Q26 37 16.6 39Z', 'woodMid'),
  fill('M21 31Q23 24 29.6 24.4Q31 28 27 30.4Q23 33 20 34.6Z', 'woodLight'),
  line('M19 37.6L28.6 33M20.4 34.6L30 29.6M23 30L28 27', 'woodDark', 1),
  // Occhio e becco che canta
  fill(disc(41, 19, 2.2), 'void'),
  line('M40.4 18.4H40.5', 'white', 1.2),
  fill('M46.4 16L56 13L49.6 20L55.6 23.4L46.6 23Z', 'void'),
  fill('M47.4 17L53 15L48.6 19.2Z', 'gold'),
  fill('M47.6 20.6L52.4 22.4L47.6 22Z', 'goldMid'),
  // Zampe
  line('M31 43.6V47M29 47.4L33 47M37 43.4V46.6M35 47L39.4 46.4', 'void', 2.6),
  line('M31 43.6V46.8M29 47.2L33 46.8M37 43.4V46.4M35 46.8L39.4 46.2', 'goldMid', 1.1),
  // Funghi ai piedi e una nota nell'aria
  fill('M4.6 55Q5 49 10 49Q15.4 49 15.6 55H12V60H8V55Z', 'void'),
  fill('M6 54Q6.6 50.4 10 50.4Q13.8 50.4 14.2 54Z', 'blood'),
  fill('M9 54.4H11.2V59.4H9Z', 'boneLight'),
  line('M8.6 52.6H8.7M11.4 52H11.5', 'white', 1.2),
  line('M58.6 12V5L61 6', 'void', 4),
  fill(disc(57.4, 12.2, 2.8), 'void'),
  line('M58.6 12V5L61 6', 'goldLight', 1.5),
  fill(disc(57.4, 12.2, 1.7), 'goldLight'),
]);

const WAVE = 'M3 52V42Q4 20 20 12Q34 6 42 16Q47 23 42 30L38.6 27L36 30L33.6 26L30 28Q25 32 29 40Q35 50 61 48V56H3Z';
const SAND = 'M3 60V54Q16 50 30 53.6Q46 50 61 53.4V60Z';

/** Riva di notte: l'onda sale, il disco e' la luna, sulla sabbia un messaggio */
export const ART_SHORE: Art = cover({ x: 46.6, y: 18, label: ['boneDark', 'bone', 'boneLight'] }, [
  outline(`${WAVE}${SAND}`),
  // Dorso dell'onda, dal fondo alla cresta
  fill(WAVE, 'skyDark'),
  fill('M4 46Q5 22 21 13.4Q30 10 36 13Q22 17 18 29Q15 42 24 52H4Z', 'skyMid'),
  fill('M4 44Q6 23 21 14.6Q12 25 11 36Q10.6 46 14 52H4Z', 'sky'),
  fill('M30 28Q25 32 29 40Q35 50 61 48V51Q36 54 27 44Q21 34 27 26Z', 'night'),
  line('M22 40Q18 28 27 19M26 46Q30 50.4 38 51.6M17 46Q13 30 24 17', 'skyLight', 1.1),
  line('M5 40Q7 24 18 15.6', 'white', 1.3),
  // Cresta di schiuma a dita
  fill('M18 13.6Q34 4 42 16Q47 23 42 30L38.6 27L36 30L33.6 26L30 28Q28 25 31 22.6Q29 20 32 18Q28 13.6 18 13.6Z', 'ink'),
  fill('M42 16Q47 23 42 30L38.6 27L36 30L33.6 26L30 28Q30 26 34 24Q41 24 38.6 14Q40.6 14.4 42 16Z', 'steelLight'),
  line('M34 21.4Q35.6 19.6 34.6 17.4M38.4 23.6Q40.4 21 39 18', 'steel', 1),
  line('M22 12.4Q32 8 38.6 13', 'white', 1.6),
  // Spruzzi
  fill(disc(45.6, 34, 2.2) + disc(37, 35, 1.9) + disc(50, 28.6, 1.8), 'void'),
  fill(disc(45.6, 34, 1.3) + disc(37, 35, 1.1) + disc(50, 28.6, 1), 'white'),
  // Mare in fondo, con la scia della luna
  fill('M33 45.6Q44 48.4 61 45.4V51H40Z', 'skyMid'),
  line('M39 47.9H45M53 47.6H59.6M42 50H44', 'boneLight', 1.1),
  // Sabbia bagnata e asciutta, col bordo di schiuma
  fill(SAND, 'boneDark'),
  fill('M3 60V56.4Q17 53 30 56Q46 53 61 56V60Z', 'bone'),
  line('M3.6 54Q16 50.4 30 53.8Q46 50.4 60.4 53.4', 'white', 2.2),
  line('M8 58.6H8.1M14 57.4H14.1M22 58.8H22.1M36 58.6H36.1M58 58H58.1', 'boneDark', 1.2),
  // Bottiglia col messaggio
  fill('M39 50.6L51 45.4L54 46L58.4 43.6L60.6 47.6L56 49.8L54.8 52.6L42.6 58Q37.4 55.6 39 50.6Z', 'void'),
  fill('M40.4 51.4L51.2 46.8L53.6 47.4L57 45.6L58.2 47.6L54.8 49.2L53.8 51.6L43 56.4Q39.4 54.8 40.4 51.4Z', 'leafMid'),
  fill('M43 52.2L50.6 49L51.8 51L44.4 54.2Z', 'boneLight'),
  line('M45.4 52.2L49.6 50.4', 'blood', 0.9),
  line('M41.6 51.4L51 47.6L53.6 48', 'leafLight', 1.1),
  fill('M56.4 45.8L58.6 44.8L59.6 47L57.6 48Z', 'woodLight'),
  // Stella marina e conchiglia
  fill(star(28, 57, 4.6, 2.2, 5), 'void'),
  fill(star(28, 57, 3.3, 1.4, 5), 'flame'),
  line('M28 57V54.6M28 57L26 58.6M28 57L30 58.6', 'flameLight', 0.9),
  fill('M9 59.6Q7.4 52.4 14 52.4Q20.6 52.4 19 59.6Z', 'void'),
  fill('M10.4 58.6Q9.6 53.8 14 53.8Q18.4 53.8 17.6 58.6Z', 'bloodLight'),
  line('M14 58.4V54.6M12.6 58.4L11.6 55.6M15.4 58.4L16.4 55.6', 'bloodMid', 0.9),
]);
