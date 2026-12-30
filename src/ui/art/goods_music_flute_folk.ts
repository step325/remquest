/** Copertine di chi il flauto lo suona: il fauno e il gregge del pastore. */

import type { Art, Shape } from './art';
import { cover, each, gon, placed } from './goods_music_kit';
import { disc, fill, line, outline } from './props_base';

/** Il fauno e' simmetrico attorno a x=34 */
const twin = (d: string): string =>
  d + d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x: string, y: string) => `${Math.round((68 - Number(x)) * 10) / 10} ${y}`);

const HORNS = twin('M31 15Q22 16 19.6 9Q18.4 5 20.4 2Q22 8 27 9Q33 10 33 14Z');
const EARS = twin('M26 22L14 17.6Q15 27 26 28Z');
const FACE = 'M25 18Q28 13 34 13Q40 13 43 18L43.4 29Q42 36 34 40Q26 36 24.6 29Z';
const CURLS = [22.6, 25.6, 30, 34, 38, 42.4, 45.4].map((x, i) => ({ x, y: [21, 16, 13.4, 12.6, 13.4, 16, 21][i] }));
const TORSO = 'M8 60Q8 48 20 44L34 41L48 44Q60 48 60 60Z';
const PIPES = 'M33.4 36L12.6 57M34.6 36L55.4 57';
const LEAF = 'M0 0Q0.4 -3 4 -4.4Q6 -1 4 1.4Q2 2 0 0Z';

/** Il flauto del fauno: due canne, un fiato solo, nessuna fretta di tornare */
export const ART_FAUN: Art = cover({ x: 18.6, y: 33.6, label: ['leafDark', 'leafMid', 'leaf'] }, [
  outline(HORNS + EARS + FACE),
  outline(TORSO),
  // Le spalle, sotto un mantello di foglie
  fill(TORSO, 'woodLight'),
  fill('M34 41L48 44Q60 48 60 60H44Q46 50 34 46Z', 'wood'),
  fill('M8 60Q8 48 20 44L25 42.8Q24 52 14 60ZM60 60Q60 48 48 44L43 42.8Q44 52 54 60Z', 'leafDark'),
  fill(each(LEAF, [{ x: 12, y: 57, turn: -40 }, { x: 13, y: 51, turn: -20 }, { x: 18, y: 47.6, turn: 0 }, { x: 45, y: 46, turn: 40 }, { x: 50, y: 49.6, turn: 60 }, { x: 53.6, y: 55, turn: 80 }]), 'leafMid'),
  line('M12.4 55Q13.6 50 18 47.4M20 45.6L23 44.6', 'leaf', 1),
  fill('M27 60L28.6 56L26.6 55L30 52L29.6 49.4L34 47.6L38.4 49.4L38 52L41.4 55L39.4 56L41 60Z', 'woodDark'),
  line('M31 52L33 54.4M37 52L35 54.4M30 56L32 58.4M38 56L36 58.4M34 56V59', 'wood', 1),
  // Corna ad anelli
  fill(HORNS, 'boneDark'),
  fill('M31 15Q22 16 19.6 9Q18.4 5 20.4 2Q20.6 10 27 11.6Q31 12.4 31 15ZM37 15Q38 12 42 11.4Q47 10 47.6 2Q46 8 41 9Q35 10 35 14Z', 'bone'),
  line(twin('M20 7L22 6M21.6 11.4L23.8 8.8M25 14L26.6 10.4M28.6 14.6L29.4 11.4'), 'woodMid', 0.9),
  // Orecchie
  fill(EARS, 'wood'),
  fill(twin('M24.6 24L17 20.4Q18.4 25.6 24.6 26.4Z'), 'bloodLight'),
  line('M15 18.6L25 22.4M44 22.4L52.6 19', 'woodLight', 1),
  // Il viso
  fill(FACE, 'woodLight'),
  fill('M37 13.4Q41 14.4 43 18L43.4 29Q42 36 34 40Q40.4 32 39.6 24Z', 'wood'),
  line('M26 21Q25.4 27 27 31.6', 'flameLight', 1.2),
  line(twin('M27 21.6Q29.4 19.6 32 21.4'), 'woodDark', 1.5),
  line(twin('M27.4 25Q29.6 27.4 32 25'), 'void', 1.5),
  line(twin('M27 25.4L26 26.6'), 'void', 0.9),
  fill('M32.8 23L34 22.4L35.4 23L36.8 29.6L34 31.4L31.4 29.6Z', 'flameLight'),
  fill('M34.6 23L35.4 23L36.8 29.6L34 31.4Z', 'woodMid'),
  line(twin('M26.8 30L28.8 30.2'), 'bloodLight', 1.7),
  // Barba
  fill('M25.4 31.4Q29 33 31 33.4L34 35L37 33.4Q39 33 42.6 31.4Q42 38 37 41L34 47L31 41Q26 38 25.4 31.4Z', 'woodDark'),
  line('M28 34.6Q29 38 32 40.4M34 41V44.4M39.6 35Q39 38 36.6 40', 'woodMid', 1),
  // Riccioli e corona d'edera
  fill(each(gon(0, 0, 4, 8), CURLS), 'void'),
  fill(each(gon(0, 0, 3, 8), CURLS), 'woodDark'),
  line(each('M-1.6 0.4Q-1.4 -1.8 0.4 -1.6Q1.8 -0.6 0.4 0.6', CURLS), 'wood', 0.9),
  line('M24.6 19Q34 14.6 43.4 19', 'leafDark', 1.6),
  fill(each(LEAF, [{ x: 25, y: 19, turn: 40 }, { x: 29, y: 17.6, turn: 10 }, { x: 34, y: 17.6, turn: -8 }, { x: 38.6, y: 18, turn: 20 }]), 'leaf'),
  fill(disc(33, 17.4, 1.2) + disc(28, 18.8, 1) + disc(42.6, 19.6, 1.1), 'blood'),
  // Il doppio flauto
  line(PIPES, 'void', 6.6),
  line('M33.4 36L12.6 57', 'gold', 3.2),
  line('M34.6 36L55.4 57', 'goldMid', 3.2),
  line('M32.4 36L12.4 56M35.4 36L54.8 55.6', 'goldLight', 0.9),
  line('M29.6 40L28.8 40.8M26.4 43.2L25.6 44M20.4 49.2L19.6 50M38.6 40L39.4 40.8M41.6 43.2L42.4 44M47.8 49.2L48.6 50', 'void', 1.3),
  line('M15.6 51.6L17.8 53.8M52.4 51.6L50.2 53.8', 'blood', 1.3),
  // Le mani
  outline(twin('M19.6 45.4Q21.4 42.6 25 44.6L27 47.4Q26 51.4 21.6 50.6Q18.6 49 19.6 45.4Z'), 2.4),
  fill(twin('M19.6 45.4Q21.4 42.6 25 44.6L27 47.4Q26 51.4 21.6 50.6Q18.6 49 19.6 45.4Z'), 'woodLight'),
  line(twin('M21.4 44.8L24.4 47.8M20.2 47L22.8 49.6'), 'woodMid', 0.9),
]);

const FLEECE = 'M9 45Q4 41 8 36Q7 30 13 29Q16 24 22 26Q27 22 32 25.6Q38 24 40 29Q46 30 45 36Q49 41 44 46Q43 52 37 51.6Q33 55.6 28 52.6Q22 55.6 18 52Q10 52 9 45Z';
const CURL = 'M-2.6 0.6Q-2.4 -2.4 0.4 -2.2Q2.6 -1.4 1.4 0.6Q0 1.4 -0.4 0';
const MUZZLE = 'M39 31Q41 27 46 28Q51 29 51.6 34L52.4 41Q51 45.4 47 45Q42 44 40 39Z';
const HOOK = 'M57 57V17Q57.4 6 49.6 6Q43 6.4 43 13Q43.4 16.6 47 16';
const HAT = 'M35 30Q43 22 56 28.6Q57 31 54 30.8Q46 27.4 37 32.4Q34 32.6 35 30Z';

const SHEEP: readonly Shape[] = [
  // Zampe
  outline('M13.4 48H18.4V62H13.4ZM21 50H25V60H21ZM34 48H39V62H34ZM28.4 50H32V60H28.4Z', 3),
  fill('M21 50H25V60H21ZM28.4 50H32V60H28.4Z', 'steelDark'),
  fill('M13.4 48H18.4V62H13.4ZM34 48H39V62H34Z', 'steelMid'),
  line('M14.6 54V58M35.2 54V58', 'steel', 1.1),
  // Il vello
  outline(FLEECE),
  fill(FLEECE, 'boneLight'),
  fill('M9 45Q8 42 9 40Q16 47 26 46Q38 46 45 36Q49 41 44 46Q43 52 37 51.6Q33 55.6 28 52.6Q22 55.6 18 52Q10 52 9 45Z', 'bone'),
  fill('M12 50Q20 51 28 49.6Q38 49 44.6 42Q46 44 44 46Q43 52 37 51.6Q33 55.6 28 52.6Q22 55.6 18 52Q14 52 12 50Z', 'boneDark'),
  line(each(CURL, [{ x: 15, y: 33.6 }, { x: 23, y: 30.4 }, { x: 31, y: 30.6 }, { x: 19.6, y: 39 }, { x: 28, y: 37.6 }, { x: 35.6, y: 36.4 }]), 'boneDark', 1.1),
  line(each(CURL, [{ x: 14, y: 44.4 }, { x: 24, y: 45.4 }, { x: 33, y: 44 }]), 'woodLight', 1.1),
  line('M9.4 36Q8.6 31 13.6 30.4Q17 25.6 21.6 27.4', 'white', 1.3),
  // Un fiore impigliato nella lana
  fill(each(disc(0, -1.6, 1.1), [0, 72, 144, 216, 288].map((turn) => ({ x: 25, y: 41, turn }))), 'mana'),
  fill(disc(25, 41, 1), 'goldLight'),
  // Muso e orecchio
  outline(MUZZLE, 3.4),
  fill(MUZZLE, 'steelMid'),
  fill('M39 31Q41 27 46 28Q43 32 45 38Q46 43 47 45Q42 44 40 39Z', 'steelDark'),
  line('M48.6 31L50.4 38', 'steel', 1.3),
  line('M46 35.4Q47.8 37.2 49.6 35.4', 'void', 1.4),
  line('M50 41.4L51.4 41.6M48 43Q49.6 43.4 50.8 42.6', 'void', 1),
  outline('M41 33Q35 32.4 34 37.4Q38 40 42 36.4Z', 2.4),
  fill('M41 33Q35 32.4 34 37.4Q38 40 42 36.4Z', 'steelMid'),
  fill('M39.6 34.4Q36.4 34.6 35.8 36.8Q38 37.6 40.4 35.8Z', 'bloodLight'),
  // Il cappello del pastore, in prestito
  outline(HAT + 'M39 27Q40 19.6 46 19.4Q52 20 52 26Q45 24.4 39 27Z', 3),
  fill('M39 28Q40 19.6 46 19.4Q52 20 52 27Q45 25 39 28Z', 'gold'),
  fill('M47 19.5Q52 20 52 27L48.6 26Z', 'goldMid'),
  fill(HAT, 'gold'),
  line('M36.6 30.6Q46 25 55 29.6', 'goldLight', 1),
  line('M39.6 26.6Q45 24 51.6 25.6', 'blood', 1.6),
  line('M41.6 24Q42.4 21 45.4 20.8M44 23L46 21.4M47.6 23.2L49 21.6', 'goldDark', 0.7),
  // Collare e campana
  line('M40.6 41Q43 46 47.4 46', 'blood', 2),
  outline('M40.4 51Q40.6 46.4 43 46.4Q45.4 46.4 45.8 51Z', 2.4),
  fill('M40.4 51Q40.6 46.4 43 46.4Q45.4 46.4 45.8 51Z', 'gold'),
  line('M41.8 50Q41.8 48 43 47.6', 'white', 0.8),
  line('M43 52V52.4', 'goldMid', 1.6),
];

/** Il pastore: sul bastone ci sono le tacche, e la pecora che dorme e' la numero uno */
export const ART_SHEPHERD: Art = cover({ x: 19, y: 18.6, label: ['skyDark', 'sky', 'skyLight'] }, [
  // Il bastone, con le tacche del conteggio
  line(HOOK, 'void', 6.8),
  line(HOOK, 'woodMid', 3.2),
  line('M56.2 56V17Q56.4 7 49.6 6.8Q44.4 7 43.8 12', 'woodLight', 1.1),
  line('M55.6 40H58.4M55.6 42.4H58.4M55.6 44.8H58.4M55.6 47.2H58.4M55 49L59 38.6', 'void', 0.8),
  line('M55.4 21H58.6M55.4 23H58.6', 'blood', 1.5),
  line('M58.4 23L61 28M58 23L58.6 28.6', 'bloodLight', 1.1),
  // Tre unita' piu' su: sotto il vello si devono vedere le zampe
  ...placed(SHEEP, { x: 0, y: -3 }),
  // Il prato
  outline('M4 58Q18 56.4 32 57.6Q48 56 61 58V61H4Z', 2),
  fill('M4 58Q18 56.4 32 57.6Q48 56 61 58V61H4Z', 'leafMid'),
  line('M5 58.2Q18 57 32 58.2Q48 56.8 60 58.6', 'leaf', 1.1),
  line('M8 56.6L7 53.4M9.6 56.4L10.4 54M28 56.4L27 54M50 56L49 52.6M51.6 56L52.6 53.4', 'leaf', 1.1),
]);
