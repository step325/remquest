/** Finestre: la vetrata, l'oblo', la tonda sui monti. Appese al muro. */

import { type Art, art } from './art';
import { both, box, fill, gon, line, outline, studs, ticks, wedge } from './decor_kit';

const ARCH = 'M8 57L8 25L13 13.5L21 6L32 2L43 6L51 13.5L56 25L56 57Z';
/** Il vuoto dell'arco gira al contrario: cosi' la cornice resta bucata */
const ARCH_HOLE = 'L8 57ZM13 55L51 55L51 26L46.6 16.4L40.4 10.4L32 7L23.6 10.4L17.4 16.4L13 26Z';

/** Vetrata: la fenice esce da un libro. C'e' chi ne esce col mal di testa */
const STAINED: Art = art([
  outline(ARCH, box([5, 56, 54, 5])),
  // Cielo a spicchi: ogni lastra ha il suo tono
  fill('skyDark', 'M32 24L13 55L13 42ZM32 24L13 34L13 26ZM32 24L51 55L51 42ZM32 24L51 34L51 26Z'),
  fill('skyMid', 'M32 24L13 42L13 34ZM32 24L17.4 16.4L23.6 10.4ZM32 24L51 42L51 34ZM32 24L40.4 10.4L46.6 16.4Z'),
  fill('manaDark', 'M32 24L13 26L17.4 16.4ZM32 24L51 26L46.6 16.4ZM32 24L13 55L32 55L51 55Z'),
  fill('manaMid', 'M32 24L23.6 10.4L32 7L40.4 10.4Z'),
  line('void', 1.2, 'M32 24L13 42M32 24L13 34M32 24L13 26M32 24L17.4 16.4M32 24L23.6 10.4M32 24L51 42M32 24L51 34M32 24L51 26M32 24L46.6 16.4M32 24L40.4 10.4M32 24V7M32 24L15 55M32 24L49 55M13 48H51'),
  // Sole
  fill('void', gon(32, 19.6, 9.6, 12)),
  fill('goldMid', gon(32, 19.6, 8.6, 12)),
  fill('gold', gon(32, 19.6, 6.8, 12)),
  fill('goldLight', wedge(32, 19.6, 0, 6.8, 180, 240) + wedge(32, 19.6, 0, 6.8, 240, 300)),
  line('void', 0.9, ticks(32, 19.6, 6.8, 8.8, 12)),
  // Ali: tre file di penne per parte
  fill('void', both('M31 40L22 43.6L16 38.6L14 31L14.6 17L20 20.6L27 27.6L31 31Z')),
  fill('blood', both('M30.4 36L20.4 36.8L22.4 41.4L30 39Z')),
  fill('bloodLight', both('M30.4 36L20.4 36.8L21 38.4Z')),
  fill('flame', both('M30 34.4L15.6 29.6L17.2 36.4L20 35.8Z')),
  fill('flameLight', both('M30 34.4L15.6 29.6L16 31.6Z')),
  fill('gold', both('M29.8 32.6L15.8 19.4L15.4 28.2Z')),
  fill('goldLight', both('M29.8 32.6L15.8 19.4L15.6 22.4Z')),
  fill('flameDark', both('M30 31.4L26.4 28.8L19.8 22L24 28.4Z')),
  line('void', 1, both('M28 32L17 24M28 34L16.4 33M28 36.6L21.4 39')),
  // Coda che esce dalle pagine
  fill('void', 'M27.4 38L36.6 38L39 48H25Z'),
  fill('blood', 'M28.4 39L30.6 40L29.4 48H26.4Z'),
  fill('flame', 'M31 40.6H33L34 48H30Z'),
  fill('bloodMid', 'M35.6 39L33.4 40L34.6 48H37.6Z'),
  // Corpo e testa
  fill('void', 'M32 15.6L36.4 19L36 24L38 31L35.4 39L32 42L28.6 39L26 31L28 24L27.6 19Z'),
  fill('flame', 'M29.4 26H34.6L36.6 31L34.4 38L32 40.4L29.6 38L27.4 31Z'),
  fill('gold', 'M29.6 26H32V40.4L29.6 38L27.4 31Z'),
  line('void', 0.9, 'M28 31L32 33.4L36 31M29 35.6L32 37.4L35 35.6M32 27V40'),
  fill('gold', 'M32 17L35 19.6L34.6 24.8H29.4L29 19.6Z'),
  fill('blood', 'M32 11.6L33.4 16L32 18L30.6 16ZM28.4 13.4L31 17L29.6 18.6ZM35.6 13.4L33 17L34.4 18.6Z'),
  fill('flameDark', 'M32 25.4L30.6 22.6H33.4Z'),
  fill('void', 'M29.4 20.2L31.4 21.2L31.2 22.2L29.8 21.8ZM34.6 20.2L32.6 21.2L32.8 22.2L34.2 21.8Z'),
  // Libro aperto
  fill('void', 'M32 47.4L24 44.6L14.6 47V56H49.4V47L40 44.6Z'),
  fill('boneLight', 'M31.4 49L24 46.4L16 48.4V53.6L24 51.8L31.4 54.4Z'),
  fill('bone', 'M32.6 49L40 46.4L48 48.4V53.6L40 51.8L32.6 54.4Z'),
  line('boneDark', 0.8, 'M18 49.8L24 48.4L29.6 50.2M18 51.4L24 50L29.6 51.8M46 49.8L40 48.4L34.4 50.2M46 51.4L40 50L34.4 51.8'),
  // Una lastra crepata e i riflessi del giorno
  line('skyLight', 0.7, 'M14.4 44L17 45.6L16.6 47.4L19.6 46.2M17 45.6L18.4 43.6'),
  fill('white', 'M14.4 27L20.4 14.6L22.6 12.6L16 26.4ZM42.4 12.6L43.8 14L38.4 21L38 19Z', 0.32),
  // Cornice di pietra: conci, luce, crepe
  fill('steel', ARCH.replace('Z', ARCH_HOLE)),
  fill('steelLight', 'M8 57L8 25L13 13.5L21 6L32 2L32 4L22 7.8L14.8 14.8L10 25.6V57Z'),
  fill('steelMid', 'M56 57L56 25L51 13.5L43 6L32 2L32 7L40.4 10.4L46.6 16.4L51 26V57Z'),
  line('steelDark', 1, 'M8 34H13M8 45H13M9 23L13.6 25M13.6 13L17.6 16.4M21.6 6L23.8 10.2M42.4 6L40.2 10.2M50.4 13L46.4 16.4M55 23L50.4 25M51 34H56M51 45H56'),
  line('steelDark', 0.7, 'M9.6 38L11.4 40L10.6 42M53 48L54.6 50.4'),
  fill('goldMid', 'M28.6 2.6L35.4 2.6L34.4 8.6H29.6Z'),
  fill('gold', 'M28.6 2.6L32 2.6L31.6 8.6H29.6Z'),
  // Davanzale con l'edera
  fill('steel', box([5, 56, 54, 5])),
  fill('steelLight', box([5, 56, 54, 1.4])),
  fill('steelMid', box([5, 59.4, 54, 1.6])),
  line('void', 2.6, 'M56.6 50L60 47.6L59.6 52ZM54.4 43L50.8 41L51.4 45.4ZM55 37L58.6 34L58 38.6ZM55.6 54.4L51.6 52.4L52.6 56.4Z'),
  line('leafDark', 1.4, 'M55 57L56.6 49L54 42L55.4 35'),
  fill('leafMid', 'M56.6 50L60 47.6L59.6 52ZM54.4 43L50.8 41L51.4 45.4ZM55 37L58.6 34L58 38.6ZM55.6 54.4L51.6 52.4L52.6 56.4Z'),
  fill('leaf', 'M56.6 50L60 47.6L58 50.6ZM54.4 43L50.8 41L52.4 43.8ZM55 37L58.6 34L56.8 37.4ZM55.6 54.4L51.6 52.4L53.4 55Z'),
]);

/** La ghiera dell'oblo', a segmenti: ognuno prende la luce a modo suo */
const RIM = Array.from({ length: 16 }, (_, i) => wedge(32, 32, 20.4, 28, i * 22.5 + 11.2, i * 22.5 + 33.8));

/** Oblo': meta' sopra e meta' sotto il pelo dell'acqua */
const PORTHOLE: Art = art([
  outline(gon(32, 32, 28, 16), box([57, 25, 4, 14], [2, 28, 5, 8])),
  // Cielo e sole basso
  fill('skyLight', gon(32, 32, 20.6, 16)),
  fill('flameLight', 'M11.8 32L12.4 27L51.6 27L52.2 32Z'),
  fill('goldLight', gon(41, 25, 5.4, 10)),
  fill('gold', gon(41.4, 25.6, 3.8, 10)),
  fill('white', 'M15 21L19 18.4L24 19.4L27 22L20 23ZM33 15.6L38 14L42 16L38 17.6Z'),
  line('steelMid', 0.9, 'M33 20L34.6 19L35.6 20.4L37 19.2L38.4 20.2M43.4 18.4L44.6 17.6L45.4 18.6L46.6 17.8'),
  // Nave all'orizzonte
  fill('void', 'M18 27L27 14.6L28.4 14.6L36 28.4L34 33.6H20.6L16.6 28.4H18Z'),
  fill('white', 'M26 17.6V26.6H20Z'),
  fill('boneLight', 'M28.6 17.4L34 26.6H28.6Z'),
  fill('bone', 'M31.4 22L34 26.6H28.6L30 24.6Z'),
  fill('wood', 'M18.6 28.6H34.4L33.2 32H21Z'),
  fill('woodLight', 'M18.6 28.6H34.4L34 29.6H19.2Z'),
  fill('blood', 'M27.4 14.6L23 13L27.4 11.6Z'),
  // Acqua: superficie, fondo, raggi
  fill('skyMid', 'M11.4 32L16 30.8L21 32.4L27 31L33 32.6L39 31L45 32.4L52.6 31L51 39L47 46L40 51L32 52.6L24 51L17 46L13 39Z'),
  fill('skyDark', 'M12.6 38L20 41L32 39L43 42L51.4 38.4L47 46L40 51L32 52.6L24 51L17 46Z'),
  fill('night', 'M16.4 45L24 46.6L33 45L41 47.4L47 45.6L40 51L32 52.6L24 51Z'),
  fill('sky', 'M22 33L26 32.6L21 44L18 43ZM36 33L41 32.6L42 43.6L38.4 43.6Z', 0.35),
  line('white', 1.2, 'M12 32.4L16 31.2L21 32.8L27 31.4L33 33L39 31.4L45 32.8L51.8 31.4'),
  line('skyLight', 0.9, 'M15 35.4H19M24 36L28 35.4M45 35.6H49'),
  // Pesce, il suo inseguitore, bollicine
  fill('void', 'M20 40.6L25 37L31 39.4L34.4 36.8V45L31 42.6L25 45Z'),
  fill('flame', 'M21.6 40.8L25.4 38.2L30.6 40.4L33.4 38.6V43.2L30.6 41.6L25.4 43.6Z'),
  fill('flameLight', 'M21.6 40.8L25.4 38.2L30.6 40.4L25 40.6Z'),
  line('white', 1, 'M26.6 38.8V43'),
  fill('void', gon(23.8, 40.4, 0.7)),
  fill('void', 'M50.6 41L44 41.6L38.6 45L37.4 49.6L45 50.4L49 46Z'),
  fill('manaMid', 'M50 42L44.6 42.8L40 45.8L39 48.6L45 49L48 45.6Z'),
  fill('goldLight', gon(43, 45.2, 1.3)),
  fill('void', gon(42.7, 45.3, 0.6)),
  line('boneLight', 0.9, 'M39.6 48L41 46.8L42 48.2L43.4 47.2L44.6 48.4'),
  line('skyLight', 0.8, gon(19.4, 37.4, 0.9) + gon(18, 34.8, 0.6) + gon(36, 42, 0.7)),
  // Vetro
  fill('white', 'M15.6 25L22.6 15.4L27 13L17 29.4L14 30Z', 0.4),
  line('white', 1, 'M46.6 42L49 37'),
  // Ghiera d'ottone, bucata per rovescio
  fill('goldMid', RIM.join('')),
  fill('gold', RIM.slice(7, 12).join('')),
  fill('goldDark', RIM.slice(0, 4).join('')),
  line('void', 1.4, gon(32, 32, 20.4, 16)),
  line('goldLight', 1, 'M5.6 29L9.4 18L18 9.4L29 5.4'),
  line('goldDark', 0.9, gon(32, 32, 22.6, 16)),
  // Bulloni e cerniera
  fill('void', studs(32, 32, 25, 8, 2.5, 1, 22.5)),
  fill('goldLight', studs(32, 32, 25, 8, 1.5, 1, 22.5)),
  line('goldDark', 0.8, 'M54.3 42.1L55.9 41.1M40.8 55.6L42.4 54.6M21.6 55.6L23.2 54.6M8.1 42.1L9.7 41.1M8.1 22.9L9.7 21.9M21.6 9.4L23.2 8.4M40.8 9.4L42.4 8.4M54.3 22.9L55.9 21.9'),
  fill('goldMid', box([57.6, 25.6, 3.4, 12.8], [2.6, 28.6, 3.4, 6.8])),
  fill('goldLight', box([57.6, 25.6, 1.2, 12.8], [2.6, 28.6, 1.2, 6.8])),
  line('goldDark', 0.9, 'M57.6 29.6H61M57.6 34.4H61'),
  // Verderame e una goccia che cola
  fill('leafMid', 'M28 54.6L33 55L35 57.6L30 58ZM50.6 49L54 45.4L53.6 48L51 51.4Z', 0.7),
  fill('skyLight', 'M37 53L38.4 56L37 57.6L35.6 56Z'),
]);

const STONES = Array.from({ length: 14 }, (_, i) => wedge(32, 31, 23, 28.4, i * 25.7 + 1.4, i * 25.7 + 24.3));

/** Finestra tonda: i monti, il fiume i fiori e una lumaca */
const ROUND: Art = art([
  outline(gon(32, 31, 28, 16), box([6, 50, 52, 10])),
  fill('steelMid', STONES.join('')),
  fill('steel', STONES.filter((_, i) => i % 3 !== 1).join('')),
  fill('steelLight', STONES.filter((_, i) => i > 5 && i < 12 && i % 2 === 0).join('')),
  line('white', 0.8, 'M5.4 27L8 18.4M12 13L19 7M24 4.8L31 3.6'),
  line('steelDark', 0.8, 'M10 38L7.6 39M46 7.6L47.6 10M55 20L53 22L54 24M22 6.6L23.4 8.6'),
  fill('leafMid', 'M50 12L53.6 11L56 15L53 17ZM55 17L58.4 20L56 23Z'),
  fill('leaf', 'M50 12L53.6 11L53 14ZM55 17L58.4 20L56 20.4Z'),
  // Paesaggio
  fill('skyMid', gon(32, 31, 20.6, 16)),
  fill('sky', 'M12 27L52 27L52.4 34L51 40H13L11.6 34Z'),
  fill('skyLight', 'M12 33H52L51 40H13Z'),
  fill('goldLight', gon(22.4, 19.4, 3.6, 10)),
  fill('white', 'M35 17L38 14.8L42.6 15.6L46 18.4L40 19.4ZM14.6 26.4L18 24.6L22 26L19 27.6Z'),
  line('steelDark', 0.8, 'M26 17L27.2 16.2L28 17.2L29.2 16.4'),
  fill('steelMid', 'M11.8 38L20 27L24 31L33 18.6L39 27L43 23.6L52.2 36L51 42H13Z'),
  fill('steel', 'M11.8 38L20 27L21 33L18 41H13ZM33 18.6L31 30L26 41H20L24 31ZM43 23.6L42.4 31L39 40H36L39 27Z'),
  fill('white', 'M33 18.6L28.6 24.8L30.6 24.4L32 26.6L33.8 24.2L35.6 26L37 24ZM20 27L17.2 30.8L19.4 30.4L20.6 31.8L22.2 29.2ZM43 23.6L40.6 25.8L42.4 27.4L43.8 26.6L45.8 27.4Z'),
  fill('leafMid', 'M12.6 37L20 36L28 39L37 37L45 38.6L51.6 36L49 43L43 49H21L15 43Z'),
  fill('leaf', 'M12.6 37L20 36L28 39L20 41L14.6 42Z'),
  fill('skyLight', 'M31 39L34 39.4L31.6 42L37 45L34 50H27L31 45.4L28 42Z'),
  fill('leafDark', 'M15 43L18 35L21 43ZM19 47L22.4 37.6L25.8 47ZM40 46L43 37L46 46ZM45 43L47.6 35.4L50 43Z'),
  fill('leaf', 'M18 35L15 43L16.6 43ZM22.4 37.6L19 47L21 47ZM43 37L40 46L41.8 46Z'),
  fill('woodMid', 'M36 41H40V44.6H36Z'),
  fill('blood', 'M35 41.4L38 38.6L41 41.4Z'),
  fill('gold', box([37.4, 42.4, 1.2, 1.2])),
  // Infisso, con l'ombra sul vetro
  line('void', 6.6, gon(32, 31, 21, 16)),
  line('void', 4.8, 'M32 11V50M12 31H52'),
  line('woodMid', 4.4, gon(32, 31, 21, 16)),
  line('woodLight', 1.4, 'M11.6 33L12.4 24.4L16.4 17L23 11.6L31 9.8'),
  line('woodDark', 1.2, 'M53.2 31L51.8 39.4L47.2 46.4'),
  line('wood', 2.8, 'M32 11V50M13 31H51'),
  line('woodLight', 0.9, 'M31.2 12V29.4M13.6 30.2H30.6M31.2 33V48M34 30.2H50'),
  fill('gold', gon(32, 31, 2)),
  fill('white', 'M15 27.6L20.4 17.4L23.6 14.8L17.4 28.6ZM35 28L38.6 21L40.4 20L36.6 28.4Z', 0.35),
  // Cassetta dei fiori
  fill('void', 'M8 51L10 45L14 47L17 42.6L21 46.6L25 43.6L29 47L34 44L38 47L43 43L47 46.6L51 43.6L56 51Z'),
  fill('leafMid', 'M10 52L11 46.8L15 48.6L17 45L20 48.6L25 46L29 49L34 46.4L38 49L43 45.6L47 48.8L51 46L54 52Z'),
  line('leafLight', 0.9, 'M12 50L11.6 48.4M22 50L23.6 48M31 50L33 48.4M41 50L42.4 48M49.4 50L50.6 48.4'),
  fill('blood', gon(17, 45.6, 2.4, 6) + gon(43, 46, 2.4, 6)),
  fill('gold', gon(25.4, 47, 2.2, 6) + gon(50.6, 47, 2.2, 6)),
  fill('mana', gon(34, 47.4, 2.2, 6) + gon(11.6, 48.6, 2, 6)),
  fill('white', gon(16.6, 45.2, 0.9) + gon(25.2, 46.6, 0.8) + gon(33.8, 47, 0.8) + gon(42.6, 45.6, 0.9) + gon(50.4, 46.6, 0.8) + gon(11.4, 48.2, 0.7)),
  fill('wood', box([7, 51.4, 50, 8])),
  fill('woodLight', box([7, 51.4, 50, 1.6])),
  fill('woodMid', box([7, 56.6, 50, 2.8])),
  line('woodDark', 0.9, 'M19.4 53V59M32 53V59M44.6 53V59M10 55H14M23 54.6H28M36 55.4H41M48 54.8H53'),
  fill('steelDark', gon(9, 57.6, 0.7) + gon(55, 57.6, 0.7) + gon(9, 54, 0.7) + gon(55, 54, 0.7)),
  // Una lumaca, che la vista se la gode piano
  line('void', 3.2, 'M23.4 58.2H30.4L31.8 55.8'),
  line('flameLight', 1.5, 'M23.4 58.2H30.4L31.8 55.8'),
  fill('void', gon(27, 55.4, 3)),
  fill('mana', gon(27, 55.4, 2)),
  line('manaDark', 0.7, 'M27.2 55.6L26.4 54.8L27.6 54.2L28.4 55.6L27.4 56.6'),
]);

export const WINDOW_ART = { 'decor:stained': STAINED, 'decor:porthole': PORTHOLE, 'decor:roundwindow': ROUND };
