/** Tappeti, visti in prospettiva: vivono tutti fra y=40 e y=62. */

import { type Art, art } from './art';
import { both, fill, gon, line, outline, place, star, studs, ticks, wedge } from './decor_kit';

const PELT =
  'M20 42L27 43L32 42.4L37 43L44 42L52 40.6L58 42L58.6 45L52 47L50.4 49L55 51.6L62 53L62.4 57L56 59L47 56.6L42 57.6L22 57.6L17 56.6L8 59L1.6 57L2 53L9 51.6L13.6 49L12 47L5.4 45L6 42L12 40.6Z';
const HEAD = 'M23 49.4L27 47.4L37 47.4L41 49.4L43 53L42.4 57.4L38 60.6L32 61.4L26 60.6L21.6 57.4L21 53Z';

/** Finto orso: cerniera sul dorso, bottone per occhio, etichetta in vista */
const BEAR: Art = art(place([
  outline(PELT, HEAD, both('M19 47.6L23 45.4L27 47.4L23 52L19.4 51Z')),
  fill('woodMid', PELT),
  fill('wood', 'M20 42L27 43L32 42.4L37 43L44 42L52 40.6L55 41.4L46 45L47 49L42 54L22 54L16 50L17 46L6 43.4L6 42L12 40.6Z'),
  fill('woodLight', 'M20 42L27 43L32 42.4L37 43L44 42L52 40.6L44 43.6L32 44.2L20 43.6L12 42L7 43L6 42L12 40.6Z'),
  fill('woodDark', 'M8 59L1.6 57L1.8 55.4L8.4 57L17 54.6L22 55.6L42 55.6L47 54.6L55.6 57L62.2 55.4L62.4 57L56 59L47 56.6L42 57.6L22 57.6L17 56.6Z'),
  // Ciuffi di pelo
  line('woodDark', 0.8, 'M17 48L18 49.6L19 48.2M14 52L15.2 53.4L16 52M9.6 53.6L10.8 54.8L11.6 53.4M46 48L47 49.6L48 48.2M48 52L49 53.4L50 52M53 53.6L54 54.8L55 53.4M11 43.4L12 44.6L13 43.6M51 43.4L52 44.6L53 43.6'),
  line('woodLight', 0.8, 'M22 45.4L23 46.4L24 45.4M39.6 45.4L40.6 46.4L41.6 45.4M12.4 50.8L13.4 51.6L14.4 50.6M50 50.8L51 51.6L52 50.6M18 44.6L19 45.6'),
  // Toppa a quadri sul fianco
  fill('void', 'M45 50L51.4 50.4L52.6 55.4L45.4 55Z'),
  fill('blood', 'M46 50.8L50.6 51.2L51.4 54.6L46.2 54.2Z'),
  line('bloodLight', 0.7, 'M47.6 51L47.6 54.2M49.4 51.2L49.8 54.4M46.2 52.6L51 52.6'),
  line('boneLight', 0.7, 'M44.4 51.4L46 51.4M44.6 53.6L46.2 53.6M51 52L52.4 51.8M48 49.8L48 51'),
  // Artigli di feltro
  fill('void', both('M1.8 53.2L5.4 52.6L6 57.6L2 57.4ZM6 41.6L9.6 41L9 45.8L5.8 45.4Z')),
  fill('boneLight', both('M0.8 53L4 53.4L4 54.4L1 54.4ZM0.8 55L4 55L4 56L1 56.4ZM1.6 57L4.6 56.6L5 57.6L2.6 58.2ZM5 42L8 42L7.8 43L5 43.2ZM5 44L7.8 43.8L8.2 45L6 45.4Z')),
  // Cerniera sul dorso: ecco perche' «finto»
  line('void', 2.6, 'M32 43.4L32 48'),
  line('steelLight', 1.6, 'M32 43.4L32 48'),
  line('steelDark', 0.6, 'M31 44.2L33 44.2M31 45.2L33 45.2M31 46.2L33 46.2'),
  // Testa
  line('void', 2.6, HEAD + both('M19 47.6L23 45.4L27 47.4L23 52L19.4 51Z')),
  fill('woodMid', both('M19 47.6L23 45.4L27 47.4L23 52L19.4 51Z')),
  fill('flameLight', both('M20.8 48.4L23 47L25 48L22.8 50.4L21 50Z')),
  fill('woodMid', HEAD),
  fill('wood', 'M23 49.4L27 47.4L37 47.4L41 49.4L42 52L38 56L30 58L24 58.6L21.6 57.4L21 53Z'),
  fill('woodLight', 'M23 49.4L27 47.4L37 47.4L39.6 48.8L28 49.4L23.6 52L22 56L21 53Z'),
  line('woodDark', 0.8, 'M30.6 49L31.6 50.6M33.4 49L32.4 50.6M39 57L40.4 55.6M37.6 58.8L39.6 57.6M24 57L23 55.8'),
  // Muso, naso cucito, lingua
  fill('void', 'M27 55L30 53.2L34 53.2L37 55L37.4 58L34.6 60.6L29.4 60.6L26.6 58Z'),
  fill('bone', 'M27.8 55.4L30.2 54L33.8 54L36.2 55.4L36.4 57.8L34.2 59.8L29.8 59.8L27.6 57.8Z'),
  fill('boneLight', 'M27.8 55.4L30.2 54L33.8 54L30 55.6L28.6 58.6L27.6 57.8Z'),
  fill('void', 'M30 54L34 54L33.4 56L32 57L30.6 56Z'),
  fill('steelLight', 'M30.8 54.4L32 54.4L32 55.1L30.8 55.1Z'),
  line('void', 0.9, 'M32 56.6L32 58M29.6 57.6L30.6 58.6L32 58L33.4 58.6L34.4 57.6'),
  fill('blood', 'M31 58.6L33.4 58.6L33 61.6L31.6 61.6Z'),
  // Un occhio di vetro, l'altro e' un bottone
  fill('void', gon(26.4, 52.8, 1.9)),
  fill('white', gon(25.8, 52.2, 0.7)),
  fill('void', gon(37.6, 52.8, 2.4)),
  fill('sky', gon(37.6, 52.8, 1.7)),
  line('void', 0.6, 'M36.8 52L38.4 53.6M38.4 52L36.8 53.6'),
  // Etichetta del lavaggio
  fill('void', 'M16.4 56L21 56.6L20 62L14.8 61Z'),
  fill('white', 'M17.2 57L20 57.4L19.2 61L16 60.4Z'),
  line('blood', 0.7, 'M17.4 58.2L19 58.4M17 59.6L18.4 59.8'),
], { x: 1.6, sx: 0.95, sy: 1 }));

/** Dal tappeto steso (0..100 per 0..60) alla prospettiva della stanza */
function lay(d: string): string {
  return d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (_, u: string, v: string) => {
    const depth = Number(v) / 60;
    const near = depth / (1 + 0.32 * (1 - depth));
    const half = 20 + 7.6 * near;
    const x = 32 + ((Number(u) - 50) / 50) * half;
    return `${Math.round(x * 10) / 10} ${Math.round((41.6 + 18 * near) * 10) / 10}`;
  });
}
const frame = (i: number): string => lay(`M${i} ${i}L${100 - i} ${i}L${100 - i} ${60 - i}L${i} ${60 - i}Z`);
const FRINGE = Array.from({ length: 13 }, (_, i) => i * 5);
const lozenge = (u: number, v: number, w: number, h: number): string =>
  lay(`M${u} ${v - h}L${u + w} ${v}L${u} ${v + h}L${u - w} ${v}Z`);
const row = (v: number, w: number, h: number, us: readonly number[]): string =>
  us.map((u) => lozenge(u, v, w, h)).join('');

/** Persiano: sotto l'angolo alzato c'e' quello che cercavi da ieri */
const PERSIAN: Art = art([
  outline(frame(0)),
  line('void', 3, FRINGE.map((v) => lay(`M0 ${v}L-3 ${v + 1}`) + lay(`M100 ${v}L103 ${v + 1}`)).join('')),
  line('boneLight', 1.1, FRINGE.map((v) => lay(`M0 ${v}L-3 ${v + 1}`)).join('')),
  line('bone', 1.1, FRINGE.map((v) => lay(`M100 ${v}L103 ${v + 1}`)).join('')),
  fill('bloodMid', frame(0)),
  line('blood', 0.8, lay('M1 1L99 1')),
  // Cornici una dentro l'altra
  fill('gold', frame(4)),
  fill('night', frame(5.6)),
  line('sky', 0.7, frame(6.4)),
  fill('goldMid', row(9.6, 2.6, 2.4, [14, 22, 30, 38, 46, 54, 62, 70, 78, 86]) + row(50.4, 2.6, 2.4, [14, 22, 30, 38, 46, 54, 62, 70, 78, 86]) + [17, 25, 35, 43].map((v) => lozenge(9.6, v, 2.2, 2.8) + lozenge(90.4, v, 2.2, 2.8)).join('')),
  fill('goldLight', row(9.6, 1, 1, [14, 22, 30, 38, 46, 54, 62, 70, 78, 86]) + row(50.4, 1, 1, [14, 22, 30, 38, 46, 54, 62, 70, 78, 86])),
  fill('blood', row(9.6, 1, 1.2, [18, 26, 34, 42, 50, 58, 66, 74, 82]) + row(50.4, 1, 1.2, [18, 26, 34, 42, 50, 58, 66, 74, 82])),
  fill('gold', frame(13.4)),
  fill('bloodMid', frame(14.8)),
  fill('blood', lay('M14.8 14.8L85.2 14.8L60 30L30 45.2L14.8 45.2Z')),
  // Cantonali
  fill('skyDark', lay('M14.8 14.8L31 14.8L26 20L20 22L14.8 28ZM85.2 14.8L69 14.8L74 20L80 22L85.2 28ZM14.8 45.2L31 45.2L26 40L20 38L14.8 32ZM85.2 45.2L69 45.2L74 40L80 38L85.2 32Z')),
  line('goldLight', 0.8, lay('M31 14.8L26 20L20 22L14.8 28M69 14.8L74 20L80 22L85.2 28M31 45.2L26 40L20 38L14.8 32M69 45.2L74 40L80 38L85.2 32')),
  fill('sky', row(19, 2, 1.6, [19, 81]) + row(41, 2, 1.6, [19, 81])),
  // Tralci e fiorellini nel campo
  line('leafMid', 0.8, lay('M22 30L30 24L36 20M22 30L30 36L36 40M78 30L70 24L64 20M78 30L70 36L64 40')),
  fill('leafLight', row(25, 1.4, 1.4, [29, 71]) + row(35, 1.4, 1.4, [29, 71])),
  fill('goldLight', row(20, 1.8, 1.6, [37, 63]) + row(40, 1.8, 1.6, [37, 63]) + row(30, 1.8, 1.8, [21, 79])),
  // Medaglione
  fill('void', lozenge(50, 30, 25, 15.6)),
  fill('gold', lozenge(50, 30, 23, 14.2)),
  fill('skyDark', lozenge(50, 30, 20.4, 12.4)),
  fill('skyMid', lay('M50 17.6L70.4 30L50 23L29.6 30Z')),
  fill('goldLight', lay('M50 21L55 26L64 30L55 34L50 39L45 34L36 30L45 26Z')),
  fill('blood', lay('M50 23.6L54 27L60 30L54 33L50 36.4L46 33L40 30L46 27Z')),
  fill('boneLight', lozenge(50, 30, 4.4, 3)),
  fill('night', lozenge(50, 30, 1.8, 1.2)),
  // Dove si passa sempre, e' piu' liso
  fill('woodLight', lay('M58 46L74 44L82 52L76 58L62 57Z'), 0.22),
  fill('void', lay('M0 0L10 0L4 60L0 60Z'), 0.14),
  // Angolo rivoltato, con la chiave sotto
  fill('void', 'M42.6 60.6L60 51.4L61.6 61.6L43 61.8Z'),
  fill('woodMid', 'M49 60.4L59.4 54L60.4 60.4Z'),
  line('goldLight', 1, 'M53.4 59.2H57.2M53.4 59.2V60.2M54.6 59.2V60'),
  line('gold', 0.9, gon(58.2, 58.8, 1)),
  fill('void', 'M43 60.8L59.4 51.2L49.4 51.2Z'),
  fill('bone', 'M45.4 59L58.4 51.6L49.9 52.2Z'),
  fill('boneLight', 'M45.4 59L49.9 52.2L53 52Z'),
  line('boneDark', 0.7, 'M48.4 56.6L52 52.8M51 55.2L54.4 52.6M53.4 53.8L56.4 52.2'),
]);

const FLAT = 0.33;
const disc = (r: number): string => gon(32, 50.4, r, 20, r * FLAT);
const spot = (deg: number, r: number): [number, number] => [
  Math.round((32 + r * Math.cos((deg * Math.PI) / 180)) * 10) / 10,
  Math.round((50.4 + r * FLAT * Math.sin((deg * Math.PI) / 180)) * 10) / 10,
];
const TWELVE = Array.from({ length: 12 }, (_, i) => i * 30);

/** Tappeto delle stelle: una si e' scucita e cerca di andarsene */
const STARRUG: Art = art([
  line('void', 3.4, ticks(32, 51, 28, 30, 36, FLAT)),
  outline(disc(28.4)),
  line('goldMid', 1.2, ticks(32, 51, 28, 30, 36, FLAT)),
  fill('goldDark', gon(32, 51.4, 28.6, 24, 9.4)),
  fill('goldMid', disc(28.6)),
  fill('gold', disc(27.4)),
  fill('night', disc(26.4)),
  // Corona dello zodiaco: dodici caselle alterne
  fill('manaDark', TWELVE.filter((_, i) => i % 2 === 0).map((a) => wedge(32, 50.4, 19, 26, a, a + 30, FLAT)).join('')),
  fill('skyDark', TWELVE.filter((_, i) => i % 2 === 1).map((a) => wedge(32, 50.4, 19, 26, a, a + 30, FLAT)).join('')),
  fill('manaMid', TWELVE.filter((a) => a >= 180 && a % 60 === 0).map((a) => wedge(32, 50.4, 19, 26, a, a + 30, FLAT)).join('')),
  line('goldMid', 0.7, ticks(32, 50.4, 19, 26, 12, FLAT)),
  fill('goldLight', TWELVE.map((a) => star(...spot(a + 15, 22.6), 1.7, 0.7, a % 60 ? 4 : 5, 0.7)).join('')),
  line('gold', 1, disc(19)),
  // Cielo al centro, a due toni
  fill('night', disc(18.2)),
  fill('steelDark', gon(28, 49, 13, 16, 4)),
  // Raggi e sole
  fill('goldMid', star(24, 50.6, 9, 4.6, 12, 0.42)),
  fill('gold', gon(24, 50.6, 5, 12, 2.1)),
  fill('goldLight', gon(23, 50.1, 2.8, 10, 1.1)),
  line('goldDark', 0.7, 'M22.4 50.4L23 50.2M25.4 50.4L26 50.2M23 51.6L24.4 52L25.6 51.5'),
  // Luna che gli gira intorno
  fill('void', 'M38 46.6L43.4 47.6L46 50.2L43.6 53L38 54.2L41.4 51.6L41.6 49Z'),
  fill('steelLight', 'M39.8 47.4L43 48.2L45 50.2L42.8 52.6L40.4 53.2L42.4 51.4L42.4 49.2Z'),
  fill('white', 'M39.8 47.4L43 48.2L45 50.2L43.6 49.8Z'),
  // Costellazione ricamata
  line('sky', 0.6, 'M30.6 46.6L34.4 47.4L35.6 50.4L33 52.6L36 54.6'),
  fill('white', gon(30.6, 46.6, 0.8, 6) + gon(34.4, 47.4, 0.7, 6) + gon(35.6, 50.4, 0.9, 6) + gon(33, 52.6, 0.7, 6) + gon(36, 54.6, 0.8, 6)),
  fill('skyLight', studs(32, 50.4, 16.2, 9, 0.5, FLAT, 12)),
  // Cucitura d'oro e filo di luce sul bordo lontano
  line('goldLight', 0.9, 'M5 47L12 44L22 42L32 41.4'),
  line('goldDark', 0.8, 'M59.4 52L54 56L44 59'),
  // Rammendo
  line('bloodLight', 0.8, 'M12 54.6L14 55.8M13.6 53.8L15.4 55M11.4 56L15.6 54.2'),
  // La stella scucita, col filo che ancora la tiene
  line('gold', 0.8, 'M47 55.6C50 55 50 58 53 57.6'),
  fill('void', star(55.6, 56.4, 6, 3.2, 5, 0.92)),
  fill('gold', star(55.6, 56.4, 4.2, 1.9, 5, 0.92)),
  fill('goldLight', 'M55.6 52.6L54.4 55L51.8 55.2L55.4 56.4Z'),
]);

export const RUG_ART = { 'decor:bearrug': BEAR, 'decor:persian': PERSIAN, 'decor:starrug': STARRUG };
