/** Vetta innevata: il passo a quota troppo alta, con le bandiere e un rifugio. */

import type { ColorName, Shape } from './art';
import type { Scene } from './scene_kit';
import { peak } from './scenes_b_peaks';
import { type Area, box, disc, everywhere, fill, line, moving, specks, stamp } from './scenes_b_kit';

// Abete di 20x40 coi piedi in 0,0
const PINE = 'm0 0h-2v-6h-9l5 -7h-4l5 -7h-3l4 -7h-2l6 -12l6 12h-2l4 7h-3l5 7h-4l5 7h-9v6z';
const PINE_LIGHT = 'm-10 -7l5 -6l3 2l-2 3l-3 -1zm2 -8l4 -5l3 2l-3 2l-1 1zm2 -8l3 -4l3 2l-3 2zm2 -6l4 -9l1 5l-3 3z';
const PINE_CAP = 'm-11 -6l5 -7l2 1.5l3 -.5l3 2.5l4 -1.5l5 5l-4 -1l-3 1l-3 -2l-3 2l-4 -1.5zm2 -7l5 -7l3 1l4 .5l5 5.5l-4 -1l-3 1l-3 -1.6l-3 1.6zm2 -7l4 -7l4 1l4 6l-3 -.8l-3 1l-3 -1zm2 -7l6 -12l5 11l-3 -1l-2 1.4l-3 -1z';
const ROCK = 'm0 0l2 -7l6 -5l8 1l7 5l3 6z';
const ROCK_SNOW = 'm1 -4l1 -3l6 -5l8 1l7 5l-3 1l-3 -1l-4 2l-4 -2l-4 2z';
const PRINT = 'm0 0l2 -1.4l3 .2l1 1.2l-2 1l-3 0z';
const CRYSTAL = 'm0 0l-3 -9l3 -7l4 6l-1 10z';
const CRYSTAL_LIT = 'm0 0l-3 -9l3 -7l0 9z';

const FAR_WOOD: readonly (readonly [number, number, number])[] = [
  [122, 137, 0.42], [131, 138, 0.5], [141, 137, 0.4], [150, 138, 0.52], [270, 138, 0.5], [279, 137, 0.44], [382, 138, 0.55], [392, 138, 0.6],
];
const WOOD: readonly (readonly [number, number, number])[] = [
  [176, 139, 0.8], [192, 140, 1.05], [208, 139, 0.72], [352, 139, 0.86], [368, 141, 1.2], [386, 139, 0.8],
];

/** Il filo fra i due pali, con sette bandierine */
const FLAGS = [[150, 101], [160, 105], [170, 107.6], [180, 108.6], [190, 108], [200, 105.8], [210, 102.4], [220, 98]] as const;
const flags = (color: ColorName, ...which: number[]) =>
  fill(color, which.map((i) => `M${FLAGS[i][0]} ${FLAGS[i][1]}l7.6 1.4l-.6 8l-3 -1.6l-3.4 1.4z`).join(''));

const hut: Shape[] = [
  fill('void', 'M286 139V116L280 115L304 98L332 113L327 116V139Z'),
  fill('woodDark', 'M288 138V114L304 103L325 114V138Z'),
  fill('woodMid', 'M288 138V116H309V138Z'),
  line('woodDark', 1, 'M288 120H325M288 124.5H325M288 129H325M288 133.5H325'),
  line('wood', 0.8, 'M288.6 117.6H308M288.6 122H308M288.6 126.6H308M288.6 131H308'),
  fill('void', 'M292 121H302V131H292ZM313 122H322V138H313Z'),
  fill('gold', 'M293 122H301V130H293Z'),
  fill('goldLight', 'M293 122H296.4V125.4H293Z'),
  line('woodDark', 1, 'M297 122V130M293 126H301'),
  fill('woodMid', 'M314 123H321V138H314Z'),
  line('woodDark', 0.8, 'M316.4 123V138M318.8 123V138'),
  fill('gold', 'M319 130H320.4V131.4H319Z'),
  fill('void', 'M309 86H319V108L309 103Z'),
  fill('steelMid', 'M310.4 90H317.6V106L310.4 102Z'),
  line('steelDark', 0.8, 'M310.4 94H317.6M310.4 98H317.6M314 90V94M312 94V98M316 94V98'),
  fill('ink', 'M309.6 86.6L312 85.6L317 85.8L318.4 87V90H309.6Z'),
  fill('steel', 'M280 115L304 97L332 113L329 117L304 102.4L284 117.4Z'),
  fill('ink', 'M280 114.6L304 96.4L308 98.6L304 100.4L283 116Z'),
  fill('steelLight', 'M284 117L285 122L286.4 116ZM327 116L328 121.6L329.4 115.6ZM318.6 111L319.4 115L321 112Z'),
  line('steel', 3, 'M314 85C311 80 318 77 315 71C312 66 319 62 317 56', 0.3),
];

const banners: Shape[] = [
  line('void', 3.4, 'M149 140V97M221 140V94'),
  line('woodMid', 1.8, 'M149 140V98M221 140V95'),
  line('woodLight', 0.7, 'M148.6 138V98M220.6 138V95'),
  fill('gold', 'M147 95H151V98H147ZM219 92H223V95H219Z'),
  line('void', 0.9, 'M149 100.6Q184 117 221 97'),
  flags('skyMid', 0, 5), flags('steelLight', 1, 6), flags('blood', 2), flags('leafMid', 3), flags('goldMid', 4),
  line('void', 0.6, 'M153 105l3 .6M163 109l3 .6M173 112l3 .4M183 113l3 .2M193 112l3 0M203 110l3 -.4', 0.7),
];

const cairn: Shape[] = [
  fill('void', 'M228 141L231 132L236 128L238 121L242 118L248 121L249 128L255 133L257 141Z'),
  fill('steelMid', 'M230 140L232 133H254L255.6 140ZM235 132L237 128H249L251 132ZM238 127L239 122.6L242.6 120L247 122.4L248 127Z'),
  fill('steel', 'M230 140L232 133H242L240 136L236 140ZM235 132L237 128H243L240 132ZM238 127L239 122.6L242.6 120L243 124Z'),
  fill('ink', 'M231.4 134L233 131.6L240 132.6L247 131.4L254 134L250 134.6L244 133.8L238 135ZM238.6 123.4L242.6 118.6L247.4 122L244 122.6L241.6 124Z'),
  line('steelDark', 0.9, 'M242 134l-1 3l2 2M245 129l1 2M248 135l3 2'),
];

const FLOOR: Shape[] = [
  fill('steelMid', 'M0 138H400V160H0Z'),
  fill('steel', 'M120 160L134 147L170 141L214 139L262 140L300 138.6L352 140L400 138V160Z'),
  fill('steelLight', 'M196 160L226 150L276 146L318 149L360 145L400 146V160ZM140 143L176 139.6L230 138.6L200 141L164 144.6Z', 0.85),
  fill('ink', 'M252 160L292 152L336 155L372 151L400 151.6V160ZM286 146.6L318 143L346 145.6L318 146Z', 0.8),
  fill('steelDark', 'M0 138H400V139.4L330 141L262 139.8L196 141.4L120 140L58 141.6L0 140Z', 0.5),
  line('steel', 1.4, 'M0 145L22 143.6L52 145.6M34 152L70 149.6L104 152.4M4 157L30 155.4L62 157.6M78 144L116 142.6', 0.6),
  line('steelDark', 1.2, 'M12 148.6L40 147.6M60 146.6L88 145.4M90 156.6L118 154.6M44 158.6L74 160', 0.5),
  line('steelMid', 1, 'M216 155L240 152.6L262 153.6M318 158L342 156.6M286 149.6L306 148.6M368 156L390 154.6M236 146L254 144.4', 0.7),
  fill('steelMid', stamp(PRINT, [262, 145], [271, 147.4], [279, 144.4], [288, 146.6], [297, 143.6], [305, 145], [253, 148], [244, 151], [234, 149.6])),
  // Ghiaccio vivo, e la spada di chi e' arrivato prima
  fill('skyDark', 'M146 153L166 149L190 151L198 155L178 159L152 158Z'),
  fill('skyMid', 'M148 152.8L166 149.4L188 151.2L176 153.4L160 157L152 156.6Z'),
  line('skyLight', 0.9, 'M154 153L166 150.8M160 155L178 151.6M182 154L190 153M168 156.6L174 155.4'),
  line('void', 3.6, 'M206 153L213 129M206 133L218 136'),
  line('steelLight', 2, 'M206.4 152L211 136'),
  line('steel', 0.8, 'M207.4 152L212 136'),
  line('goldMid', 1.8, 'M207 133.4L217.4 136'),
  line('woodMid', 1.8, 'M212 134L213.4 129.6'),
  fill('blood', 'M212 127H215.4V130H212Z'),
  fill('ink', 'M198 156L203 151.4L209 150.6L215 153.6L218 157Z'),
  // Rocce col cappuccio di neve
  fill('void', stamp(ROCK, [330, 153, 1.25], [130, 142, 0.6], [102, 158, 0.55], [371, 160, 1.1], [18, 143, 0.3])),
  fill('steelDark', stamp(ROCK, [332, 152.2, 1.1], [131, 141.4, 0.5], [103, 157.4, 0.46], [373, 159.4, 0.95], [18.6, 142.6, 0.24])),
  fill('steelMid', stamp('m2 -6l6 -5l5 1l-3 5l-6 4z', [332, 152.2, 1.1], [131, 141.4, 0.5], [103, 157.4, 0.46], [373, 159.4, 0.95])),
  fill('ink', stamp(ROCK_SNOW, [331, 151.6, 1.2], [372, 159, 1.05])),
  fill('steel', stamp(ROCK_SNOW, [130.6, 141.6, 0.55], [102.6, 157.6, 0.5])),
  // Cristalli
  fill('void', stamp(CRYSTAL, [232, 160, 1.15], [240, 160, 0.8], [225, 160, 0.7])),
  fill('skyMid', stamp(CRYSTAL, [232, 160], [240, 160, 0.65], [225, 160, 0.56])),
  fill('skyLight', stamp(CRYSTAL_LIT, [232, 160], [240, 160, 0.65], [225, 160, 0.56])),
];

const SKY: Area = [0, 0, 400, 74];

const tile: Shape[] = [
  fill('night', 'M0 0H400V160H0Z'),
  fill('skyDark', 'M0 42L60 46L130 38L210 48L290 36L350 44L400 40V160H0Z', 0.3),
  fill('skyDark', 'M0 70L80 74L160 64L240 72L330 62L400 68V160H0Z', 0.5),
  fill('leafMid', 'M0 30L60 32L150 20L206 32L262 14L330 26L400 12V34L334 48L268 36L210 54L152 42L70 38Z', 0.16),
  fill('sky', 'M70 36L150 28L206 42L264 24L332 36L400 22V30L334 44L268 32L210 50L152 38Z', 0.16),
  line('leafLight', 1, 'M136 26V42M158 24V44M184 28V50M226 28V48M250 20V40M282 18V38M312 24V44M352 22V42M380 16V34', 0.13),
  fill('steelLight', specks(5, 46, SKY, 0.7, 1.5), 0.6),
  fill('ink', specks(23, 9, [120, 4, 396, 50], 1.6, 2.2), 0.8),
  // Catena lontana
  ...peak(31, 128, 62, 78, ['night', 'steelDark', 'steelDark', 'steelMid']),
  ...peak(77, 262, 48, 84, ['night', 'steelDark', 'steelMid', 'steelMid']),
  fill('skyDark', 'M0 104H400V138H0Z', 0.35),
  // Le due vette vicine
  ...peak(12, 326, 20, 72, ['steelDark', 'steelMid', 'steelMid', 'steelLight']),
  ...peak(58, 196, 40, 74, ['steelDark', 'steelMid', 'steelMid', 'steelLight']),
  ...peak(91, 270, 78, 52, ['steelDark', 'steelMid', 'steelMid', 'steel']),
  // Mare di nubi
  fill('steelDark', 'M0 120Q14 113 30 118Q44 110 62 117Q82 109 100 118Q118 112 134 117Q150 106 170 115Q190 105 212 115Q232 107 250 116Q272 104 296 115Q318 106 338 116Q360 107 380 115Q392 110 400 114V140H0Z', 0.85),
  fill('steelMid', 'M100 138Q120 122 138 124Q152 118 164 124Q184 114 204 124Q226 116 244 125Q266 114 288 124Q312 115 332 125Q356 116 376 124Q390 118 400 122V140H100Z', 0.8),
  line('steel', 1.4, 'M150 119Q164 114 178 119M196 119Q210 115 222 121M256 119Q270 113 284 119M348 120Q360 115 372 119', 0.6),
  fill('leafDark', stamp(PINE, ...FAR_WOOD)),
  fill('steelMid', stamp(PINE_CAP, ...FAR_WOOD)),
  ...FLOOR.slice(0, 1),
  fill('void', stamp(PINE, ...WOOD.map(([x, y, s]) => [x, y + 1, s * 1.1] as const))),
  fill('leafDark', stamp(PINE, ...WOOD)),
  fill('leafMid', stamp(PINE_LIGHT, ...WOOD)),
  fill('steel', stamp(PINE_CAP, ...WOOD.map(([x, y, s]) => [x + 0.8, y + 0.6, s] as const)), 0.9),
  fill('ink', stamp(PINE_CAP, ...WOOD.map(([x, y, s]) => [x - 0.6, y - 0.6, s * 0.82, s] as const))),
  // Qualcuno guarda dal bosco; uno stambecco guarda lui
  fill('steelDark', 'M340 139L341 128L345 122L351 122L354 127L355 139Z'),
  fill('gold', 'M344.6 127h2.2v1.8h-2.2zM349.4 127h2.2v1.8h-2.2z'),
  fill('void', 'M263 79L264.6 73L271 72.4L273 69.6L275.6 69.4L277.6 71.6L274.6 73L273.4 75.4L274 80H272.6L271.4 76.6L266.4 76.8L265 80Z'),
  line('void', 0.9, 'M274 69.6Q270.6 64.6 268 67.4M275 69.4Q273 64 270 65'),
  ...hut, ...cairn, ...banners,
  ...FLOOR.slice(1),
];

/** La cima dietro a chi combatte: grande, ma appena piu' chiara del cielo */
const center: Shape[] = [
  fill('steel', disc(-158, 33, 15), 0.16),
  fill('steelLight', disc(-158, 33, 10.5)),
  fill('steel', 'M-164 27h4v3h-4zM-157 35h5v4h-5zM-165 36h3v2h-3zM-153 28h2v2h-2z'),
  ...peak(44, 4, 24, 124, ['night', 'steelDark', 'steelDark', 'steelMid']).map((s) => ({ ...s, opacity: (s.opacity ?? 1) * 0.82 })),
  line('steelLight', 1, 'M4 24V14'),
  fill('blood', 'M4.4 14L12 16.4L4.4 19Z'),
  fill('steelDark', 'M-138 138Q-132 128 -122 127Q-106 117 -88 124Q-62 114 -36 123Q-10 113 18 123Q44 114 70 123Q92 114 112 124Q130 124 138 138Z', 0.9),
  line('steelMid', 1.2, 'M-104 121Q-90 118 -78 122M-50 119Q-36 116 -24 121M4 119Q18 116 30 121M56 119Q70 116 82 121', 0.7),
];

const SKY_BLOCK: Area = [-800, 0, 800, 160];
/** Due copie una sull'altra: quando la prima e' uscita, la seconda e' al suo posto */
const fall = (seed: number, n: number, min: number, max: number, color: ColorName, opacity: number) => {
  const flakes = specks(seed, n, SKY_BLOCK, min, max);
  const above = specks(seed, n, [-800, -160, 800, 0], min, max);
  return [fill(color, flakes + above, opacity)];
};

const live = () => [
  moving('rq-sb-snow is-far', fall(7, 90, 1, 1.6, 'steel', 0.7), 'far'),
  moving('rq-sb-snow', fall(19, 54, 1.8, 2.6, 'steelLight', 0.85), 'near'),
  everywhere(() => moving('rq-sb-gust', [
    line('ink', 1.2, 'M210 146h26M224 149h40M300 141h30M150 143h20', 0.5),
    fill('ink', box(240, 146, 1.4, 1.4) + box(270, 148.4, 1.4, 1.4) + box(334, 140.6, 1.4, 1.4), 0.6),
  ])),
];

export const SNOWPEAK: Scene = { tile, center, live };
