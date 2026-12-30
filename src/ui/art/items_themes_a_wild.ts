/** Gli oggetti dei temi all'aperto: abisso, bosco, dune e tundra. */

import { type Art, art } from './art';

/** Abisso: lo scafandro e' affondato da un pezzo, e adesso ci abita qualcuno */
export const ART_OCEAN: Art = art([
  { d: 'M27 1H37V4.5L45 5.5L54 12L59 21L62 23V35L57 38L52 45L59 50L63 58V61H1V58L5 50L12 45L7 38L2 35V23L5 21L10 12L19 5.5L27 4.5Z', fill: 'void' },
  // Oblo' laterali
  { d: 'M4 24.5H10V33.5H4ZM54 24.5H60V33.5H54Z', fill: 'goldDark' },
  { d: 'M4 24.5H7V33.5H4ZM54 24.5H57V33.5H54Z', fill: 'goldMid' },
  // Calotta: base, luce, ombra
  { d: 'M29 3H35V8H29Z', fill: 'goldMid' },
  { d: 'M29 3H32V8H29Z', fill: 'goldLight' },
  { d: 'M22 7H42L51 14L56 24V34L50 44H14L8 34V24L13 14Z', fill: 'goldMid' },
  { d: 'M22 7H40L18 20L13 40L8 34V24L13 14Z', fill: 'gold' },
  { d: 'M22 7H31L16 15L11 25V35L10.4 38L8 34V24L13 14Z', fill: 'goldLight' },
  { d: 'M51 14L56 24V34L50 44H28L42 41L50 32Z', fill: 'goldDark' },
  // Verderame: colature dalla valvola
  { d: 'M36 7H41L45 10L44 15L42.5 11L40.5 13Z', fill: 'leafMid' },
  { d: 'M36 7H40L42 8.6L39 9Z', fill: 'leaf' },
  // Finestra
  { d: 'M25 12H39L48 21V33L39 42H25L16 33V21Z', fill: 'void' },
  { d: 'M26 13.5H38L46.5 22V32L38 40.5H26L17.5 32V22Z', fill: 'goldMid' },
  { d: 'M26 13.5H38L40 15.5H27L19.5 23V34L17.5 32V22Z', fill: 'goldLight' },
  { d: 'M46.5 26V32L38 40.5H28L30 38.5H37L44 31.5Z', fill: 'goldDark' },
  { d: 'M27.5 17H36.5L43 23.5V30.5L36.5 37H27.5L21 30.5V23.5Z', fill: 'void' },
  { d: 'M28 18.5H36L41.5 24V30L36 35.5H28L22.5 30V24Z', fill: 'skyDark' },
  { d: 'M28 18.5H33L22.5 29V24Z', fill: 'skyMid' },
  // L'inquilino
  { d: 'M25 35.5V28L28.5 24H35.5L39 28V32.5L36 35.5Z', fill: 'bloodMid' },
  { d: 'M25 32V28L28.5 24H34L28 28Z', fill: 'blood' },
  { d: 'M26.5 27.5H30.5V32H26.5ZM33.5 27.5H37.5V32H33.5Z', fill: 'white' },
  { d: 'M28.5 28.8H30.5V32H28.5ZM35.5 28.8H37.5V32H35.5Z', fill: 'void' },
  { d: 'M28 20.5L25 23.5', stroke: 'skyLight', width: 1.6 },
  // Collare con i bulloni
  { d: 'M14 43H50V48H14Z', fill: 'goldDark' },
  { d: 'M14 43H40V45H14Z', fill: 'gold' },
  { d: 'M9 48H55L60.5 57.5V59.5H3.5V57.5Z', fill: 'goldMid' },
  { d: 'M9 48H42L41 50H11L6 59.5H3.5V57.5Z', fill: 'goldLight' },
  { d: 'M52 48H55L60.5 57.5V59.5H36L50 56Z', fill: 'goldDark' },
  { d: 'M13 54.5H14M23 55.5H24M33 55.5H34', stroke: 'void', width: 3.6 },
  { d: 'M12.6 54H13.2M22.6 55H23.2M32.6 55H33.2', stroke: 'goldLight', width: 1.6 },
  // Un tentacolo ha trovato l'uscita
  { d: 'M46 57V54L43 50L45 46L50 46.5L51 50', stroke: 'void', width: 7 },
  { d: 'M46 57.4V54L43 50L45 46L50 46.5L51 50', stroke: 'blood', width: 4 },
  { d: 'M45 57V54.3L42 50L44.4 45.4L48 45.6', stroke: 'bloodLight', width: 1.4 },
]);

/** Bosco: la quercia che ha visto tutti gli esami, e tiene la luce accesa */
export const ART_FOREST: Art = art([
  { d: 'M21 2L31 0.5L43 2L53 8L60 16L62.5 27L57 37L46 41L43.5 45L47 52L59 56V61H5V56L17 52L20.5 45L18 41L7 37L1.5 27L4 16L11 8Z', fill: 'void' },
  // Chioma, prima il fondo scuro
  { d: 'M22 4L31 2.5L42 4L51.5 9.5L58 17L60.4 27L55.5 35.5L44 39L32 41L20 39L8.5 35.5L3.6 27L6 17L12.5 9.5Z', fill: 'leafDark' },
  // Tronco e radici
  { d: 'M23 31H41L40.5 45L45 53.5L57 57.5V59.5H7V57.5L19 53.5L23.5 45Z', fill: 'woodMid' },
  { d: 'M23 31H28L27 46L22 55L14 59.5H7V57.5L19 53.5L23.5 45Z', fill: 'wood' },
  { d: 'M23 31H25L25 45.5L20 54.5L9 58.5L7 57.5L19 53.5L23.5 45Z', fill: 'woodLight' },
  { d: 'M37 31H41L40.5 45L45 53.5L57 57.5V59.5H43L39 54L36.5 46Z', fill: 'woodDark' },
  { d: 'M24 38L14 31M40 38L50 30M32 40V30', stroke: 'woodDark', width: 3 },
  { d: 'M23.5 36.6L15 30.6', stroke: 'wood', width: 1.4 },
  { d: 'M29 41L28.5 44M35 42L36 46M41.5 53L46 57M24 52L21 57', stroke: 'woodDark', width: 1.3 },
  // La porticina illuminata
  { d: 'M26 59.5V50L29 45.5H35L38 50V59.5Z', fill: 'void' },
  { d: 'M28 59.5V51L30 47.5H34L36 51V59.5Z', fill: 'flame' },
  { d: 'M28 59.5V51L30 47.5H33L30.5 59.5Z', fill: 'goldLight' },
  { d: 'M32 47.5V59.5M28 53H36', stroke: 'woodDark', width: 1.4 },
  // Masse di foglie, luce da sinistra
  { d: 'M8 19L15 10L24 12L28 20L24 29L14 31L6.5 27Z', fill: 'leafMid' },
  { d: 'M24 6L33 4L43 6.5L47 14L41 22L30 22L24 15Z', fill: 'leafMid' },
  { d: 'M42 19L51 15L57 21L57.5 28L51 33L43 31L39 25Z', fill: 'leafMid' },
  { d: 'M24 27L33 24L40 29L38 36L30 38L23 35Z', fill: 'leafMid' },
  { d: 'M8 19L15 10L23 12L20 18L11 24Z', fill: 'leaf' },
  { d: 'M24 6L33 4L41 6L36 12L26 14Z', fill: 'leaf' },
  { d: 'M42 19L51 15L54 18L48 22L42 25Z', fill: 'leaf' },
  { d: 'M24 27L33 24L36 26.5L27 31Z', fill: 'leaf' },
  { d: 'M10 18L15 11L20 12L14 17ZM25 7L32 5L37 6L29 9.5ZM44 19L50 16.3L52 18L46 20.5Z', fill: 'leafLight' },
  { d: 'M19 25L22 23M13 27.5L16 26.5M37 18L41 15M49 28L53 25.5M33 34L36 32', stroke: 'leafDark', width: 1.6 },
  // Funghi sulla radice
  { d: 'M45 54L47 48.5L52 46.5L57 49L59 54L54 55V60H49V55Z', fill: 'void' },
  { d: 'M50.5 53H53.5V59.5H50.5Z', fill: 'boneLight' },
  { d: 'M46.5 53L48.5 49.5L52 48L55.6 50L57.4 53Z', fill: 'blood' },
  { d: 'M46.5 53L48.5 49.5L52 48L50 53Z', fill: 'bloodLight' },
  { d: 'M54 51.5H54.4', stroke: 'white', width: 1.6 },
]);

/** Deserto: la cima della piramide si e' staccata, e non e' mai caduta */
export const ART_DESERT: Art = art([
  { d: 'M31 0L42 12.5L39 17L44 23.5V27L54 23L62 26V33L60 35V51L63 53V61H1V52L6 45L24 17L20.5 12.5Z', fill: 'void' },
  // Faccia al sole e faccia in ombra
  { d: 'M26 17.5H34L38 56H4V50Z', fill: 'woodLight' },
  { d: 'M34 17.5H36.8L58 47V56H38Z', fill: 'woodMid' },
  { d: 'M26 17.5H29L10 50L4 53V50Z', fill: 'boneLight' },
  { d: 'M34 17.5H36.8L43 26L36 34Z', fill: 'wood' },
  // Corsi di pietra
  { d: 'M22 24.5H34.6M17.5 31.5H35.4M13 38.5H36M9 45.5H36.8', stroke: 'wood', width: 1.4 },
  { d: 'M36 24.5L41.5 25.5M37 31.5L46.5 33M37.6 38.5L51 40.5', stroke: 'woodDark', width: 1.4 },
  { d: 'M27 24.5V31.5M21 31.5V38.5M32 31.5V38.5M16 38.5V45.5', stroke: 'wood', width: 1.2 },
  // Ingresso
  { d: 'M21 52V41L23 38.5H31L33 41V52Z', fill: 'boneLight' },
  { d: 'M23.5 52V42.5H31V52Z', fill: 'void' },
  { d: 'M26 52V46H31V52Z', fill: 'skyDark' },
  { d: 'M27.3 40.5L29.2 40.5', stroke: 'skyMid', width: 1.8 },
  // La cuspide d'oro, sospesa
  { d: 'M31 3L39 12.5L37.5 14.5H25L23.5 12.5Z', fill: 'goldMid' },
  { d: 'M31 3L33.5 14.5H25L23.5 12.5Z', fill: 'gold' },
  { d: 'M31 3L26.5 13.5H25L23.5 12.5Z', fill: 'goldLight' },
  // Colonna spezzata
  { d: 'M44 58V34L42.5 32V27H46L48 30L51 27.5L53 24L57 27H60V32L58.5 34V58Z', fill: 'void' },
  { d: 'M44.5 29H46L48 32L52 29.5L53.5 26.6L56 29H58V31.5H44.5Z', fill: 'bone' },
  { d: 'M46 33H56.5V58H46Z', fill: 'bone' },
  { d: 'M46 33H48.8V58H46Z', fill: 'boneLight' },
  { d: 'M53.4 33H56.5V58H53.4Z', fill: 'boneDark' },
  { d: 'M51.2 34V44M51.2 47V56M46.5 45.5L50 44L53 46', stroke: 'boneDark', width: 1.2 },
  // Dune
  { d: 'M3 53L13 49.5L25 51L38 55L49 51.5L61 54V59.5H3Z', fill: 'gold' },
  { d: 'M3 53L13 49.5L25 51L16 52.5L6 57L3 57.5Z', fill: 'goldLight' },
  { d: 'M25 51L38 55L49 51.5L61 54V59.5H20L33 57Z', fill: 'goldMid' },
  { d: 'M49 51.5L61 54V56L52 54.5L42 57Z', fill: 'gold' },
  { d: 'M10 56.5L17 55M46 58L54 57', stroke: 'goldDark', width: 1.2 },
]);

/** Tundra: una spada nel ghiaccio. Il prescelto ha rimandato a domani */
export const ART_SNOW: Art = art([
  { d: 'M32 0.5L37 4V11H46L49 14V21L45 22L53 27L61 44L59 51L63 55V61H1V55L5 50L3 43L11 28L20 22L15 21V14L18 11H27V4Z', fill: 'void' },
  // Blocco: tre facce
  { d: 'M13 29L24 23H41L51 28.5L58.5 44L55 57H9L5.5 43Z', fill: 'skyMid' },
  { d: 'M13 29L24 23L21 40L9 57L5.5 43Z', fill: 'sky' },
  { d: 'M24 23H41L43 39L21 40Z', fill: 'skyLight' },
  { d: 'M41 23L51 28.5L58.5 44L55 57L43 39Z', fill: 'skyDark' },
  { d: 'M21 40L43 39L47 57H15Z', fill: 'sky' },
  { d: 'M43 39L55 57H45Z', fill: 'skyMid' },
  // La lama, vista attraverso
  { d: 'M27 22H37V46L32 53L27 46Z', fill: 'skyDark' },
  { d: 'M28.5 22H35.5V45.5L32 50.5L28.5 45.5Z', fill: 'steelLight' },
  { d: 'M28.5 22H31V48.8L28.5 45.5Z', fill: 'white' },
  { d: 'M34 22H35.5V45.5L34 47.6Z', fill: 'steel' },
  // Riflessi e crepe del ghiaccio, sopra la lama
  { d: 'M13 29L24 23L23 27L11.5 41L7.5 43Z', fill: 'white' },
  { d: 'M24 41L39 33.5V36.5L24 44Z', fill: 'white', opacity: 0.55 },
  { d: 'M47 31L45 36L49 40L47.5 45', stroke: 'sky', width: 1.4 },
  { d: 'M17 45L20 49L18 54', stroke: 'skyLight', width: 1.4 },
  // Elsa
  { d: 'M29.5 7H34.5V14H29.5Z', fill: 'bloodMid' },
  { d: 'M29.5 7H31.4V14H29.5Z', fill: 'bloodLight' },
  { d: 'M29.5 9.6L34.5 8.4M29.5 12.4L34.5 11.2', stroke: 'bloodDark', width: 1.1 },
  { d: 'M32 2L35.4 4.6L34.5 7.4H29.5L28.6 4.6Z', fill: 'gold' },
  { d: 'M32 2L31 7.4H29.5L28.6 4.6Z', fill: 'goldLight' },
  { d: 'M19 13H45L47 14.8V19H42L40 17.5H24L22 19H17V14.8Z', fill: 'goldMid' },
  { d: 'M19 13H45L43 14.8H20L18.6 19H17V14.8Z', fill: 'goldLight' },
  { d: 'M29 14.5H35V20H29Z', fill: 'goldDark' },
  { d: 'M32 14.8L34.2 17L32 19.4L29.8 17Z', fill: 'sky' },
  // Ghiaccioli e neve sulla guardia
  { d: 'M18 12.4L23 10.6L27.4 12.6L26 15L24 14.4L23 19L21.6 14.6L20.6 17L19.6 14.4Z', fill: 'white' },
  { d: 'M39 14L42 12L45.4 13L46 15.4L44 15L43 21L41.6 15.4Z', fill: 'skyLight' },
  // Neve ai piedi
  { d: 'M3 56L10 51L19 54L28 51.5L38 54.5L48 51L56 52.5L61 56V59.5H3Z', fill: 'steelLight' },
  { d: 'M3 56L10 51L19 54L28 51.5L38 54.5L30 56L18 57.5H5Z', fill: 'white' },
  { d: 'M38 54.5L48 51L56 52.5L47 55Z', fill: 'white' },
]);
