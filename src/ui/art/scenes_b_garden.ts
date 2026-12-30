/** Giardino orientale: il ponte rosso sullo stagno, le lanterne, i ciliegi. */

import type { ColorName, Shape } from './art';
import type { Scene } from './scene_kit';
import { type Area, box, disc, everywhere, fill, line, moving, specks, stamp } from './scenes_b_kit';

/** Un piano di pagoda: tetto con le punte in su, parete, finestre accese. Largo 2*w */
function storey(x: number, y: number, w: number): Shape[] {
  const r = w + 9;
  const p = (dx: number, dy: number) => `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
  const cells = [-0.62, 0, 0.62].map((k) => x + k * w);
  return [
    fill('void', `M${p(-w - 1.4, 0)}V${y + 14}H${x + w + 1.4}V${y}Z`),
    fill('woodDark', box(x - w, y, w * 2, 13)),
    fill('goldMid', cells.map((c) => box(c - w * 0.2, y + 4, w * 0.4, 6.4)).join('')),
    fill('goldLight', cells.map((c) => box(c - w * 0.2, y + 4, w * 0.16, 2.6)).join(''), 0.8),
    line('woodDark', 0.8, cells.map((c) => `M${c.toFixed(1)} ${y + 4}v6.4M${(c - w * 0.2).toFixed(1)} ${y + 7}h${(w * 0.4).toFixed(1)}`).join('')),
    line('bloodMid', 1.4, `M${x - w} ${y + 12.4}H${x + w}M${x - w + 0.6} ${y}V${y + 13}M${x + w - 0.6} ${y}V${y + 13}`),
    fill('void', `M${p(-r - 2, -1)}Q${p(-w * 0.7, -1)} ${p(-w * 0.5, -9)}H${x + w * 0.5}Q${p(w * 0.7, -1)} ${p(r + 2, -1)}L${p(r - 1, 4)}H${x - r + 1}Z`),
    fill('bloodMid', `M${p(-r, -0.4)}Q${p(-w * 0.65, 0)} ${p(-w * 0.44, -7.6)}H${x + w * 0.44}Q${p(w * 0.65, 0)} ${p(r, -0.4)}L${p(r - 2, 2.6)}H${x - r + 2}Z`),
    fill('blood', `M${p(-r, -0.4)}Q${p(-w * 0.65, 0)} ${p(-w * 0.44, -7.6)}H${x}L${p(-w * 0.2, 0.4)}Z`),
    line('bloodDark', 0.8, [-0.34, -0.1, 0.14, 0.38].map((k) => `M${p(k * w, -7)}L${p(k * w * 1.9, 1.6)}`).join('')),
    line('goldMid', 1, `M${p(-r + 1.6, 3)}H${x + r - 1.6}M${p(-r, -0.6)}l-1.6 -2.4M${p(r, -0.6)}l1.6 -2.4`),
  ];
}

const pagoda: Shape[] = [
  line('void', 3.6, 'M200 46V26'),
  line('goldMid', 1.6, 'M200 46V27M196.6 32h6.8M197.4 36h5.2M198 40h4'),
  fill('gold', disc(200, 27, 1.8)),
  ...storey(200, 120, 25), ...storey(200, 99, 20), ...storey(200, 78, 15.5), ...storey(200, 57, 11),
  fill('void', 'M168 138L172 132H228L232 138Z'),
  fill('steelMid', 'M170 138L173 133.4H227L230 138Z'),
  line('steelDark', 0.9, 'M171 135.6H229M182 133.4V135.6M196 133.4V135.6M210 133.4V135.6M189 135.6V138M203 135.6V138M217 135.6V138'),
];

/** Meta' ponte: l'altra meta' la disegna la campata specchiata */
const bridge: Shape[] = [
  fill('skyDark', 'M296 146Q340 126 400 122V134Q346 136 312 150Z', 0.6),
  fill('void', 'M288 142Q336 112 400 109V123Q346 124 304 147Z'),
  fill('bloodMid', 'M291 141.6Q338 114.4 400 111V121Q344 122.4 304 144.8Z'),
  fill('blood', 'M291 141.6Q338 114.4 400 111V114Q342 117 295 143Z'),
  line('bloodDark', 1, 'M302 137l6 5M314 130.6l6 5.4M327 124.6l5 6M340 119.8l4 6.6M354 116l3 7M368 113.4l2 7.6M383 112l1 8'),
  line('void', 4.2, 'M296 140V120M320 128V108M346 119V99M372 114V94M398 112V92'),
  line('blood', 2.2, 'M296 140V121M320 128V109M346 119V100M372 114V95M398 112V93'),
  line('bloodLight', 0.7, 'M295.2 139V121M319.2 127V109M345.2 118V100M371.2 113V95M397.2 111V93'),
  line('void', 4, 'M292 126Q340 100 400 96'),
  line('blood', 2, 'M292 126Q340 100 400 96'),
  line('bloodLight', 0.6, 'M292 125.4Q340 99.4 400 95.4'),
  line('bloodMid', 1.4, 'M296 132Q342 108 400 103.6'),
  fill('gold', stamp('m0 0h-2.4l-.6 -2l3 -3.4l3 3.4l-.6 2z', [296, 121], [320, 109], [346, 100], [372, 95], [398, 93])),
  // I pali nell'acqua
  line('void', 4, 'M330 128V150M368 120V152'),
  line('bloodMid', 2, 'M330 128V149M368 121V151'),
];

const LANTERN = 'm0 0h-9v-3h3l2 -13h-5v-3h2v-8h-3l-2 -3l8 -5l2 -4h4l2 4l8 5l-2 3h-3v8h2v3h-5l2 13h3v3z';
const lantern = (x: number, y: number, s: number): Shape[] => [
  fill('void', stamp(LANTERN, [x + 0.2 * s, y + 1.2, s * 1.14])),
  fill('steelMid', stamp(LANTERN, [x, y, s])),
  fill('steel', stamp('m-9 -1v-2h3l2 -13h-5v-2h5l-1 15h-1v2zm-1 -29l8 -5l2 -4h2l-2 5l-6 4z', [x, y, s])),
  fill('flame', stamp('m-6 -20v-7h9v7z', [x, y, s])),
  fill('goldLight', stamp('m-4 -20v-5h5v5z', [x, y, s])),
  line('steelDark', 0.9 * s, stamp('m-6 -23.5h9m-4.5 -3.5v7m-7 9h10', [x, y, s])),
  fill('leafMid', stamp('m-10 0v-2l3 -1l3 2l3 -1l1 2zm3 -29l4 -2l2 1l-3 2z', [x, y, s])),
];

/** Chioma a mucchi: ombra, massa, luce */
const PUFF = 'm0 0l-7 3l-9 -1l-4 -5l2 -5l6 -2l3 -5l8 -2l7 3l6 0l5 5l-1 6l-6 4l-6 -2z';
const PUFF_LIT = 'm-17 -5l3 -5l5 -1l3 -5l7 -2l5 2l-6 3l-2 4l-6 1l-3 4z';
const CROWN = [[322, 38, 1], [350, 28, 1.25], [372, 40, 1.1], [343, 48, 1], [380, 20, 0.9], [304, 50, 0.7], [382, 56, 0.7], [326, 20, 0.7]] as const;

const cherry: Shape[] = [
  line('void', 8, 'M362 142Q366 112 356 92Q350 76 356 58M356 88Q340 76 334 54M358 80Q372 66 372 48M348 78Q326 70 310 56'),
  fill('void', 'M348 142L358 124H368L378 142Z'),
  line('woodDark', 5, 'M362 141Q366 112 356 92Q350 76 356 58M356 88Q340 76 334 54M358 80Q372 66 372 48M348 78Q326 70 310 56'),
  line('woodMid', 1.8, 'M360 139Q364 112 354 92Q348 76 354 58M353 86Q338 75 333 56'),
  line('wood', 0.8, 'M358.6 132l3 -6M361 120l-1.6 -7M357 102l-3 -7'),
  fill('manaDark', stamp(PUFF, ...CROWN.map(([x, y, s]) => [x + 1.4, y + 4, s * 1.12] as const))),
  fill('bloodMid', stamp(PUFF, ...CROWN)),
  fill('blood', stamp(PUFF, ...CROWN.map(([x, y, s]) => [x - 1.4 * s, y - 1.6 * s, s * 0.84] as const))),
  fill('bloodLight', stamp(PUFF_LIT, ...CROWN)),
  fill('manaLight', specks(41, 34, [300, 12, 394, 50], 1.2, 2)),
];

const LILY = 'm0 0l-7 -1l-2 -2l5 -2l6 0l-3 2l6 -1l1 2z';
const KOI = 'm0 0q5 -3 11 0l4 -2l-1 2l1 2l-4 -1.4q-5 2.6 -11 -.6z';
const REED = 'm0 0q-1 -10 -4 -17m4 17q0 -12 1 -22m0 22q2 -9 5 -15';
const STONE = 'm0 0l2 -5l6 -3l8 1l5 4l1 3z';
const STONES = [[142, 143, 0.8], [158, 146, 1], [178, 149, 0.8], [194, 152.4, 1.1], [216, 156, 0.9], [234, 160, 1.2], [118, 141, 0.55]] as const;

const ground: Shape[] = [
  fill('night', 'M0 138H400V160H0Z'),
  fill('leafDark', 'M112 160L124 148L118 138H400V160Z'),
  // Sentiero di lastre, al centro
  fill('steelDark', 'M0 140H26L30 145H0ZM30 140H66L74 145H34ZM70 140H104L112 145H78ZM0 147H14L18 153H0ZM18 147H56L64 153H22ZM60 147H96L106 153H68ZM0 155H40L44 160H0ZM48 155H88L94 160H52ZM92 155H112L110 160H98Z'),
  line('steelMid', 0.9, 'M1 140.4H26M31 140.4H66M71 140.4H104M1 147.4H14M19 147.4H56M61 147.4H96M1 155.4H40M49 155.4H88', 0.8),
  line('leafDark', 1.5, 'M28 139L32 146M68 139L76 146M16 146L20 154M58 146L66 154M42 154L46 160', 0.9),
  line('steelMid', 0.7, 'M42 142l6 1.4M84 149l7 2.4M8 150l5 1M64 158l8 -1.4', 0.6),
  // Stagno
  fill('void', 'M140 146L168 143L400 140V160H240L206 156L176 151Z'),
  fill('skyDark', 'M150 146L172 144.6L400 141.6V160H246L210 155L180 149.6Z'),
  fill('skyMid', 'M262 149L300 146.6H400V149.6L330 151.6L286 151ZM300 156L352 154L400 155V157L340 158.4Z', 0.55),
  fill('bloodMid', 'M322 150L332 152L330 160H324ZM362 152L372 153L370 160H364ZM300 148.6Q340 156 400 157V160Q346 160 304 151Z', 0.55),
  line('sky', 0.9, 'M186 147.4H206M224 146H250M212 150.4H238M268 145H292M300 153H318M340 147.6H360M250 154H276M382 150.6H398', 0.55),
  fill('goldMid', 'M176 147.4h9v1.2h-9zM192 149h14v1.2h-14zM196 151.4h8v1h-8z', 0.6),
  fill('leafDark', stamp(LILY, [232, 149.6, 1.2], [286, 156, 1.5], [268, 148, 0.8], [350, 157, 1.2])),
  fill('leafMid', stamp(LILY, [232, 149, 1.1], [286, 155.2, 1.4], [268, 147.6, 0.7], [350, 156.4, 1.1])),
  line('leaf', 0.7, stamp('m-6 -2l5 1m-4 -3l5 2', [232, 149, 1.1], [286, 155.2, 1.4], [350, 156.4, 1.1])),
  fill('bloodLight', stamp('m0 0l-3 -3l2 0l0 -2.4l2 1.6l2 -1.6l0 2.4l2 0l-3 3z', [228, 146.4], [282, 151.6, 1.3])),
  fill('goldLight', box(227.4, 144.4, 1.2, 1.2) + box(281.4, 149, 1.4, 1.4)),
  // Sponda
  fill('void', stamp(STONE, ...STONES.map(([x, y, s]) => [x - 1, y + 0.8, s * 1.12] as const))),
  fill('steelDark', stamp(STONE, ...STONES)),
  fill('steelMid', stamp('m2 -4l1 -1l5 -3l6 1l-4 2l-5 1z', ...STONES)),
  fill('leafMid', stamp('m6 -8l8 1l3 2l-3 0l-2 1.6l-2 -2l-3 0z', ...STONES.filter((_, i) => i % 2 === 0))),
  line('leafMid', 1.3, stamp(REED, [170, 146], [252, 160, 1.1], [262, 160, 0.8])),
  line('leaf', 0.8, stamp(REED, [173, 147, 0.7], [257, 160, 0.8])),
  fill('woodMid', stamp('m0 0h2.4v-7h-2.4z', [169.8, 127], [164.8, 132, 0.8], [252, 139], [246.4, 144.6, 0.8])),
  // Petali caduti
  fill('bloodLight', specks(8, 26, [130, 141, 396, 159], 1, 1.9), 0.85),
  fill('blood', specks(15, 16, [6, 140, 126, 158], 1, 1.7), 0.6),
];

/** Una gru, immobile da ore: e' l'unica che ha capito il posto */
const crane: Shape[] = [
  line('void', 2.6, 'M216 148V137M219.4 147V137'),
  line('goldMid', 1, 'M216 148.6V137M219.4 147.6V137'),
  fill('void', 'M209 133L217 126.6L222 126.8L224.4 122L222.6 117.6L225.4 114.6L229 115.6L234 117.6L228.4 118.6L227 121L227.6 126L224.6 132L218 138.4L209 138Z'),
  fill('ink', 'M213 133.4L218 128L223 128.2L225.6 122.4L224.2 118.2L226 116L228 117L226 118.6L226 126L223.4 131.4L217.6 136.4L213 136Z'),
  fill('steel', 'M213.6 136L218.6 132L223.6 130.8L217.6 136.4Z'),
  fill('steelDark', 'M210.4 137L212 133.4L215.6 132.4L217 135.4L214 137Z'),
  fill('blood', 'M224.8 116.4L226 115.4L227.6 116Z'),
  fill('goldMid', 'M228 116.6L232.4 117.7L228 118Z'),
];

const HILLS: Shape[] = [
  fill('night', 'M0 160V0H400V160Z'),
  fill('manaDark', 'M0 34H46V28H120V36H190V28H262V38H330V30H400V160H0Z', 0.45),
  fill('manaDark', 'M0 62H70V56H150V66H236V58H318V66H400V160H0Z', 0.6),
  fill('bloodMid', 'M0 88H90V82H196V90H300V84H400V160H0Z', 0.3),
  line('bloodMid', 1.6, 'M112 48h36M126 52h40M232 44h50M250 48h22M296 70h54M150 72h28', 0.55),
  fill('manaDark', 'M0 104Q34 84 70 100Q104 74 140 98Q176 70 222 96Q262 66 306 92Q350 68 400 94V140H0Z'),
  fill('steelDark', 'M0 118Q30 104 62 114Q100 92 142 114Q186 92 232 112Q280 88 326 110Q364 94 400 108V140H0Z'),
  line('manaMid', 1, 'M124 104Q134 101 142 106M212 102Q222 99 230 103M300 97Q312 94 322 100', 0.5),
  fill('steelMid', 'M120 126Q160 119 210 125Q270 117 330 124Q370 119 400 122V131Q360 127 320 131Q260 125 200 131Q150 127 120 130Z', 0.45),
  fill('leafDark', 'M118 140V131L126 126L134 128L141 121L151 123L158 128L166 124L176 130H236L244 122L254 119L262 124L272 119L284 126L294 124L304 131V140Z'),
  line('leafMid', 1.1, 'M128 128l5 1M141 123l7 1M160 128l5 -2M245 124l8 -3M268 122l6 0M286 128l6 -1', 0.8),
];

/** Bambu alti dietro all'arena, ai due lati: scuri, si sentono e basta */
const BAMBOO = [[108, 16], [117, 30], [127, 8], [136, 40]] as const;
const bamboo: Shape[] = [
  line('leafDark', 3.4, BAMBOO.map(([x, y]) => `M${x} 140L${x + 2} ${y}`).join('')),
  line('night', 1, BAMBOO.map(([x, y]) => [0, 1, 2, 3, 4].map((k) => `M${x - 1.6} ${y + 16 + k * 20}h5`).join('')).join('')),
  line('leafMid', 0.8, BAMBOO.map(([x, y]) => `M${x - 0.8} 136L${x + 1} ${y + 2}`).join(''), 0.7),
  fill('leafDark', BAMBOO.map(([x, y]) => stamp('m0 0l-12 2l-5 5l9 -2zm0 0l11 -4l7 2l-9 3zm0 14l-10 6l-3 5l8 -5zm1 6l12 1l4 4l-9 -1z', [x + 2, y + 4])).join('')),
];

const tile: Shape[] = [...HILLS, ...bamboo, ...pagoda, ...ground, ...crane, ...cherry, ...bridge, ...lantern(152, 143, 0.95), ...lantern(262, 145, 0.7)];

const center: Shape[] = [
  // Il sole che cala, rigato dalle nuvole
  fill('bloodMid', disc(0, 82, 58), 0.4),
  fill('bloodMid', disc(0, 82, 49), 0.6),
  fill('manaDark', 'M-60 66H22V70H-60ZM-18 78H62V83H-18ZM-56 90H34V97H-56ZM-10 40H40V43H-10Z', 0.8),
  fill('night', 'M-128 138L-108 124L-88 116L-70 120L-52 110L-34 113L-18 119L0 115L20 120L38 111L58 114L76 121L92 116L108 124L128 138Z', 0.85),
  // Il portale lontano
  fill('void', 'M-37 66Q0 73 37 66L35 74H28V138H22V86H-22V138H-28V74H-35Z', 0.85),
  line('bloodDark', 1.4, 'M-35 68.6Q0 75 35 68.6M-24 88H24M-25 78V136M25 78V136', 0.9),
  // Un ramo che entra dall'alto, da un lato solo
  line('void', 3.4, 'M-200 20Q-176 24 -160 18Q-146 14 -134 20M-172 22Q-164 32 -152 34'),
  line('woodDark', 1.8, 'M-200 20Q-176 24 -160 18Q-146 14 -134 20M-172 22Q-164 32 -152 34'),
  fill('bloodMid', stamp(PUFF, [-178, 20, 0.6], [-148, 20, 0.62], [-150, 38, 0.46], [-130, 24, 0.4])),
  fill('blood', stamp(PUFF, [-179, 19, 0.48], [-149, 19, 0.5], [-151, 37, 0.36], [-131, 23, 0.3])),
  fill('bloodLight', stamp(PUFF_LIT, [-178, 20, 0.6], [-148, 20, 0.62], [-150, 38, 0.46])),
];

const petals = (seed: number, n: number, color: ColorName, opacity: number): Shape[] => {
  const area = (top: number): Area => [-900, top, 900, top + 160];
  return [fill(color, specks(seed, n, area(0), 1.4, 2.4) + specks(seed, n, area(-160), 1.4, 2.4), opacity)];
};

const live = () => [
  everywhere(() => moving('rq-sb-ripple', [
    line('skyLight', 0.9, 'M214 153h16M296 149.6h22M352 152h16M276 158h20', 0.45),
  ])),
  everywhere(() => moving('rq-sb-koi', [
    fill('flame', stamp(KOI, [290, 151.4, 0.9])), fill('boneLight', 'M294 150.6h3v1.4h-3zM299 150.8h2v1h-2z'),
    fill('boneLight', stamp(KOI, [312, 156.4, 0.8])), fill('blood', 'M315 155.6h3v1.4h-3z'),
  ])),
  moving('rq-sb-petal', petals(3, 34, 'bloodLight', 0.8), 'a'),
  moving('rq-sb-petal is-far', petals(29, 34, 'blood', 0.75), 'b'),
];

export const GARDEN: Scene = { tile, center, live };
