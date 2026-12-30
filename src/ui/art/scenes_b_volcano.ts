/** Dentro il vulcano: colate, basalto, e lo scheletro di chi ci abitava. */

import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { type Area, box, disc, everywhere, fill, line, moving, specks, stamp } from './scenes_b_kit';

/** Una canna di basalto a sei lati: lato in luce, fronte, lato in ombra, testa */
function column(x: number, top: number, w: number, warm = false): Shape[] {
  const a = w * 0.28;
  const y = (n: number) => top + n;
  return [
    fill('void', `M${x - 1} 142V${top - 1}L${x + a} ${top - 4.4}H${x + w - a}L${x + w + 1} ${top - 1}V142Z`),
    fill('steelDark', box(x, top, a, 142 - top)),
    fill('night', box(x + a, y(2), w - 2 * a, 140 - top)),
    fill('void', box(x + w - a, top, a, 142 - top)),
    fill('steelMid', `M${x} ${top}L${x + a} ${top - 3}H${x + w - a}L${x + w} ${top}L${x + w - a} ${top + 2.6}H${x + a}Z`),
    line(warm ? 'flameDark' : 'bloodMid', 1.2, `M${x + w - 0.4} ${y(2)}V141`),
    line('void', 0.9, `M${x + a} ${y(16)}l${w * 0.44} 2M${x} ${y(26)}l${a} 2M${x + a} ${y(38)}l${w * 0.44} -1.6M${x + a * 1.6} ${y(18)}l2 6l-1.6 5`),
    line('steelMid', 0.7, `M${x + 0.8} ${y(3)}V${y(20)}M${x + a} ${y(20)}V${y(32)}`, 0.8),
  ];
}

const COLUMNS = [
  [128, 118, 12], [138, 106, 13], [149, 114, 11], [254, 96, 13], [265, 84, 14], [277, 100, 12], [186, 112, 11], [175, 122, 12],
  [326, 92, 13], [337, 76, 14], [349, 88, 12], [388, 98, 12],
] as const;

/** Colata: argini scuri, crosta, cuore chiaro. Le vene che scorrono sono in `live` */
function lavafall(x: number, top: number, w: number, foot: number): Shape[] {
  const h = foot - top;
  return [
    fill('bloodMid', `M${x - w * 1.3} ${top}H${x + w * 1.3}L${x + w * 1.7} ${foot}H${x - w * 1.7}Z`, 0.35),
    fill('void', `M${x - w * 0.8} ${top - 6}L${x + w * 0.7} ${top - 8}L${x + w * 0.8} ${top + h * 0.5}L${x + w} ${foot}H${x - w}L${x - w * 0.7} ${top + h * 0.4}Z`),
    fill('blood', `M${x - w * 0.6} ${top - 4}H${x + w * 0.56}L${x + w * 0.64} ${top + h * 0.5}L${x + w * 0.82} ${foot}H${x - w * 0.82}L${x - w * 0.55} ${top + h * 0.4}Z`),
    fill('flame', `M${x - w * 0.42} ${top}H${x + w * 0.38}L${x + w * 0.4} ${top + h * 0.5}L${x + w * 0.6} ${foot}H${x - w * 0.56}L${x - w * 0.36} ${top + h * 0.5}Z`),
    fill('gold', `M${x - w * 0.24} ${top + 2}H${x + w * 0.12}L${x + w * 0.16} ${foot - 4}H${x - w * 0.3}Z`),
    fill('steelDark', `M${x - w * 1.1} ${top - 2}L${x - w * 0.5} ${top - 9}L${x + w * 0.6} ${top - 10}L${x + w * 1.1} ${top - 3}L${x + w * 0.5} ${top - 1}L${x + w * 0.2} ${top - 4}L${x - w * 0.4} ${top - 2}Z`),
    line('flame', 1, `M${x - w} ${top - 2}L${x - w * 0.4} ${top - 2}L${x + w * 0.2} ${top - 4}L${x + w * 0.5} ${top - 1}`),
    fill('flame', stamp('m0 0q3 -7 7 -3q3 -6 7 -1q4 -4 7 4z', [x - w, foot + 1, w / 10])),
    fill('goldLight', stamp('m0 0q2 -4 5 -2q3 -4 5 -1q3 -1 4 3z', [x - w * 0.6, foot + 1, w / 12])),
  ];
}

const FANG = 'm0 0h18l-4 9l-1 8l-3 8l-1 9l-3 -10l-2 -9l-3 -6z';
const FANG_LIT = 'm1 0h6l-1 8l2 9l-3 -4l-1 -7z';
const FANGS = [
  [96, 0, 0.9, 0.95], [112, 0, 0.8, 1.2], [128, 0, 1, 0.9], [150, 0, 0.8, 1.3], [166, 0, 1.2, 0.9], [236, 0, 1, 1.1], [256, 0, 1.2, 1.5],
  [282, 0, 0.9, 1], [300, 0, 1.1, 1.25], [322, 0, 0.9, 0.9], [340, 0, 1, 1.4], [16, 0, 0.8, 0.7], [44, 0, 1, 0.8], [66, 0, 0.8, 0.66],
] as const;

/** Teschio e costole di drago, mezzi sepolti nella cenere */
const dragon: Shape[] = [
  line('void', 5.4, 'M300 148Q296 118 312 110M313 148Q311 116 328 110M326 147Q326 120 341 115M339 147Q340 126 352 122'),
  line('boneDark', 3.2, 'M300 148Q296 118 312 110M313 148Q311 116 328 110M326 147Q326 120 341 115M339 147Q340 126 352 122'),
  line('bone', 1.3, 'M299 146Q295.4 118 311 110M312 146Q310.4 116 327 110M325 145Q325.4 120 340 115M338.4 145Q339.4 126 351 122'),
  fill('void', 'M238 150L236 143L243 139L252 135L262 127L268 116L280 108L279 118L276 125L286 124L300 116L296 129L288 135L292 143L286 151Z'),
  fill('boneDark', 'M240 148.6L238.6 143.8L244 141L254 137L264 128.6L270 117L277.4 111.6L274.4 126.6L286 126L296 119.6L292.6 128L284.6 135L289 143L284 149.4Z'),
  fill('bone', 'M239 144L244 141L254 137L264 128.6L270 117L277.4 111.6L271 120L267.6 130L274 131.6L268 137L256 140.6L246 143.4Z'),
  fill('boneLight', 'M244 141L254 137L264 128.6L266.4 124L265.4 131L257 137.6Z'),
  fill('void', 'M267 134L275 131.6L279 135L275 139.6L268.6 139ZM243 142.6L246.6 141.4L247 143.4Z'),
  fill('flame', 'M271.6 134.6h2.6v2.6h-2.6z'),
  fill('boneLight', stamp('m0 0l3.6 -.6l-1.6 5.4z', [243, 145.4], [249, 144.6], [255.4, 144], [262, 143.6], [268.6, 143.4, 0.8])),
  line('void', 0.8, 'M256 138l4 3l-1 2M280 128l3 3M283 137l3 4M262 131l3 1'),
  line('boneDark', 0.8, 'M299 134l3 .6M311.4 130l3 .6M325 132l3 .4'),
];

/** La gabbia appesa: vuota da un pezzo, o quasi */
const cage: Shape[] = [
  line('void', 3, 'M210 0V66'),
  line('steelMid', 1.6, 'M210 0v3M210 5v5M210 12v5M210 19v5M210 26v5M210 33v5M210 40v5M210 47v5M210 54v5M210 61v5'),
  fill('void', 'M198 72L210 63L222 72V100L224 104H196L198 100Z'),
  fill('bloodDark', 'M200 74H220V99H200Z'),
  fill('boneDark', disc(209, 91, 3.4) + 'M205 99L207 95H212L214 99Z'), fill('void', box(207.4, 90.4, 1.2, 1.4) + box(210, 90.4, 1.2, 1.4)),
  line('steel', 1.3, 'M200 74V99M205 72V99M210 70V99M215 72V99M220 74V99'),
  line('steelMid', 1.8, 'M199 73.6L210 65.6L221 73.6M198 101H222M199 86H221'),
  line('flame', 0.8, 'M221 75V98M222 102.4H200', 0.8),
];

const PLATES = 'M0 141L34 140L44 146L30 152L0 151ZM40 140L82 141L92 146L74 151L50 147ZM88 141L128 140L134 145L112 150L98 146ZM0 154L30 155L40 160H0ZM36 153L50 150L74 154L80 160H46ZM80 153L112 153L124 160H86Z';

const ground: Shape[] = [
  fill('bloodMid', 'M0 138H400V160H0Z'),
  fill('blood', 'M112 160L128 138H400V160Z'),
  fill('flame', 'M150 143L210 141L260 143L330 141L400 143V151L340 154L250 151L190 155L152 151Z', 0.75),
  fill('gold', 'M176 146L226 144.6L250 147L206 149ZM352 146L400 144.6V149L370 149.6Z', 0.75),
  // Croste di basalto: fra l'una e l'altra si vede cosa c'e' sotto
  fill('void', PLATES),
  fill('woodDark', 'M0 141L34 140L38 142.6L0 144ZM40 140L82 141L86 143L46 143.6ZM88 141L128 140L130 142.4L94 143.4ZM0 154L30 155L32 156.6L0 156.4ZM50 150L74 154L62 154.4L42 153ZM80 153L112 153L114 155L84 155Z'),
  line('steelDark', 0.9, 'M6 147l12 -1M56 146l14 1M102 146l10 -1M10 158l10 .6M58 157l10 .6M94 157l10 .4M20 143l4 4l-3 3M70 142l-3 5'),
  fill('void', 'M134 149L156 146.6L186 150L196 160H120ZM228 151L252 147L306 145L356 148L372 153L360 160H222ZM384 156L400 154.6V160H378ZM136 141L150 139.6L172 141L164 144L142 144Z'),
  fill('night', 'M136 150L156 147.6L184 151L190 157L150 158L126 159ZM231 152L253 148.4L305 146.6L354 149.4L368 153.4L340 157L262 158ZM385 157L400 155.8V158.6L386 159Z'),
  fill('steelDark', 'M136 150L156 147.6L184 151L160 151.6ZM231 152L253 148.4L305 146.6L354 149.4L318 151L262 151.6Z'),
  line('flame', 1.1, 'M152 151l6 3l-4 4l5 2M246 152l8 3l-2 5M330 152l-7 3l5 5M290 153l5 3l-3 4M345 153l6 3'),
  line('gold', 0.6, 'M153 151.4l5 2.6l-3.6 3.8M247 152.4l6.6 2.6M329 152.4l-5.6 2.6'),
  line('flame', 1, 'M196 160L187 150.4L157 147M222 160L229 151L252 147.4L306 145.4L356 148.4L372 153.4'),
];

const PRISM = 'm0 0l-4 -12l3 -8l5 5l1 15z';
const PRISM_LIT = 'm-1 -3l-2 -9l2 -7l1 14z';
const PRISMS = [[166, 151, 1.1], [174, 152, 0.8], [158, 151, 0.7], [362, 154, 1.2], [371, 156, 0.8], [354, 154, 0.7]] as const;

const props: Shape[] = [
  // Ossidiana
  fill('void', stamp(PRISM, ...PRISMS.map(([x, y, s]) => [x, y + 1, s * 1.18] as const))),
  fill('manaDark', stamp(PRISM, ...PRISMS)),
  fill('mana', stamp(PRISM_LIT, ...PRISMS)),
  line('manaLight', 0.7, stamp('m-3 -12l2 -7l4 4', ...PRISMS)),
  // Una spada mai ripresa, e l'elmo accanto
  line('void', 3.8, 'M142 150L132 126M130 133L141 128'),
  line('steel', 2, 'M141.6 149L135 133'), line('steelLight', 0.7, 'M140.8 149L134.4 134'),
  line('goldMid', 2, 'M131.4 133L140.4 129'), line('woodMid', 1.8, 'M134.6 130L132.4 125'),
  fill('blood', disc(131.8, 124, 1.6)),
  fill('void', 'M196 154L197 146L203 142.6L210 145L212 154Z'),
  fill('steelMid', 'M197.6 153L198.4 147L203.4 144L209 146L210.6 153Z'),
  fill('steelLight', 'M198.4 147L203.4 144L205 144.8L201 147.6L200.4 153H198Z'),
  fill('void', 'M203 148H209.6V149.8H207V153H205V149.8H203Z'),
];

const WALL: Shape[] = [
  fill('void', 'M0 0H400V160H0Z'),
  fill('bloodDark', 'M0 20H60V34H112V46H176V34H240V50H310V36H400V160H0Z', 0.55),
  fill('bloodDark', 'M0 66H80V78H150V70H226V84H300V74H400V160H0Z', 0.8),
  fill('bloodMid', 'M0 104H90V112H170V102H250V112H330V100H400V160H0Z', 0.45),
  // Parete lontana, a scaglioni
  fill('night', 'M100 0H400V44L380 58L372 84L352 70L334 88L318 60L296 74L286 50L262 66L240 52L228 78L206 58L190 72L172 44L150 60L138 40L118 52L108 26Z', 0.85),
  line('steelDark', 1.2, 'M112 22l8 14l10 -8M146 30l6 16l16 -8M184 28l8 24M226 30l4 26l12 -10M270 24l-4 24M292 30l10 26M350 26l6 26l14 -10M384 20l-4 24', 0.9),
  line('bloodMid', 1.2, 'M108 27L118 52L138 41L150 60L172 45L190 72L206 59L228 78L240 53L262 66L286 51L296 74L318 61L334 88L352 71L372 84L380 59L400 45', 0.8),
  fill('bloodMid', 'M112 126L150 121L230 124L300 119L400 123V140H112Z'),
  fill('blood', 'M130 130L180 126L260 129L330 125L400 128V140H124Z'),
  fill('flame', 'M206 134L240 130.6L272 133.4L240 137ZM352 132L400 129.6V136L366 137Z', 0.8),
];

const tile: Shape[] = [
  ...WALL,
  ...lavafall(236, 46, 11, 136), ...lavafall(372, 34, 15, 137),
  ...COLUMNS.flatMap(([x, top, w], i) => column(x, top, w, i > 2)),
  fill('void', stamp(FANG, ...FANGS)),
  fill('steelDark', stamp(FANG_LIT, ...FANGS)),
  line('flameDark', 1, stamp('m17 1l-4 8l-1 8l-3 8l-1 8', ...FANGS.slice(0, 11)), 0.9),
  ...cage, ...ground, ...dragon, ...props,
];

/** In fondo, la bocca del cratere: il chiarore scende a gradini dietro all'arena */
const center: Shape[] = [
  fill('bloodMid', 'M-46 0H46V26H70V56H92V92H110V138H-110V92H-92V56H-70V26H-46Z', 0.2),
  fill('bloodMid', 'M-26 0H26V22H42V60H60V138H-60V60H-42V22H-26Z', 0.2),
  fill('void', 'M-60 0H60L46 12L34 10L27 20L12 16L2 23L-12 17L-24 21L-34 11L-48 13Z'),
  fill('flameDark', 'M-24 0H26L20 9L8 8L0 13L-12 8L-20 10Z'),
  // Il ponte crollato, molto lontano
  fill('void', 'M-122 100H-60L-56 104L-62 107L-58 111L-68 113L-70 138H-80L-82 116Q-94 112 -100 138H-112ZM122 96H70L64 101L70 104L66 109L76 112L80 138H90L92 114Q104 110 108 138H122Z', 0.7),
  line('bloodMid', 1, 'M-120 100.6H-61M71 96.6H121M-96 100v6M-82 100v5M-70 100v5M84 97v6M98 97v5M110 97v6', 0.8),
  fill('bloodMid', 'M-128 138V131L-80 128L-20 131L40 127L90 130L128 129V138Z', 0.8),
  line('blood', 1, 'M-100 133h30M-40 134.6h44M30 132h34M80 134.6h26', 0.7),
];

const embers = (seed: number, n: number): Shape[] => {
  const area = (top: number): Area => [-800, top, 800, top + 160];
  const both = (s: number, k: number) => specks(s, k, area(0), 1, 2) + specks(s, k, area(160), 1, 2);
  return [fill('flameDark', both(seed, n)), fill('flame', both(seed + 4, Math.round(n / 2)), 0.9)];
};

const live = () => [
  // Le vene chiare scendono dentro la colata: il ritaglio e' la colata stessa
  everywhere(() => [
    moving('rq-sb-lava', [line('goldLight', 1.4, 'M232.6 50V134M238.6 50V134', 0.75), line('flame', 1.6, 'M235.6 50V134', 0.7)], 'a'),
    moving('rq-sb-lava is-slow', [line('goldLight', 1.8, 'M367.6 38V135M376 38V135', 0.75), line('flame', 2, 'M371.6 38V135', 0.7)], 'b'),
  ]),
  moving('rq-sb-ember', embers(11, 26), 'c'),
  moving('rq-sb-ember is-far', embers(37, 30), 'd'),
];

export const VOLCANO: Scene = { tile, center, live };
