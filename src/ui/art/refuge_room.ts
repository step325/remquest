/**
 * La stanza del Rifugio, 380x232: tutto quello che non si cambia.
 *
 * Il muro finisce a y=140. Gli arredi e il compagno si appoggiano sopra, nei
 * punti di src/ui/refuge_layout.ts: chi sposta un muro sposta anche quelli.
 */

import type { Shape } from './art';
import { planks, stones } from './refuge_masonry';
import { fill, line, outline } from './props_base';

const WALL_STONE = {
  tones: ['steelDark', 'night', 'steelDark'],
  joint: 'void',
  light: 'steelMid',
  shade: 'void',
} as const;

const BACK: readonly Shape[] = [
  ...stones({ box: [0, 0, 380, 140], row: 13, wide: [17, 34], seed: 7, ...WALL_STONE }),
  // Qualche pietra di un'altra cava, e il muschio dove l'umido vince
  fill('M61 42L63 40H80L82 42V49L80 51H63L61 49ZM312 119L314 117H331L333 119V126L331 128H314L312 126ZM214 28L216 26H229L231 28V36L229 38H216L214 36Z', 'steelMid', 0.7),
  fill('M8 126L14 122L20 125L27 123L30 129L25 134H8ZM352 124L359 121L366 125L372 122V134H350Z', 'leafDark'),
  fill('M9 127L14 124L18 127L14 130ZM355 126L359 123L363 127L359 129Z', 'leafMid'),
  line('M12 132V136M20 131V137M357 131V137M367 130V135', 'leafDark', 1.4),
];

/** Travi: il soffitto, i montanti, le saette agli angoli */
const TIMBER: readonly Shape[] = [
  fill('M0 0H380V15H0ZM0 0H11V140H0ZM369 0H380V140H369Z', 'void'),
  fill('M9 15L31 15L11 37ZM371 15L349 15L369 37Z', 'void'),
  fill('M11 14L27.6 14L11 31ZM369 14L352.4 14L369 31Z', 'woodMid'),
  line('M12 28L25 15.4M368 28L355 15.4', 'woodLight', 1),
  fill('M0 12H9.6V140H0ZM370.4 12H380V140H370.4Z', 'woodMid'),
  fill('M0 12H3V140H0ZM370.4 12H373.4V140H370.4Z', 'wood'),
  line('M5.4 26V52M7.4 60V84M5 92V126M375.6 24V60M377.6 70V96M375.4 104V130', 'woodDark', 1),
  fill('M0 0H380V12H0Z', 'wood'),
  fill('M0 0H380V2.4H0Z', 'woodLight'),
  fill('M0 9H380V12H0Z', 'woodDark'),
  line('M14 5.4H52M66 7H98M112 4.8H150M170 6.8H204M222 5H262M282 7H312M328 5.2H362', 'woodMid', 1.1),
  line('M90 3.6L96 5.4L92 7.4M246 7.8L252 6.4M330 8L336 6.8', 'woodDark', 1),
  // Teste dei travetti
  ...[46, 118, 262, 334].flatMap((x) => [
    fill(`M${x - 8} 0H${x + 8}V18H${x - 8}Z`, 'void'),
    fill(`M${x - 6.4} 0H${x + 6.4}V16.4H${x - 6.4}Z`, 'wood'),
    fill(`M${x - 6.4} 0H${x - 3.6}V16.4H${x - 6.4}ZM${x - 6.4} 0H${x + 6.4}V2.4H${x - 6.4}Z`, 'woodLight'),
    fill(`M${x + 3.6} 2.4H${x + 6.4}V16.4H${x + 3.6}ZM${x - 6.4} 14.4H${x + 6.4}V16.4H${x - 6.4}Z`, 'woodDark'),
    line(`M${x - 1.6} 6.4A2.4 2.4 0 1 1 ${x - 1.5} 6.5M${x} 8V8.2`, 'woodDark', 0.9),
  ]),
  // Ragnatela nell'angolo, abitata
  line('M11 37L30 15M11 27L38 15M11 48L22 15M13 34Q18 30 17 22Q24 22 27 16M12 42Q24 36 22 25Q32 25 35 17', 'steelLight', 0.6),
  line('M35 17V27', 'steelLight', 0.6),
  fill('M33.4 27L35 25.4L36.8 27L36.4 29.6L35 30.6L33.6 29.6Z', 'void'),
];

/** Lo zoccolo e il buco del topo, che di notte guarda */
const SKIRTING: readonly Shape[] = [
  fill('M0 133H380V141H0Z', 'void'),
  fill('M0 134.4H380V140H0Z', 'woodMid'),
  fill('M0 134.4H380V135.8H0Z', 'woodLight'),
  line('M18 138H44M70 137.6H92M236 138H254M268 137.8H300M330 138H360', 'woodDark', 1),
  fill('M232 141V134Q232 128 238 128T244 134V141Z', 'void'),
  line('M236.4 136V136.2M239.8 136V136.2', 'gold', 1.4),
];

const FLOOR: readonly Shape[] = [
  ...planks({ top: 140, bottom: 232, width: 380, vanish: [190, -70], plank: 34 }),
  fill('M0 140H380V146H0Z', 'void', 0.42),
  fill('M0 140H380V151H0Z', 'void', 0.2),
  // L'asse rattoppata e qualche briciola di vita
  outline('M104 206L122 205L121 215L102 216Z', 1.6),
  fill('M104 206L122 205L121 215L102 216Z', 'woodLight'),
  line('M107 209.4L118 208.8M106 212.6L112 212.2', 'wood', 1),
  line('M105.4 208V208.2M119.6 207.4V207.6M104.4 214V214.2M118.6 213.2V213.4', 'void', 1.6),
  line('M262 214L266 212.6M271 222L273.4 224M112 224L115 222.6', 'goldMid', 1.2),
];

export const ROOM_SHAPES: readonly Shape[] = [...BACK, ...SKIRTING, ...FLOOR, ...TIMBER];
