/** Rifugio: la casetta nel bosco, col lume acceso. Il nome del file dice la scheda. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

export const REFUGE_TAB: Art = art([
  outline('M41 18V6H51V26L61 35L57 40H55V60H9V40H7L3 35L32 7Z'),
  // Fumo
  fill('M44 4L47 1.6L51 3L50 5.6H45Z', 'steelLight'),
  // Comignolo di pietra
  fill('M42 7H50V28H42Z', 'steel'),
  fill('M47 9H50V28H47Z', 'steelMid'),
  fill('M41 6H51V9H41Z', 'steelLight'),
  line('M42 13H50M42 18H50M46 9V13M45 13V18', 'steelDark', 1),
  // Muro di tronchi
  fill('M10 36L32 14L54 36V60H10Z', 'wood'),
  fill('M32 14L54 36V60H42V28Z', 'woodMid'),
  line('M12 41H52M11 46.6H53M11 52H53', 'woodDark', 1.4),
  line('M11 38H24M11 43.4H16M11 49H16', 'woodLight', 1.2),
  // Tetto
  fill('M32 7L61 35L57 40L32 16L7 40L3 35Z', 'blood'),
  fill('M32 7L61 35L57 40L32 16Z', 'bloodMid'),
  line('M5 35L32 9L36 12.6', 'bloodLight', 1.8),
  line('M24 16L28 20M17 22.6L21 26.6M10.4 29L14.6 33M40 16L36 20M47 22.6L43 26.6M53.6 29L49.4 33', 'bloodDark', 1.5),
  // Oblo' del solaio
  fill(disc(32, 26, 4.8), 'void'),
  fill(disc(32, 26, 3.2), 'gold'),
  line('M32 23V29M29 26H35', 'woodDark', 1),
  // Porta
  fill('M17 60V43L20 39H26L29 43V60Z', 'void'),
  fill('M19 60V43.6L21 41H25L27 43.6V60Z', 'leafMid'),
  fill('M19 60V43.6L21 41H22.6V60Z', 'leaf'),
  fill(disc(25.4, 51.4, 1.3), 'gold'),
  // Finestra accesa e fioriera
  fill('M34 38H51V52H34Z', 'void'),
  fill('M36 40H49V50H36Z', 'gold'),
  fill('M36 40H43V44L36 48Z', 'goldLight'),
  line('M42.5 40V50M36 45H49', 'woodDark', 1.4),
  fill('M33 51H52V55H33Z', 'woodLight'),
  line('M36 50.4V50.6M40.6 50.4V50.6M45 50.4V50.6M49 50.4V50.6', 'bloodLight', 2.6),
  // Prato
  fill('M7 60L11 56.6L15 58L18 60ZM29 60L35 57L42 58L49 56.4L57 60Z', 'leafMid'),
]);
