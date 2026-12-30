/** Dentro la torre dell'orologio: il quadrante alle spalle, gli ingranaggi ai lati. */

import type { ReactNode } from 'react';
import { createElement } from 'react';
import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { BIG, MID, SMALL, type Wheel, glint, wheel } from './scenes_b_gears';
import { box, courses, disc, everywhere, fill, gear, line, moving, specks, spokes, stamp } from './scenes_b_kit';

/** Trave con venature, chiodi e bordo in luce */
const beam = (x: number, y: number, w: number, h: number): Shape[] => [
  fill('void', box(x - 1.4, y - 1.4, w + 2.8, h + 2.8)),
  fill('woodMid', box(x, y, w, h)),
  fill('woodDark', w > h ? box(x, y + h * 0.62, w, h * 0.38) : box(x + w * 0.62, y, w * 0.38, h)),
  line('wood', 1, w > h ? `M${x} ${y + 0.8}H${x + w}` : `M${x + 0.8} ${y}V${y + h}`),
  line('woodDark', 0.8, w > h
    ? `M${x + 6} ${y + 3}h${w * 0.3}M${x + w * 0.5} ${y + 4}h${w * 0.36}`
    : `M${x + 3} ${y + 8}v${h * 0.3}M${x + 4.6} ${y + h * 0.5}v${h * 0.34}`),
];

const bell: Shape[] = [
  line('void', 5, 'M344 22V34'), line('steel', 2.4, 'M344 22V34'),
  fill('void', 'M338 32H350L356 40L359 62L366 74V79H322V74L329 62L332 40Z'),
  fill('goldDark', 'M339 34H349L354 41L357 63L364 75V77H324V75L331 63L334 41Z'),
  fill('goldMid', 'M339 34H346L348 41L349 63L352 75V77H324V75L331 63L334 41Z'),
  fill('gold', 'M339 35H342L339 42L337 63L332 74H327L332.6 63L335.6 42Z'),
  line('goldDark', 1.2, 'M332 58H356M331 61.4H357M335 42H353'),
  line('void', 1, 'M348 77L346 71L349 67L347 62'),
  fill('goldDark', stamp('m0 0l2 -3l2 3l-2 3z', [336, 50], [342, 50], [348, 50])),
  fill('void', disc(343, 82, 4)), fill('steelMid', disc(343, 81.6, 2.8)), fill('steelLight', box(341.4, 80, 1.4, 1.4)),
  line('woodDark', 2.6, 'M366 24V112'), line('woodLight', 1, 'M365.6 24V112'), line('woodDark', 0.8, 'M364.6 30l2.6 2M364.6 40l2.6 2M364.6 50l2.6 2M364.6 60l2.6 2M364.6 70l2.6 2M364.6 80l2.6 2M364.6 90l2.6 2M364.6 100l2.6 2'),
  fill('blood', 'M362 112H370L371 121L366 118.6L361 121Z'),
];

const weights: Shape[] = [
  line('void', 2.4, 'M300 22V74M312 22V92'),
  line('steel', 1, 'M300 22v2M300 26v2M300 30v2M300 34v2M300 38v2M300 42v2M300 46v2M300 50v2M300 54v2M300 58v2M300 62v2M300 66v2M300 70v2M312 24v2M312 28v2M312 32v2M312 36v2M312 40v2M312 44v2M312 48v2M312 52v2M312 56v2M312 60v2M312 64v2M312 68v2M312 72v2M312 76v2M312 80v2M312 84v2M312 88v2'),
  fill('void', 'M294 74H306V104H294ZM306 92H318V122H306Z'),
  fill('steelMid', 'M295.4 75.4H304.6V102.6H295.4ZM307.4 93.4H316.6V120.6H307.4Z'),
  fill('steel', 'M295.4 75.4H298V102.6H295.4ZM307.4 93.4H310V120.6H307.4Z'),
  line('steelDark', 1, 'M295 80H305M295 98H305M307 98H317M307 116H317'),
  fill('goldMid', 'M298 86h5v6h-5zM310 104h5v6h-5z'),
];

/** Il gufo sulla trave: abita li' da prima dell'orologio */
const owl: Shape[] = [
  fill('void', 'M274 22L272 12L273 4L277 6H283L287 4L288 12L286 22Z'),
  fill('woodMid', 'M275.4 21L273.6 12L274.4 6.4L277 7.6H283L285.6 6.4L286.4 12L284.6 21Z'),
  fill('boneDark', 'M277 14H283L282 21H278Z'),
  line('woodDark', 0.8, 'M278 16h4M278.4 18h3.2'),
  fill('gold', box(275.6, 9, 3.4, 3.4) + box(281, 9, 3.4, 3.4)), fill('void', box(277, 10, 1.4, 1.6) + box(281.8, 10, 1.4, 1.6)),
  fill('flame', 'M279 12.4H281L280 14.6Z'),
];

const clutter: Shape[] = [
  // Cassa degli attrezzi, oliatore, un ingranaggio smontato, il topo
  fill('void', 'M314 130H346V148H314Z'), fill('bloodMid', box(315.4, 135, 29.2, 11.6)), fill('blood', box(315.4, 131.4, 29.2, 3.4)),
  line('bloodDark', 1, 'M316 139H344M330 131.4V146'), fill('goldMid', box(327.6, 134, 5, 4)), line('steel', 1.6, 'M322 131V126H338V131'),
  line('void', 4, 'M340 131L349 119'), line('steelLight', 2, 'M340 131L348 120.6M346 118.6l1 3l3.4 .4'),
  fill('void', 'M282 150L283 141H288L290 136L300 131.6L290.6 139L293 141H295L296 150Z'),
  fill('leafDark', 'M283.4 148.8L284.2 142.2H293.8L294.6 148.8Z'), fill('leafMid', 'M283.4 148.8L284.2 142.2H287V148.8Z'), line('steel', 1, 'M289 141L291 136.8L298 133'),
  fill('void', gear(232, 150, 8, 10, 3.2) + disc(232, 150, 3, true)), fill('goldDark', gear(232, 149.4, 7, 10, 2.8) + disc(232, 149.4, 3.4, true)), line('gold', 1, 'M226 147A7 7 0 0 1 233 143.4'),
  fill('void', gear(184, 154, 5.6, 8, 2.6)), fill('steelMid', gear(184, 153.6, 4.8, 8, 2.2)), fill('void', disc(184, 153.6, 1.8)),
  fill('void', 'M254 156L256 151L261 148.6L264 146.6L267 148.4L270.6 153L268 156Z'), fill('steel', 'M255.6 155L257.4 151.8L261.6 150L267 150L269 153.4L267.4 155Z'),
  fill('bloodLight', disc(263.6, 149, 1.4)), fill('void', box(267, 151.4, 1.2, 1.2)), line('bloodLight', 0.8, 'M255 155Q249 156 246 152'),
  // Lanterna appesa alla trave
  line('void', 1.6, 'M142 22V40'),
  fill('void', 'M137 42L142 38L147 42L148.4 56H135.6Z'), fill('flame', 'M138 44H146L146.6 54H137.4Z'), fill('goldLight', 'M140.4 46.6H143.6V53H140.4Z'), line('steelMid', 1, 'M137 43.4H147M136.8 55H147.2'),
];

const floor: Shape[] = [
  fill('void', 'M0 138H400V160H0Z'),
  fill('woodDark', 'M0 139.6H400V160H0Z'),
  fill('woodMid', 'M130 139.6H400V145H130ZM150 146.4H290V152H150ZM300 146.4H400V152H300ZM120 153.4H210V160H120ZM224 153.4H400V160H224Z', 0.8),
  line('void', 1.2, 'M0 145.6H400M0 152.6H400M44 139V145.6M96 139V145.6M150 139V145.6M212 139V145.6M276 139V145.6M338 139V145.6M20 145.6V152.6M72 145.6V152.6M122 145.6V152.6M180 145.6V152.6M246 145.6V152.6M302 145.6V152.6M366 145.6V152.6M50 152.6V160M104 152.6V160M160 152.6V160M216 152.6V160M290 152.6V160M350 152.6V160'),
  line('woodMid', 0.8, 'M4 140.4H42M48 140.4H94M100 140.4H128M24 147H70M76 147H118M4 154H48M54 154H100', 0.8),
  line('wood', 0.8, 'M154 140.4H210M216 140.4H274M280 140.4H336M342 140.4H398M184 147H244M250 147H300M306 147H364M164 154H214M220 154H288M294 154H348M354 154H398'),
  line('woodDark', 0.8, 'M160 143h22M226 142.6h30M290 143h18M350 142.6h26M194 150h26M258 149.6h20M316 150h30M170 157h20M236 157.4h26M304 157h24M364 157.6h20', 0.9),
  fill('void', specks(61, 30, [6, 140, 396, 158], 1, 1.3), 0.7),
];

const tile: Shape[] = [
  fill('woodDark', 'M0 0H400V160H0Z'),
  fill('void', 'M0 0H400V160H0Z', 0.45),
  line('void', 1.3, courses([0, 14, 400, 138], 9, 20), 0.55),
  fill('woodMid', stamp('m0 0h18v7h-18z', [161, 24], [231, 24], [141, 60], [281, 42], [331, 96], [381, 60], [371, 114], [291, 114], [241, 132, 1, 0.7], [381, 24], [151, 87]), 0.4),
  // Lontani: ruote di ferro nel buio
  fill('night', gear(300, 60, 40, 30, 5) + disc(300, 60, 30, true) + gear(140, 78, 26, 20, 4) + disc(140, 78, 19, true) + gear(372, 108, 24, 18, 4) + disc(372, 108, 17, true)),
  line('night', 4, spokes(300, 60, 0, 31, 6) + spokes(140, 78, 0, 20, 5) + spokes(372, 108, 0, 18, 5)),
  line('steelDark', 1, disc(300, 60, 37) + disc(140, 78, 23.6) + disc(372, 108, 21.6), 0.9),
  ...beam(126, 22, 7, 118), ...beam(284, 22, 8, 118), ...beam(384, 22, 8, 118),
  line('void', 6.4, 'M134 46L156 24M282 46L262 24M294 46L314 24M382 46L364 24'),
  line('woodMid', 4, 'M134 46L156 24M282 46L262 24M294 46L314 24M382 46L364 24'),
  ...beam(100, 13, 298.6, 8),
  fill('steelMid', box(126, 13, 7, 8) + box(284, 13, 8, 8) + box(384, 13, 8, 8)), fill('steelLight', box(128.4, 14.4, 1.6, 1.6) + box(287, 14.4, 1.6, 1.6) + box(387, 14.4, 1.6, 1.6)),
  // Supporti delle ruote
  line('void', 6, 'M206 70V138M261.5 93V138M168.7 109V138'), line('steelMid', 3.4, 'M206 70V138M261.5 93V138M168.7 109V138'), line('steel', 0.9, 'M205 70V138M260.6 93V138M167.8 109V138'),
  fill('void', 'M196 138V133H216V138ZM253 138V133H270V138ZM160 138V133H175V138Z'),
  line('steelLight', 0.6, 'M385 24Q396 26 397 40M386 28Q391 30 392 38M393 22L385 34', 0.5),
  ...weights, ...bell, ...owl, ...floor, ...clutter,
];

const CY = 72;
const R = 56;
const LETTER: Readonly<Record<string, readonly [width: number, piece: string]>> = {
  I: [2.6, 'm0 0v9'], V: [5, 'm-2 0l2 9l2 -9'], X: [5, 'm-2 0l4 9m0 -9l-4 9'],
};
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** I numeri si leggono al contrario: il quadrante guarda la piazza, e noi siamo dietro */
const hours = ROMAN.map((roman, i) => {
  const a = (i * Math.PI) / 6;
  const total = [...roman].reduce((sum, l) => sum + LETTER[l][0], 0);
  let x = -Math.sin(a) * 45.5 + total * 0.4;
  return [...roman].map((l) => {
    const [width, piece] = LETTER[l];
    x -= width * 0.8;
    return stamp(piece, [x + width * 0.4, CY - Math.cos(a) * 45.5 - 3.6, -0.8]);
  }).join('');
}).join('');

const center: Shape[] = [
  fill('void', disc(0, CY, R + 8)),
  fill('goldDark', disc(0, CY, R + 6) + disc(0, CY, R, true), 0.7),
  line('goldMid', 1, disc(0, CY, R + 6), 0.5),
  fill('void', spokes(0, CY, R + 3, R + 3, 24).replace(/M([-\d.]+) ([-\d.]+)L[-\d. ]+/g, (_, a, b) => disc(Number(a), Number(b), 1.1))),
  // Fuori dal vetro: la sera e i tetti della citta'
  fill('skyDark', disc(0, CY, R)),
  fill('steelDark', disc(0, CY, R), 0.55),
  fill('steelMid', 'M-46 46H-18V50H-46ZM8 30H36V34H8ZM-34 60H4V63H-34ZM20 68H53V71H20Z', 0.4),
  fill('night', 'M-49 99L-45 95L-40 100V92H-34V86L-30 80L-26 86V97H-18L-12 91L-6 97V102H2V90H6V84H12V90H16V99L24 94L32 99V92H40V102L48 100L38 113L22 123.4L0 128L-22 123.4L-38 113Z', 0.85),
  fill('goldMid', 'M-31 86h2v3h-2zM-13 98h2v3h-2zM8 94h2v3h-2zM35 98h2v3h-2zM-37 95h2v3h-2zM22 98h2v3h-2z', 0.7),
  line('void', 1.5, hours, 0.8),
  line('void', 1, disc(0, CY, 37.4) + disc(0, CY, 54), 0.6),
  line('void', 0.9, spokes(0, CY, 52, 56, 60), 0.6),
  line('void', 1.4, spokes(0, CY, 12, 37, 6, 0.25), 0.5),
  // Due mensole ai lati del quadrante, con le candele spente
  fill('woodDark', box(-112, 108, 26, 4) + box(88, 100, 24, 4)),
  fill('boneDark', box(-106, 101, 3, 7) + box(-100, 103, 3, 5) + box(98, 94, 3, 6), 0.6),
  fill('bloodDark', box(-96, 101, 3, 7) + box(-92.6, 100, 3, 8) + box(103, 92, 4, 8)),
];

/** Una ruota gira attorno al proprio centro: l'origine sta nello stile */
const turning = (w: Wheel, name: string): ReactNode =>
  createElement('g', { key: name, style: { transformOrigin: `${w.x}px ${w.y}px` }, className: `rq-sb-gear is-${name}` },
    moving('rq-sb-part', wheel(w)));

const HANDS: readonly (readonly [string, string])[] = [
  ['hour', 'M-3 78L-2 49L0 43L2 49L3 78Z'],
  ['minute', 'M-2 82L-1.4 32L0 25L1.4 32L2 82Z'],
];

const live = () => [
  createElement('g', { key: 'hands', opacity: 0.85 },
    HANDS.map(([name, d]) => moving(`rq-sb-hand is-${name}`, [fill('void', d)], name)),
    moving('rq-sb-part', [fill('goldDark', disc(0, CY, 4)), fill('void', disc(0, CY, 1.6))], 'pin')),
  everywhere(() => [
    turning(SMALL, 'small'), turning(MID, 'mid'), turning(BIG, 'big'),
    moving('rq-sb-part', [glint(BIG), glint(MID), glint(SMALL)], 'glint'),
  ]),
];

export const CLOCKTOWER: Scene = { tile, center, live };
