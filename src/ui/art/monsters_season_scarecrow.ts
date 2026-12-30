import { art } from './art';
import { discs, leaves } from './monsters_season_kit';
import { contour, fill, line } from './monsters_uncommon_kit';

const BODY = {
  sickle: 'M5 32L2 26L1.8 16L4.6 8.6L9.6 4L14.6 4.2L17.8 8.4L17.6 13.4L14.6 10L11.4 9.6L8.6 12.6L7.2 18L7.6 25L9.6 32Z',
  haft: 'M4.4 31L9.6 31L9.4 47L5.4 47Z',
  hat: 'M12 19L20.6 14.6L22 7L28 2.6L36 1.8L41.4 5.6L39.4 8.6L41.6 14.4L47.4 17.2L45.4 21.4L36 22.8L22 23L14.6 22Z',
  head: 'M21 20L43 20L44.4 27L41 33L34 36L26.4 34.6L21.4 29.6Z',
  sleeves: 'M26 34L27 44L18 43.4L10.4 45L9.6 35L17 34.6ZM39 34L47 34L55 33.4L56.6 43L48 43.4L38 45Z',
  handLeft: 'M11 35L6 33.4L2.4 35L4 37L1.8 39L4 40.6L2.4 43.4L6.4 43L11 44Z',
  handRight: 'M55 34L59.4 32.8L62.2 35L60 37L62.2 39.4L60 41L61 43.6L55 43Z',
  coat: 'M24 34L41 34L42 43L48 56L43 54.4L41 58L36.4 55L32.6 58.6L28.6 55L24 58L22.4 54L17 56L23 43Z',
  pole: 'M29.6 54L35.6 54L35.6 59.8L29.6 59.8Z',
  straw: 'M22 59.8L25 56L28 57.6L32 55.6L37 57.4L41 55.6L44 59.8Z',
  crow: 'M46.5 25.9L49.8 24.6L51.1 21.5L54.4 20.2L57.3 22.1L58 26.7L61.1 33.3L57.6 32.1L55.5 34.6L51.6 33L49.9 28.4Z',
  pecker: 'M3.4 57L7 52.6L10.6 51L14.6 52.6L16 55L20.6 57.4L16.6 57.8L12.6 59.8L8 59.8Z',
  grapes: discs(2.7, [49.4, 46.4], [53.4, 45.6], [57.4, 46.4], [51.4, 50], [55.4, 50], [59, 50], [53.4, 53.4], [57, 53.6], [55, 57]),
};

/** Spaventapasseri della vendemmia: i corvi non li scaccia, li paga in uva */
export const HARVEST_SCARECROW = art([
  contour(...Object.values(BODY)),
  // Palo e traversa
  fill('woodDark', BODY.pole),
  fill('wood', 'M30.6 54L33 54L32.6 59.8L30.6 59.8Z'),
  fill('goldDark', BODY.straw),
  line('gold', 1, 'M24 59L26 57.4M27.6 59L28.6 57.4M31 59L32 57M35 59L36.4 57.6M39 59L40.4 57.2M42 59L41.6 58'),
  // Falcetto
  fill('steelMid', BODY.sickle),
  fill('steel', 'M5.8 31L3.2 25.6L3 16.2L5.6 9.4L10 5.2L14 5.4L16.6 8.8L11 8L7.4 11.8L5.8 18L6.2 25L8 31Z'),
  fill('steelLight', 'M4.4 27.4L3.2 25L3 16.2L5.6 9.4L10 5.2L12.6 5.4L8 9L5 15.6Z'),
  line('white', 0.8, 'M3.8 22L4 16.4L6.4 10.2L9.6 7'),
  line('steelDark', 0.9, 'M9.6 10.4L8.4 9M7.4 14L5.8 13.2M6.8 18.6L5.2 18.4M7 23L5.4 23.2'),
  fill('woodDark', BODY.haft),
  fill('wood', 'M5.4 32L7.4 32L7.4 46L6.2 46Z'),
  fill('gold', 'M4.4 30.4L9.6 30.4L9.6 32.8L4.6 32.8Z'),
  // Mani di paglia
  fill('goldDark', BODY.handLeft + BODY.handRight),
  line('gold', 1.2, 'M11 36L5.4 34.8M11 38.4L4 38.8M11 40.6L5 40.6M11 42.4L4.4 42.4M55 35.6L60 34.6M55 38L60.4 38.6M55 40L59.4 40.6M55 42L59.6 42.6'),
  // Maniche
  fill('bloodDark', BODY.sleeves),
  fill('bloodMid', 'M25 35.6L25.6 41L18 40.6L11.6 42L11 36.4L17 36ZM40 35.6L47 35.6L54 35L55 40.6L48 41L40 42.4Z'),
  fill('blood', 'M24.6 35.8L24.8 37.8L17.6 37.6L11.4 38.8L11.2 36.6L17 36ZM42 35.8L47 35.8L53.8 35.2L54 37L47.4 37.6L42 38Z'),
  line('bloodDark', 1, 'M15 37.4L16 42M20.6 38L20.4 42.6M46 38L46.4 42M51 37.4L51.4 41.4'),
  fill('goldMid', 'M9.4 34.6L11.6 34.4L12.6 45L10.4 45.4ZM53.8 33.2L55.8 33L57.4 43.4L55.2 43.4Z'),
  line('goldLight', 0.7, 'M10.6 35.6L11.2 40M55 34.6L55.6 39'),
  // Giacca
  fill('bloodDark', BODY.coat),
  fill('bloodMid', 'M25 36L31 36L31.4 54.6L28.6 53L24.6 55.6L23.2 52L19.4 53.4L24.4 43.6ZM34.6 36L40 36L40.6 43.6L45.4 53.4L42.4 52.4L40.4 55.6L36.4 53L34 55Z'),
  fill('blood', 'M25.4 37L28.4 37L27.4 46L25 53.4L23.8 50.4L21.4 51.4L25 44ZM35.4 37L37.6 37L38 45L37.4 51.4L35 52.4Z'),
  fill('woodMid', 'M20.8 47L26.6 46L27.4 51L21.4 52ZM38 45.4L42 45L43.8 49.6L38.6 50.4Z'),
  fill('woodLight', 'M21.8 47.8L25.8 47L26 48.6L22 49.4ZM39 46.4L41.4 46L41.8 47.4L39.2 47.8Z'),
  line('goldLight', 0.8, 'M20 48.4L22 48.2M20.6 51L22.4 50.6M26 46.6L27.6 47M26.6 49.4L28 49.4M37.4 47L39 47M37.8 49.4L39.4 49.2M42 47L43.4 46.6'),
  fill('void', 'M31.6 38L34.2 38L34 57L32.4 57.4L31.4 54Z'),
  line('gold', 2, 'M30 41h.1M30 46.2h.1M30.2 50.6h.1'),
  fill('goldDark', 'M22.8 42.6L42.4 42.6L43 44.8L22.4 44.8Z'),
  line('goldLight', 0.7, 'M23.6 43.4L27 44M29 43.4L33 44M35 43.4L41 44'),
  // Testa di sacco
  fill('woodMid', BODY.head),
  fill('woodLight', 'M22.4 21L41.8 21L43 27L40 32L33.8 34.4L27 33.2L22.8 29Z'),
  fill('bone', 'M22.4 22L34 22L30 25L26 26L24.6 30L22.8 28.8Z'),
  fill('wood', 'M43 25L43 27L40 32L33.8 34.4L28 33.4L35 32L39.6 28Z'),
  line('wood', 0.7, 'M25 31L27 30M28 25.8L30 25.8M38 23.8L41 24M36.4 31.6L38 30.4'),
  fill('void', 'M23.6 24L30.6 26.4L30 30L25.4 30L23.4 27.6ZM42 23.6L34 26.4L34.6 30L39.6 29.6L42 27Z'),
  fill('gold', 'M24.8 26L29.4 27.6L28.8 29L25.8 29ZM40.6 25.6L35.4 27.6L35.8 29L39.2 28.6Z'),
  fill('white', 'M26 26.8L27.6 27.2L27.4 28.4L26.2 28.2ZM37 27.2L38.6 26.6L38.4 28L37.2 28.2Z'),
  line('void', 1.1, 'M24.4 31.4L28 32.4L33 32.8L37.4 32L41 29.8'),
  line('void', 0.9, 'M26 30.8L25.8 32.8M28.6 31.2L28.4 33.6M31.2 31.6L31.2 34M34 31.4L34.2 34M36.8 30.8L37.4 33.2M39.4 29.8L40.4 31.6'),
  // Colletto di paglia
  fill('goldDark', 'M22 35L26 32.8L40 33L44 35L41 37L40 40L37 37L34.4 41L31.6 37.4L28.4 40.6L27 37L23.6 38.6Z'),
  line('gold', 1.2, 'M25 35.4L24.8 37M28 35L28.4 38.6M31.6 35.4L31.4 36.6M34.4 35.4L34.4 39M37.4 35L38 36.6M40 35L39.6 38'),
  // Cappello
  fill('woodDark', BODY.hat),
  fill('woodMid', 'M14 19.4L21.8 15.6L23.4 8L28.6 4L35.6 3.4L39.2 6L37.6 8.8L40.4 15.6L45.8 18L44.6 20L36 21.2L22 21.4L15.4 20.6Z'),
  fill('wood', 'M14.6 19.2L22 16L23.8 8.4L28.8 4.4L33.6 4L29 8L27.4 15L30 18.4L22 19.6L16 19.8Z'),
  fill('woodLight', 'M23.6 13L24.6 8.8L28.8 5L31.6 4.6L27 8.4L25.4 13.6Z'),
  line('woodDark', 1, 'M34 6L33 9L35 11M37.6 17.4L41 18.4M19 18.4L23 18'),
  fill('manaDark', 'M22 12.4L40.4 12L41.8 15.6L31 17L21.4 16.2Z'),
  line('mana', 0.9, 'M22.8 13.4L31 13.8L39.6 13'),
  fill('leafDark', leaves(6, [29, 14.6, 200], [30, 14, 300], [34, 15, 340])),
  fill('leaf', leaves(4, [29, 14.6, 200], [30, 14, 300], [34, 15, 340])),
  fill('void', discs(2, [30.6, 16], [33.4, 16], [32, 18.6])),
  fill('mana', discs(1.4, [30.6, 16], [33.4, 16], [32, 18.6])),
  // Grappolo appeso al polso
  fill('manaDark', BODY.grapes),
  fill('manaMid', discs(2, [49.2, 46.2], [53.2, 45.4], [57.2, 46.2], [51.2, 49.8], [55.2, 49.8], [58.8, 49.8], [53.2, 53.2], [56.8, 53.4], [54.8, 56.8])),
  line('mana', 1.8, 'M48.6 46h.4M52.6 45.2h.4M56.6 46h.4M50.6 49.4h.4M54.6 49.4h.4M58.2 49.4h.4M52.6 52.8h.4M56.2 53h.4M54.2 56.4h.4'),
  line('white', 0.8, 'M48.2 45.4h.1M52.2 44.6h.1M56.2 45.4h.1M50.2 48.8h.1M54.2 48.8h.1M52.2 52.2h.1'),
  fill('leafDark', leaves(8, [54, 42, 160], [54, 42, 30])),
  fill('leaf', leaves(5.4, [53.4, 42, 160], [54.6, 42.2, 30])),
  // Corvo sul braccio
  fill('steelDark', BODY.crow),
  fill('steelMid', 'M51.4 23.1L54.4 21.2L56.7 23L57.1 27.1L59.3 31.3L56.3 30L54.9 32.5L52.7 31.3L51.4 28Z'),
  fill('steel', 'M51.9 22.8L54.4 21.3L55.5 22.1L53.4 23L52.2 25.1ZM53.9 25.6L56 26.4L57.3 29.2L55.2 28.7L54.4 30.3Z'),
  line('night', 0.8, 'M53.5 25.1L53.4 28.7L55.2 31.6M55.7 27.1L56 29.5'),
  fill('gold', 'M46.5 25.9L49.9 24.4L50.8 26.4Z'),
  fill('blood', discs(1, [52.2, 24.1])),
  fill('white', discs(0.4, [52, 23.7])),
  // Corvo che becca a terra
  fill('steelDark', BODY.pecker),
  fill('steelMid', 'M7.6 54L10.6 52.4L14 53.8L15 55.8L18 57L13 57L10 58.6L8 56.6Z'),
  fill('steel', 'M9.4 53.8L11 53.2L13.6 54.6L15 56.4L11.4 55.8Z'),
  fill('gold', 'M3.4 57L6.2 53.8L7.4 56Z'),
  fill('blood', discs(0.8, [8.4, 54.6])),
  fill('mana', discs(1.2, [4.2, 58.3])),
]);
