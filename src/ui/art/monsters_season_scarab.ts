import { art } from './art';
import { discs, lozenges } from './monsters_season_kit';
import { contour, fill, line } from './monsters_uncommon_kit';

const BODY = {
  wing: 'M33 27L35 15L41 7L49 2.4L58 1.8L60 6L62 11L60 15L62.2 20L59 24L61 29L52 32Z',
  hornFront: 'M8 36L3.6 28L1.8 18L4.6 8.4L7 17L10 24L15 30Z',
  hornBack: 'M17 31L23.4 26L26.4 18L25.6 8.6L30 16L30.4 25L26 33L20 37Z',
  disc: discs(6.8, [16, 12.6]),
  rays: 'M13.6 6.4L16 1.8L18.4 6.4ZM19.6 6.8L23.4 4L22.8 9.4ZM12.4 6.8L8.6 4L9.2 9.4Z',
  shell: 'M27 30L34 22L44 18.6L54 21.4L60.4 29L62.2 39L59 48L51 53L38 53L29 49L25.6 40Z',
  thorax: 'M17 32L25 26.4L32 27.6L36 34L36.4 43L32.4 50L23.4 51L17 46Z',
  head: 'M5.6 37L10.6 31L18 31L23 36L23 43.6L17.6 48.6L10 48.6L5 44Z',
  rake: 'M10 31L5.4 31.6L5.6 34.4L2.6 35.4L3.8 38.4L1.8 40.6L3.6 42.8L2.4 46L5.8 46.6L6.6 49.6L10 48.6Z',
  legs: 'M20 46L15 49.8L14 53L10 52.6L11.4 55L7.4 55.4L9 57.4L4.4 59.8L14 59.8L16 56.4L18.6 53.6L23.4 53.8L28 49ZM30 49L29.4 53.4L25.4 53.4L27.2 55.8L23.6 56.4L25 58L22 59.8L32.6 59.8L34.4 55.4L41 51ZM45 51L50 54.4L49.6 57L47 59.8L61 59.8L58.6 57.4L61.4 55.6L58.2 54.4L59.6 51.4L55.4 48Z',
};

/** Scarabeo del solleone: porta mezzogiorno fra le corna e il deserto sulla schiena */
export const SUN_SCARAB = art([
  contour(...Object.values(BODY)),
  // Ala di piume, ordine su ordine
  fill('goldDark', BODY.wing),
  fill('skyDark', 'M35 26L36.6 16L42 8.6L49.4 4L57 3.4L58.6 6.4L46 13L60.4 11.2L58.6 14.6L45 19L60.6 20L57.6 23L46 23L58.6 27.6L52 30Z'),
  fill('skyMid', 'M42 13L49.4 5.4L56.4 4.6L57 6L47 11ZM44 17L59 12.4L57.6 14L46 18ZM45 20.6L59 20.8L57 22L46 22Z'),
  line('skyLight', 0.8, 'M47 8.6L54.6 5.4M49 14.4L57 12.8M49 21L57 21.2M50 25.6L56 27.4'),
  fill('bloodMid', 'M35.4 24L37 16.4L41.6 10L46 8L43 14L43.6 20L46 26L40 27Z'),
  fill('blood', 'M37 21L38 16.6L41.8 11.4L44 10.4L41 15L41.4 21L42.6 24.6L38 25Z'),
  line('gold', 1.1, 'M36 24.4L37.8 16.4L42.4 10L49.4 5.2L57 4.4M46.6 8.2L43.8 14L44.4 20L46.8 25.4'),
  line('goldLight', 0.8, 'M39.4 15.4L41 18M38.6 19L41 21.4M41.8 12L43 14.4'),
  fill('gold', lozenges(1.2, 1.7, [57.4, 8.4], [58.4, 16.8], [57, 24.4])),
  fill('blood', lozenges(0.7, 1, [57.4, 8.4], [58.4, 16.8], [57, 24.4])),
  // Disco solare
  fill('goldMid', BODY.rays),
  fill('goldLight', 'M14.8 5.8L16 3.2L16.2 5.8ZM9.4 5L11.4 6.6L9.8 7.6Z'),
  fill('flameDark', BODY.disc),
  fill('flame', discs(5.8, [16, 12.6])),
  fill('gold', discs(4.9, [15.5, 12.1])),
  fill('goldLight', 'M13.4 7.4L17.4 7.4L19 9L16.6 10.6L13.4 11L11 13L10.8 10Z'),
  fill('white', 'M13.4 7.8L15.6 7.8L12.4 9.6L11.2 11.2L11.2 10Z'),
  line('flameDark', 1, 'M12.6 11.6L14.6 12.4M18.4 11.6L16.4 12.4M13.8 15.4L17.2 15.4M15.5 12.4L15.5 13.6'),
  // Zampe dentate da scavatore
  fill('goldDark', BODY.legs),
  fill('goldMid', 'M21 47.6L16.4 50.6L14.8 55L8.6 58.8L13.4 58.8L15.4 55.4L18.2 52.4L23 52.4L25.6 50ZM31.4 50.4L30.6 54.6L26 58.8L31.8 58.8L33.4 54.6L37 51.6ZM47.6 51.6L51.4 54L51 57.4L50 58.8L58 58.8L56.6 56.6L56 53L54 50Z'),
  fill('gold', 'M21 47.6L16.4 50.6L15 54L17.6 51.2L22 50.6ZM31.4 50.4L31 54L33 51.4ZM47.6 51.6L51.4 54L53.6 54L52 51.4Z'),
  fill('skyMid', discs(1.3, [16, 53.6], [31.6, 54.6], [53.6, 54.4])),
  line('goldLight', 0.8, 'M11 57.6L13.4 55.6M27.6 58L30 55.8M52.6 58L53 56.6'),
  // Elitre di lapislazzuli
  fill('goldDark', BODY.shell),
  fill('skyDark', 'M29 31L35 24L44 20.6L53 23L58.8 30L60.4 39L57.4 46.6L50.4 51L38.4 51L31 47.4L28 40Z'),
  fill('skyMid', 'M30.6 32L36 25.6L44 22L51 24L55.4 30L56 37L52 42L44 45L36 44L31 39Z'),
  fill('sky', 'M32 32L37 26.6L44 23.4L48 24.6L43 27.4L38 32L35.6 38L32 37Z'),
  fill('skyLight', 'M33.4 31.4L37.6 27.2L43 24.6L44.4 25L39 28.6L35.4 33.4L34 35Z'),
  fill('night', 'M60.2 37L60.4 39L57.4 46.6L50.4 51L38.4 51L33 48.4L45 48.6L54 44Z'),
  line('goldMid', 2.2, 'M44 20.6Q53 32 50 51'),
  line('goldLight', 0.9, 'M44.4 21.6Q50.4 29 50 36'),
  fill('gold', discs(4.6, [40.6, 36.4])),
  fill('bloodMid', discs(3.2, [40.6, 36.4])),
  fill('blood', 'M39.4 33.4L42 33.4L43.4 35L41 37.6L38 38L37.6 35Z'),
  fill('white', 'M39.4 34.2L40.8 34.2L39.4 35.8L38.6 35.4Z'),
  line('gold', 1.1, 'M40.6 30L40.6 27.4M45.6 33L47 31.6M36.4 41L35 43M40.6 43L40.6 46.6M45 40.4L47 42.6M35 34L33 33M54.4 30L57 33.4M54 37L58 38.4M53.4 43L56.4 43.6'),
  fill('gold', lozenges(1, 1.4, [37, 47.4], [44, 47.6], [55, 27.4], [55.6, 41], [47.4, 27])),
  // Torace
  fill('goldDark', BODY.thorax),
  fill('gold', 'M18 33L25.4 27.8L31.2 29L34.4 34.6L34.8 42.6L31.6 48.4L24 49.4L18.4 45Z'),
  fill('goldLight', 'M18 33L25.4 27.8L29.4 28.6L25 31.4L21.4 36L21 41L18.4 41Z'),
  fill('goldMid', 'M34.6 38L34.8 42.6L31.6 48.4L24 49.4L20 46.4L27 46L31.6 42.4Z'),
  fill('skyDark', 'M25 31.6L30 31.4L32 35.6L32 41L29.4 45L25 45.4L27.4 39Z'),
  fill('sky', 'M26.4 32.8L29.4 32.6L31 35.6L28.6 36.4L28.4 34.6Z'),
  line('goldLight', 0.9, 'M28.4 38.4L31.2 38.4M28 41L30.8 41M27.2 43.4L29.4 43.4'),
  // Corna
  fill('skyDark', BODY.hornFront + BODY.hornBack),
  fill('skyMid', 'M8.4 33.6L4.8 27.6L3.2 18L4.6 12.6L6 18.4L9 25L12.6 29.6ZM19 32L24.6 26.8L27.6 18.4L27.4 14L28.8 17L29 24.4L25 31.4L20.6 34.6Z'),
  fill('skyLight', 'M5.4 27L3.8 18L4.6 14.4L5.4 19L7 25ZM25.6 26.4L28 19.4L28.2 23L26.4 28Z'),
  line('gold', 1.3, 'M3.4 23.4L8 21.4M5.4 28.8L10.6 25.6M26.4 21.4L30 22.4M24.4 26.6L28.4 29.4'),
  // Capo
  fill('goldDark', BODY.rake),
  fill('gold', 'M9 32L6.6 32.4L6.6 35L4.2 36L5 38.6L3.2 40.6L4.8 42.6L4 45L6.6 45.4L7.6 48L10 47.6Z'),
  fill('goldLight', 'M9 32L6.6 32.4L6.6 35L4.2 36L5 37.6L7.4 36Z'),
  fill('goldDark', BODY.head),
  fill('gold', 'M7 37.4L11 32.4L17.6 32.4L21.6 36.6L21.4 42.6L17 47L10.4 47L6.6 43.4Z'),
  fill('goldLight', 'M7 37.4L11 32.4L16 32.4L12.4 34.4L9.4 38L8.6 42.4L6.8 42Z'),
  fill('goldMid', 'M21.6 38L21.4 42.6L17 47L10.4 47L8.6 45.4L15 44.6L19 41.4Z'),
  fill('void', 'M9 37L17 35.4L20 38L16.6 41L11.6 41.4L9.4 39.6Z'),
  fill('skyLight', 'M10.8 37.8L16.4 36.8L17.8 38.2L15.8 39.8L12 40.2Z'),
  fill('blood', 'M12.4 37.6L15 37L15.4 39.6L13 40Z'),
  fill('white', 'M12.8 37.8L13.8 37.6L13.8 38.6L13 38.6Z'),
  line('skyDark', 1.3, 'M8.6 35.8L17.4 33.8L20.6 36M13.4 41.6L12.6 45M16.6 41L19 43.6L17.4 44.8'),
]);
