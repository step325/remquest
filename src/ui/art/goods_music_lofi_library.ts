/** Copertina lo-fi: la biblioteca a mezzanotte, con gli scaffali pieni. */

import type { Art, ColorName, Shape } from './art';
import { box, cover, fill, gon, line, outline, ticks } from './goods_music_kit';

type Book = readonly [width: number, height: number, color: ColorName];

/** Una fila di libri in piedi: un tracciato per colore, e i dorsi rigati tutti insieme */
function row(left: number, floor: number, books: readonly Book[]): Shape[] {
  const byColor = new Map<ColorName, string>();
  let [x, light, bands] = [left, '', ''];
  for (const [w, h, color] of books) {
    byColor.set(color, (byColor.get(color) ?? '') + box([x, floor - h, w - 0.7, h]));
    light += `M${x + 0.5} ${floor - h + 0.6}V${floor - 0.6}`;
    if (w > 3) bands += `M${x + 0.8} ${floor - h + 2.4}H${x + w - 1.4}M${x + 0.8} ${floor - 2}H${x + w - 1.4}`;
    x += w;
  }
  return [
    ...[...byColor].map(([color, d]) => fill(d, color)),
    { ...line(light, 'white', 0.7), opacity: 0.35 },
    line(bands, 'gold', 0.8),
  ];
}

const CASE = 'M6 59V17L8 13Q14 4 25 4Q36 4 42 13L44 17V59Z';
const LADDER = 'M47 35L52.4 59.4M53 33.4L59.4 59.4';

/** Biblioteca a mezzanotte: fra gli scaffali qualcuno e' rimasto dentro */
export const ART_LIBRARY: Art = cover({ x: 46.6, y: 20, label: ['manaDark', 'manaMid', 'manaLight'] }, [
  outline(CASE),
  fill(CASE, 'woodMid'),
  fill('M6 59V17L8 13Q14 4 25 4L25 6.6Q15 7 10 15V59Z', 'wood'),
  fill('M44 59V17L42 13Q36 4 25 4V6.6Q35 7 40 15V59Z', 'woodDark'),
  line('M7 58V17.4Q12 5.4 24 5', 'woodLight', 1.1),
  // Orologio nel timpano, a mezzanotte
  fill('M11 18Q15 8 25 8Q35 8 39 18Z', 'night'),
  line('M14 15H14.1M36 15.4H36.1M17.4 11.6H17.5M33 11.4H33.1', 'gold', 1.1),
  fill(gon(25, 14, 6.4, 12), 'void'),
  fill(gon(25, 14, 5.4, 12), 'goldMid'),
  fill(gon(25, 14, 4.4, 12), 'boneLight'),
  line(ticks(25, 14, 3.4, 3.8, 4), 'boneDark', 0.8),
  line('M25 14V10.8M25.4 14V11.8', 'void', 1.2),
  // Vani
  fill(box([10, 20, 30, 10.6], [10, 33, 30, 10.6], [10, 46, 30, 10]), 'void'),
  ...row(10.6, 30.4, [[3.6, 9, 'blood'], [2.8, 7.6, 'boneLight'], [3.8, 8.6, 'skyMid'], [2.6, 9.2, 'leafMid']]),
  ...row(30, 30.4, [[3, 8, 'manaMid'], [3.8, 9, 'goldMid'], [2.8, 7, 'blood']]),
  ...row(10.6, 43.4, [[2.8, 8, 'goldMid'], [3.6, 9.2, 'manaMid'], [2.6, 7.4, 'blood']]),
  ...row(32.6, 43.4, [[3.6, 8.8, 'leafMid'], [3.4, 7.6, 'boneLight']]),
  ...row(18.6, 55.8, [[3.8, 8.6, 'blood'], [3, 7.4, 'sky'], [3.6, 9, 'leafMid'], [2.8, 8, 'boneLight'], [3.8, 8.4, 'manaMid']]),
  // Il libro caduto di lato e la candela
  fill('M23.6 30.4L26.6 22L28.8 22.8L26 30.4Z', 'flame'),
  fill('M12 50.6H16V55.8H12Z', 'boneLight'),
  fill('M14.4 50.6H16V55.8H14.4Z', 'boneDark'),
  fill('M14 45.4Q16.2 48.4 14 50.4Q11.8 48.4 14 45.4Z', 'gold'),
  // Gli occhi di chi e' rimasto dentro
  fill('M22 38.6L24.6 36.8L26 39.4L24 40.8ZM31.4 38.6L28.8 36.8L27.4 39.4L29.4 40.8Z', 'goldLight'),
  line('M24.4 38.2V39.8M29 38.2V39.8', 'void', 1),
  // Ripiani
  fill(box([8, 30.4, 34, 2.8], [8, 43.4, 34, 2.8], [7, 56, 36, 3]), 'wood'),
  line('M8.6 31H40M8.6 44H40M7.6 56.6H41', 'woodLight', 0.9),
  line('M9 33.6H41M9 46.6H41', 'woodDark', 1),
  // Scala a pioli, corta: piu' alta coprirebbe l'etichetta del disco
  line(`${LADDER}M48 39.4H54.6M49.4 46H56.2M51 52.6H57.8`, 'void', 4),
  line('M48 39.4H54.6M49.4 46H56.2M51 52.6H57.8', 'wood', 1.8),
  line(LADDER, 'woodLight', 2),
  line('M54 35.4L59.8 58.6', 'woodMid', 0.9),
]);
