/** Letti: il baldacchino, l'amaca, il nido. Appoggiano sulla riga y=60. */

import { type Art, art } from './art';
import { both, box, fill, gon, line, mirror, outline, place, star } from './decor_kit';
import { cushion } from './decor_cushion';

const DRAPE = 'M8 15L23 15L22 23L17 30L12.6 33L14.6 40L17 48L8 48Z';
const SCALLOPS = 'M5 12L59 12L59 18L56 21L52.4 18.4L48.6 21.6L45 18.4L41 22L36.6 18.6L32 22.4L27.4 18.6L23 22L19 18.4L15.4 21.6L11.6 18.4L8 21L5 18Z';

/** Baldacchino: velluto, stelle ricamate, e due occhi sotto il letto */
const CANOPY: Art = art([
  outline(box([5, 8, 54, 48], [4, 54, 6, 6], [54, 54, 6, 6]), 'M22 9L26 4L32 2L38 4L42 9Z', both('M4 9L7 3L10 9Z')),
  // Fondale stellato
  fill('night', box([9, 14, 46, 32])),
  fill('steelDark', 'M9 14L30 14L22 28L16 44L9 44Z'),
  line('void', 0.9, 'M20 16V40M27 16V42M37 16V42M44 16V40'),
  fill('goldLight', star(24, 27, 1.8, 0.6) + star(40, 25, 2, 0.7) + star(35, 33, 1.3, 0.5) + star(28, 35, 1, 0.4) + star(45, 33, 1.3, 0.5)),
  // Testiera imbottita
  fill('void', 'M18 40L19 31.4L24 28.6H40L45 31.4L46 40Z'),
  fill('goldMid', 'M19.4 40L20.2 32.4L24.4 30H39.6L43.8 32.4L44.6 40Z'),
  fill('blood', 'M21.4 40L22 33.6L25 31.6H39L42 33.6L42.6 40Z'),
  fill('bloodLight', 'M21.4 40L22 33.6L25 31.6H31L24 34L23.6 40Z'),
  line('bloodDark', 0.7, 'M26 32L31 37L36 32M31 32L36 37L41 33M24 36L27 33M31 37L28 40M36 37L39 40'),
  fill('gold', gon(31, 37, 0.8) + gon(36, 37, 0.8) + gon(28.4, 34.4, 0.7) + gon(38.6, 34.4, 0.7)),
  // Cuscini
  fill('void', 'M14 43L16 36.6L24 35.6L31.4 37L32 36.8L40 35.6L48 36.6L50 43Z'),
  fill('white', 'M15.6 42.6L17.2 37.8L24 36.8L30.6 38L31 42.6Z'),
  fill('steelLight', 'M15.6 42.6L20 41L30.4 40.4L31 42.6Z'),
  fill('ink', 'M33 42.6L33.4 38L40 36.8L46.8 37.8L48.4 42.6Z'),
  fill('steel', 'M33 42.6L38 41.2L48 41L48.4 42.6Z'),
  line('steel', 0.7, 'M18.6 38.6L20.4 39.6M29 38.8L27.4 39.8M35 38.8L36.6 39.8'),
  // Trapunta: piega, losanghe, bordo
  fill('void', box([8, 41.6, 48, 13])),
  fill('sky', 'M9 42.6L55 42.6L55 46L9 46Z'),
  fill('skyLight', 'M9 42.6L55 42.6L54 44L9 44Z'),
  fill('skyMid', box([9, 46, 46, 8])),
  fill('skyDark', 'M44 46L55 46L55 54L36 54Z'),
  line('gold', 0.8, 'M9 46.4H55'),
  line('sky', 0.7, 'M9 50L13 47L22 53.4L31 47L40 53.4L49 47L55 51M9 51L12 53.4L21 47L31 53.4L40 47L49 53.4L55 49.6'),
  fill('goldLight', gon(17, 50.2, 0.8) + gon(26, 50.2, 0.8) + gon(35.6, 50.2, 0.8) + gon(44.6, 50.2, 0.8)),
  // Sponda e buio sotto, con l'inquilino
  fill('void', box([9, 54, 46, 6])),
  fill('goldMid', box([8, 53, 48, 3.2])),
  fill('goldLight', box([8, 53, 48, 1])),
  fill('goldDark', gon(32, 54.8, 1.2) + box([14, 54.4, 12, 1], [38, 54.4, 12, 1])),
  fill('goldLight', 'M38 57.6L40.6 57L40 59ZM45 57L42.4 57.6L43.4 59Z'),
  // Tende legate
  fill('void', both('M7 15L24.4 15L23.4 23.6L18 31L14.4 33.4L16 40L18.6 49.4L7 49.4Z')),
  fill('manaMid', both(DRAPE)),
  fill('mana', 'M8 15L18 15L16 24L11 32L12.6 40L13 48L8 48ZM41 15L46 15L47.4 24L52 31.4L50.6 33L47 30L42 23Z'),
  fill('manaLight', 'M9.6 15L12.6 15L11.6 25L9.4 31L8.6 31ZM44 15L45.4 15L47.6 24L50 29L47 27Z'),
  line('manaDark', 0.9, both('M15.6 20L14 27L10.4 32M20 19L17.6 26L12.6 31.4M10.6 36L11.4 47M12.6 36L14.4 47')),
  fill('gold', both('M7.6 31L14 31.4L14.4 34.4L7.6 34.8Z')),
  line('goldLight', 1, both('M13 34.6L13.4 38.6M11.6 34.6L11.4 38')),
  // Montanti torniti
  fill('goldMid', both('M4.6 16L9 16L9 60L4.6 60Z')),
  fill('goldLight', 'M4.6 16H6V60H4.6ZM55 16H56.2V60H55Z'),
  fill('goldDark', 'M8 16H9V60H8ZM58.2 16H59.4V60H58.2Z'),
  line('void', 0.9, both('M4.6 26L9 26M4.6 28L9 28M4.6 42L9 42M4.6 44L9 44M4.6 56L9 56')),
  // Cielo del letto: mantovana, frangia, stemma
  fill('void', SCALLOPS.replace('M5 12', 'M4 10').replace(/(\d+(?:\.\d)?) (2\d(?:\.\d)?)/g, (_, x: string, y: string) => `${x} ${Math.round((Number(y) + 1.4) * 10) / 10}`)),
  fill('manaMid', SCALLOPS),
  fill('mana', 'M5 12L40 12L34 17L5 17Z'),
  line('gold', 1.2, 'M5 18.4L8 21L11.6 18.4L15.4 21.6L19 18.4L23 22L27.4 18.6L32 22.4L36.6 18.6L41 22L45 18.4L48.6 21.6L52.4 18.4L56 21L59 18.4'),
  fill('goldLight', gon(15.4, 15.6, 1.1) + gon(23, 16, 1.1) + gon(41, 16, 1.1) + gon(48.6, 15.6, 1.1) + star(32, 16.6, 2.6, 1)),
  fill('goldMid', box([4, 8.6, 56, 4])),
  fill('goldLight', box([4, 8.6, 56, 1.2])),
  fill('goldDark', box([4, 11.6, 56, 1])),
  line('goldDark', 0.8, 'M14 10.6H20M44 10.6H50M23 10.6H26M38 10.6H41'),
  fill('goldMid', both('M4.4 8.6L7 3.4L9.6 8.6Z') + 'M22.6 8.6L26.4 4.8L32 3L37.6 4.8L41.4 8.6Z'),
  fill('gold', 'M22.6 8.6L26.4 4.8L32 3L32 8.6ZM4.4 8.6L7 3.4L7 8.6ZM54.4 8.6L57 3.4L57 8.6Z'),
  fill('void', 'M32 4L35 6.8L32 9.8L29 6.8Z'),
  fill('sky', 'M32 5L34 6.8L32 8.8L30 6.8Z'),
  fill('white', 'M32 5L30 6.8H31.6Z'),
]);

const SLING = 'M13 23C16 43 24 50.6 32 50.6C40 50.6 48 43 51 23C46 33 40 36.6 32 36.6C24 36.6 18 33 13 23Z';
const POST = 'M5 13L9.4 12L13 56L7 56Z';
const BASE = 'M3 56L20 56L22 60L3 60Z';

/** Amaca: il libro e' finito per terra a pagina dodici */
const HAMMOCK: Art = art([
  line('void', 5, 'M8 18L14 25M56 18L50 25M20 58H44'),
  outline(POST, mirror(POST), both(BASE), SLING, 'M13 23C18 27 24 29.4 32 29.4C40 29.4 46 27 51 23L48 34H16Z'),
  // Trave a terra e montanti
  fill('woodDark', box([20, 57, 24, 2.4])),
  fill('woodMid', both(BASE)),
  fill('woodLight', 'M3 56H20L20.6 57.2H3ZM44 56H61V57.2H43.4Z'),
  fill('wood', both(POST)),
  fill('woodLight', 'M5 13L7 12.6L9.4 56H7ZM54.6 12L56.4 12.4L53.6 56H51Z'),
  fill('woodMid', 'M8.4 12.2L9.4 12L13 56H11.4ZM58.4 13L59 13L57 56H55.4Z'),
  line('woodDark', 0.8, 'M7.6 28L8.4 33L8 36M9.4 42L10 48M56 30L55.4 36M54.4 44L54 50M56.4 40L56 43'),
  // Corda avvolta e tiranti
  line('void', 5.6, 'M6.4 18.4H10M57.6 18.4H54'),
  line('bone', 1.2, 'M5.8 17L10 16.4M5.8 18.8L10.2 18.2M6 20.6L10.4 20M58.2 17L54 16.4M58.2 18.8L53.8 18.2M58 20.6L53.6 20'),
  line('boneDark', 1.2, 'M9 18L14.4 23.6M9.4 20.4L14.6 26M55 18L49.6 23.6M54.6 20.4L49.4 26'),
  line('bone', 0.8, 'M9 17.6L14 23M55 17.6L50 23'),
  // Interno, dietro
  fill('skyDark', 'M13 23C18 27 24 29.4 32 29.4C40 29.4 46 27 51 23C46 33 40 37 32 37C24 37 18 33 13 23Z'),
  line('night', 1, 'M18 27.6L21 32M24 29.4L26 34.6M32 30V36M40 29.4L38 34.6M46 27.6L43 32'),
  // Cuscino e coperta che scappa fuori
  ...cushion({ at: [23, 27.6], half: [6.4, 6], turn: 28, tones: ['flameDark', 'flame', 'flameLight'], trim: [
    line('goldLight', 0.8, 'M-4 -4L4 4M4 -4L-4 4'),
    fill('goldLight', gon(0, 0, 1.2)),
  ] }),
  // Telo a righe
  fill('sky', SLING),
  fill('boneLight', 'M17.2 30C20 41 26 46 32 46C38 46 44 41 46.8 30L45 32.2C42 40 37 43 32 43C27 43 22 40 19 32.2Z'),
  fill('skyMid', 'M51 23C48 43 40 50.6 32 50.6C27 50.6 22.4 47.6 19 42C23 46 27 47.6 32 47.6C39 47 45 40 48 28.6Z'),
  fill('blood', 'M19.6 33C23 39 27 41.6 32 41.6C37 41.6 41 39 44.4 33L43 34C40 37.6 36 39.6 32 39.6C28 39.6 24 37.6 21 34Z'),
  line('skyLight', 1, 'M13.4 24.6C18.4 33.4 24 37 32 37C40 37 45.6 33.4 50.6 24.6'),
  line('skyDark', 0.8, 'M22 41.6L24 45M28 45.4L28.8 49M36 45.4L35.4 49M18 34L19.4 38'),
  // Coperta di lana, a scacchi
  fill('void', 'M35 35.6L38 26.6L46 25L49.4 29L46.6 38L47 53.4L36.4 54L35 44Z'),
  fill('leafMid', 'M36.4 36L39 27.8L45.6 26.4L47.8 29.2L45.2 38L45.6 51L37.6 51.4L36.4 44Z'),
  fill('leaf', 'M36.4 36L39 27.8L45.6 26.4L46.4 27.4L40.4 29.4L38.8 37L39.6 51.2L37.6 51.4L36.4 44Z'),
  line('leafDark', 1, 'M41.8 28L41 37L41.6 51M44.6 28L43.4 37L43.8 51M37.6 33L46.4 32M36.6 40L45.2 39.4M37 46L45.4 45.4'),
  line('leafLight', 0.9, 'M38 52L37.8 53.2M40 52L40 53.2M42 51.8V53M44 51.8L44.2 53'),
  // Frangia del telo
  line('void', 3.2, 'M17.6 38.4L15.4 41.6M20.2 43L18.2 46.6M23.8 46.8L22.4 50.6M28 49.2L27.4 53.2M32.6 50V54'),
  line('boneLight', 1.3, 'M17.6 38.4L15.4 41.6M20.2 43L18.2 46.6M23.8 46.8L22.4 50.6M28 49.2L27.4 53.2M32.6 50V54'),
  // Lanterna sul montante
  line('void', 3, 'M55 13L50 9'),
  line('steel', 1.2, 'M56 12.6L50 9V11'),
  fill('void', 'M47 11H53L54.4 14V20.6H45.6V14Z'),
  fill('flame', box([47, 14.4, 6, 4.8])),
  fill('goldLight', 'M50 14.6L51.6 17.4L50 19.2L48.4 17.4Z'),
  fill('steelMid', 'M47.4 12H52.6L53.4 14H46.6Z'),
  // Tazza e libro caduto
  fill('void', 'M22 60.6L25 54.4L31 55.6L36.6 53.6L39.6 60.6Z'),
  fill('blood', 'M24 59.6L26 56L31 57L35.8 55L37.8 59.6Z'),
  fill('boneLight', 'M25.8 58.4L27 56.6L31 57.6V59ZM36.4 58.2L35.4 55.8L31.6 57.6V59Z'),
  line('boneDark', 0.6, 'M27.4 57.6L30 58.2M33 58L35.4 57'),
]);

const WEAVE = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => 8.6 + i * 5.2);

/** Nido: cuscini rubati a tutte le sedie di casa */
const NEST: Art = art([
  outline('M4 42L10 38L54 38L60 42L58 52L52 60L12 60L6 52Z'),
  ...cushion({ at: [16, 27], half: [9, 7.4], turn: -24, tones: ['skyDark', 'skyMid', 'sky'], trim: [
    line('skyLight', 0.9, 'M-5 -3L5 -3M-5 0L5 0M-5 3L5 3'),
  ] }),
  ...cushion({ at: [48, 27], half: [9, 7.4], turn: 22, tones: ['leafDark', 'leafMid', 'leaf'], trim: [
    fill('leafLight', gon(-4, -2, 1) + gon(0, 2, 1) + gon(4, -2, 1) + gon(-5, 4, 1) + gon(5, 4, 1)),
  ] }),
  ...cushion({ at: [32, 20], half: [11, 8.6], turn: 3, tones: ['bloodMid', 'blood', 'bloodLight'], trim: [
    line('goldMid', 0.9, 'M-10 -8L10 8M10 -8L-10 8'),
    fill('gold', gon(0, 0, 1.8)),
    fill('goldLight', gon(-0.5, -0.5, 0.8)),
  ] }),
  // Conca con la coperta di pelo
  fill('void', 'M9 40L14 33L24 30L40 30L50 33L55 40L48 48H16Z'),
  fill('boneDark', 'M11 40L15.6 34.4L24.6 31.6H39.4L48.4 34.4L53 40L46 47H18Z'),
  fill('bone', 'M14 41L19 36.4L27 34H37L45 36.4L50 41L44 47H20Z'),
  fill('boneLight', 'M14 41L19 36.4L27 34H36L26 37L20 42Z'),
  line('boneDark', 0.8, 'M24 38L25 39.6L26 38M31 36.4L32 38L33 36.4M38 39L39 40.6L40 39M30 41L31 42.6L32 41M20.6 41.6L21.6 43'),
  // Cesto di vimini
  fill('woodMid', 'M5 43L11 45L32 47L53 45L59 43L57 52L51.4 59.6H12.6L7 52Z'),
  fill('wood', WEAVE.map((x, i) => box([x, i % 2 ? 48.4 : 51.6, 4.2, 2.4], [x + (31 - x) * 0.1, i % 2 ? 54.6 : 57.2, 4, 2])).join('')),
  fill('woodLight', WEAVE.slice(0, 6).map((x, i) => box([x, i % 2 ? 48.4 : 51.6, 4.2, 0.8], [x + (31 - x) * 0.1, i % 2 ? 54.6 : 57.2, 4, 0.7])).join('')),
  line('woodDark', 0.8, 'M12.8 47V59M18 47.4V59M23.2 48V59M28.4 48V59M33.6 48V59M38.8 48V59M44 47.4V59M49.2 47V59'),
  // Cuscini davanti
  ...cushion({ at: [14.6, 45], half: [8.6, 6], turn: 12, tones: ['flameDark', 'flame', 'flameLight'], trim: [
    fill('manaMid', 'M1 -2L5.4 -1.4L5 2.6L0.6 2Z'),
    line('boneLight', 0.7, 'M0 -0.6L1.8 -0.4M2.6 -2.8L2.6 -1M6.2 0.6L4.4 0.4M2.6 3.2L2.8 1.6'),
  ] }),
  ...cushion({ at: [49.6, 45], half: [8.4, 6], turn: -13, tones: ['manaDark', 'manaMid', 'mana'], trim: [
    fill('goldLight', 'M-1 -3.4L2.4 -2.4L3.8 0.4L2 3L-1.4 3.4L1 1.4L1 -1.4Z'),
    fill('white', star(-4, 0, 1.6, 0.5) + star(-2.6, 3, 1, 0.4)),
  ] }),
  ...cushion({ at: [32, 47.4], half: [8.4, 5.4], turn: -2, tones: ['goldMid', 'gold', 'goldLight'], trim: [
    line('goldDark', 0.8, 'M-7 -4L-7 4M7 -4L7 4'),
    // Un'impronta di zampa: chi ci dorme ha firmato
    fill('woodMid', gon(0, 1.4, 2) + gon(-2.6, -1, 0.9) + gon(0, -2.2, 0.9) + gon(2.6, -1, 0.9)),
  ] }),
  // Nappe
  line('void', 3.4, 'M6.4 36.6L4.6 40M23 53L22.6 56.4M41 52.4L41.8 55.8'),
  line('gold', 1.6, 'M6.4 36.6L4.6 40M23 53L22.6 56.4M41 52.4L41.8 55.8'),
  // Piuma scappata da una cucitura
  ...place([
    fill('void', 'M0 6L-3 1L-3.4 -5L0 -10L3.6 -5L3 1Z'),
    fill('white', 'M0 2.6L-1.8 0L-2 -4.6L0 -8L2.2 -4.6L1.8 0Z'),
    fill('steelLight', 'M0 -8L2.2 -4.6L1.8 0L0 2.6Z'),
    line('steel', 0.7, 'M0 5L0 -6M0 -1L-1.6 -2.6M0 -3L1.6 -4.6'),
  ], { x: 56, y: 37, turn: 28 }),
]);

export const BED_ART = { 'decor:canopy': CANOPY, 'decor:hammock': HAMMOCK, 'decor:nest': NEST };
