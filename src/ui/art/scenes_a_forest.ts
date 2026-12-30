import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { drifting } from './scenes_a_live';
import { at, disc, fill, line, many, pine, rect, spread, tufts, whole } from './scenes_a_kit';

const stars = (seed: number, count: number) =>
  spread(count, seed, (_, roll) => rect(roll(4, 392), roll(3, 62), 1.2, 1.2));

const pines = (count: number, seed: number, low: number, high: number, wide: number) =>
  spread(count, seed, (i, roll) => {
    const x = wide / 2 + ((400 - wide) * i) / (count - 1);
    return pine(x, 139, roll(wide * 0.7, wide), roll(low, high), 4);
  });

/** Un tronco vecchio, coi piedi a y=0: le radici si allargano in basso */
const TRUNK = 'M-26 2L-17 -6L-12 -22L-10 -60L-13 -140H12L10 -62L12 -24L18 -7L29 2Z';
const TRUNK_LIT = 'M-22 1L-15 -5L-10 -22L-8 -60L-11 -140H-5L-3 -62L-5 -26L-8 -8L-12 1Z';
const TRUNK_SHADE = 'M27 2L17 -6L11 -24L9 -62L11 -140H5L3 -64L6 -26L10 -8L16 2Z';
const BARK = 'M-1 -132L-2 -108L1 -92M4 -84L2 -58L4 -42M-5 -46L-3 -28L-6 -12M0 -30L2 -14L7 -3M-3 -78L-4 -64M7 -118L6 -100';
const TRUNKS = [[246, 138], [334, 139, -1.15, 1.15]] as const;

const LEAF = 'M0 0Q2 -4 7 -3Q5 1 0 0Z';
const MUSHROOM = 'M-1.6 0L-1 -5H1.2L1.8 0Z';
const CAP = 'M-5 -4Q-4 -10 0.4 -10Q5 -9.6 5.6 -4Q0 -2.4 -5 -4Z';
const FERN = 'M0 0Q-3 -10 -14 -15L-10 -10L-15 -10L-8 -6L-11 -4L-4 -2ZM0 0Q-1 -14 2 -22L4 -15L7 -16L4 -9L7 -9L2 -3ZM1 0Q6 -9 17 -11L13 -7L17 -5L9 -4L11 -1Z';
const MUSHROOMS = [[206, 141], [213, 142, 0.7], [292, 141, 1.2], [301, 142, 0.8], [373, 141]] as const;

const TILE: readonly Shape[] = [
  // Cielo
  fill('night', rect(0, 0, 400, 160)),
  fill('skyDark', 'M0 32Q50 32 90 38Q150 50 200 40Q270 28 330 42Q370 50 400 46V140H0Z', 0.22),
  fill('skyDark', 'M0 63Q60 63 120 70Q190 80 250 68Q330 56 400 72V140H0Z', 0.3),
  fill('steelLight', stars(7, 24), 0.45),
  fill('ink', many('M0 -3L0.7 -0.7L3 0L0.7 0.7L0 3L-0.7 0.7L-3 0L-0.7 -0.7Z', [[132, 24], [196, 14], [286, 30], [384, 18, 0.8]]), 0.6),
  // Colline e tre file di abeti, dalla piu' chiara alla piu' scura
  fill('skyDark', 'M0 92Q60 92 110 98Q170 112 230 92Q300 72 350 94Q380 104 400 100V140H0Z', 0.55),
  fill('steelDark', pines(17, 11, 46, 66, 30)),
  fill('skyMid', 'M0 109Q90 109 170 114Q280 124 400 110V139H0Z', 0.13),
  fill('leafDark', pines(15, 29, 34, 56, 32), 0.55),
  fill('skyMid', 'M0 122Q70 122 160 126Q290 132 400 122V139H0Z', 0.14),
  fill('night', pines(8, 5, 18, 32, 30), 0.65),
  // Chiome che entrano dall'alto, ai lati
  fill('void', 'M196 0Q200 14 214 12Q220 24 236 18Q250 30 266 20Q282 30 296 18Q312 32 330 22Q348 34 364 22Q382 30 400 20V0Z', 0.8),
  // Tronchi
  fill('void', many(TRUNK, TRUNKS)),
  fill('woodDark', many(TRUNK, [[246, 138, 0.9, 1], [334, 139, -1.04, 1.15]])),
  fill('woodMid', many(TRUNK_LIT, [[246, 138], [330, 139, 1.05, 1.15]]), 0.85),
  fill('void', many(TRUNK_SHADE, [[246, 138], [337, 139, 1, 1.15]]), 0.5),
  line('void', 1.2, many(BARK, TRUNKS)),
  line('wood', 0.8, many('M-11 -130L-7 -64L-9 -24M-12 -16L-16 -5', [[249, 138], [333, 139, 1, 1.15]])),
  // Rami con le foglie
  line('void', 5, 'M254 62Q272 50 284 32M238 46Q222 40 212 26M322 58Q306 54 300 40M344 74Q364 66 372 46'),
  line('woodMid', 2.2, 'M254 61Q271 49 283 32M238 45Q222 39 212 26M322 57Q306 53 300 40M344 73Q363 65 371 46'),
  fill('leafDark', spread(32, 17, (i, roll) =>
    at(LEAF, [284, 212, 300, 372][i % 4] + roll(-16, 14), [34, 28, 42, 48][i % 4] + roll(-12, 10), roll(1, 2) * (i % 2 ? 1 : -1)))),
  fill('leafMid', spread(22, 23, (i, roll) =>
    at(LEAF, [282, 210, 298, 370][i % 4] + roll(-14, 10), [30, 24, 38, 44][i % 4] + roll(-10, 6), roll(0.8, 1.5) * (i % 2 ? 1 : -1))), 0.8),
  // Cavo nel tronco, con due occhi, e un cuore inciso
  fill('void', disc(247, 84, 6, 9)),
  line('wood', 1, 'M241.6 88Q239 78 246 74.6'),
  fill('gold', disc(244.6, 83, 1.5) + disc(249.6, 83, 1.5)),
  fill('void', rect(244.4, 81.8, 0.9, 2.4) + rect(249.2, 81.8, 0.9, 2.4)),
  line('woodLight', 0.9, 'M335 100L330.6 95.4Q330 92 332.8 92Q334.6 92.4 335 94.4Q335.8 92 338 92Q340.6 92.8 339.4 95.6ZM328 99L342 91.6'),
  // Edera, muschio e funghi a mensola
  line('leafDark', 2, 'M240 138Q236 120 244 108Q250 98 240 88M346 138Q350 116 342 104'),
  fill('leafMid', many(LEAF, [[241, 128, 0.8], [240, 118, -0.8], [246, 106, 0.8], [246, 98, -0.8], [348, 126, 0.8], [348, 116, -0.8], [344, 108, 0.8]])),
  fill('flameDark', 'M255 108Q262 104 265 109L255 111ZM256 117Q264 113 267 118L256 120ZM322 86Q314 82 311 87L322 89Z'),
  line('flameLight', 0.8, 'M256 107.6Q261 105 264.4 108.6M257 116.6Q263 114 266.4 117.6M321 85.6Q315 83 311.8 86.6'),
  // Cespugli
  fill('void', 'M156 140Q154 128 164 128Q168 118 178 123Q188 118 192 128Q202 128 202 140ZM272 140Q272 126 284 128Q292 118 302 126Q314 126 314 140ZM364 140Q364 128 376 126Q386 116 400 122V140Z', 0.75),
  fill('leafDark', 'M160 140Q159 130 167 131Q171 121 179 126Q187 122 190 131Q198 131 199 140ZM276 140Q276 129 286 131Q293 121 301 129Q310 129 311 140ZM368 140Q368 131 378 129Q387 120 400 126V140Z'),
  line('leafMid', 1.2, 'M165 134Q166 131 169 133M172 128Q174 125 178 127M182 130Q185 127 188 131M176 135Q179 132 182 135M281 134Q283 131 287 133M291 128Q294 125 298 128M297 135Q301 131 305 134M374 133Q377 130 380 132M385 127Q389 123 393 126M388 134Q391 131 395 134'),
  fill('blood', disc(171, 133, 1.2) + disc(187, 134, 1.2) + disc(181, 129, 1) + disc(289, 134, 1.2) + disc(301, 131, 1.2) + disc(382, 134, 1.2) + disc(392, 130, 1.2)),
  // Terreno
  fill('woodDark', rect(0, 138, 400, 22)),
  fill('leafDark', 'M0 137Q20 135 44 137Q80 135 120 137.4Q170 134 210 137Q260 134 310 137Q360 134 400 137V143Q388 147 380 143Q362 149 350 144Q330 148 318 143Q296 149 280 143Q262 147 244 143Q228 149 214 144Q190 148 178 143Q152 148 140 143Q116 147 98 143Q74 147 60 143Q36 147 18 143Q8 146 0 143Z'),
  line('leafMid', 1.2, 'M0 137.4Q20 135.4 44 137.4Q80 135.4 120 137.8Q170 134.4 210 137.4Q260 134.4 310 137.4Q360 134.4 400 137.4', ),
  fill('leafMid', whole(tufts(0, 400, 26, 139, 8, 41)), 0.75),
  fill('leaf', tufts(150, 400, 9, 140, 6, 77), 0.55),
  // Sentiero: pietre consumate, radici, foglie cadute
  fill('void', spread(15, 3, (i, roll) => at('M-8 0L-5 -3H6L9 0L6 2.6H-6Z', 14 + i * 26.5, roll(148, 156), roll(0.8, 1.3))), 0.55),
  fill('steelMid', spread(15, 3, (i, roll) => at('M-7.4 -0.8L-5 -3.4H6L8.4 -0.6L5.6 1.6H-5.6Z', 14 + i * 26.5, roll(148, 156), roll(0.8, 1.3))), 0.6),
  line('steel', 0.8, spread(15, 3, (i, roll) => at('M-6.4 -1.6L-4.6 -3H3M0 -3L1.6 -0.6', 14 + i * 26.5, roll(148, 156), roll(0.8, 1.3)))),
  line('woodMid', 2, 'M222 139Q206 143 198 150M268 139Q282 144 286 152M306 140Q294 146 292 154M362 140Q376 146 388 146'),
  fill('flameDark', spread(14, 61, (i, roll) => at(LEAF, 12 + i * 28 + roll(-6, 6), roll(146, 158), roll(0.6, 1) * (i % 2 ? 1 : -1))), 0.85),
  // Funghi e felci
  fill('bone', many(MUSHROOM, MUSHROOMS)),
  fill('bloodMid', many(CAP, MUSHROOMS)),
  fill('blood', many('M-4 -5Q-3 -9 0 -9.4Q2 -9 1 -5.4Z', MUSHROOMS)),
  fill('boneLight', many('M-2.4 -7H-1V-5.8H-2.4ZM1.4 -8H2.6V-6.8H1.4ZM2.8 -5.4H4V-4.4H2.8Z', MUSHROOMS)),
  fill('void', many(FERN, [[168, 162, 1], [226, 162, -1.1, 1.1], [316, 162, 1.2], [394, 162, 0.35, 1.2]]), 0.85),
  line('leafDark', 1.4, many('M0 0Q-3 -9 -13 -14M0 0Q-1 -12 2 -20M1 0Q6 -8 15 -10', [[168, 161], [226, 161, -1.1, 1.1], [316, 161, 1.2]])),
];

const MOON: readonly Shape[] = [
  fill('sky', disc(-72, 30, 34), 0.07),
  fill('sky', disc(-72, 30, 24), 0.1),
  fill('steelLight', disc(-72, 30, 13)),
  fill('ink', 'M-84 30Q-83 18 -72 17.6Q-64 18 -61 24Q-72 22 -77 30Q-79 36 -76 41Q-84 38 -84 30Z'),
  fill('steel', disc(-68, 27, 2.6, 2.2) + disc(-74, 35, 1.8) + disc(-65, 35, 2.2, 1.6) + disc(-72, 24, 1.2)),
  fill('steelDark', 'M-112 38Q-100 31 -92 35Q-82 29 -70 35Q-58 34 -48 40Q-70 44 -112 38Z', 0.85),
];

/** La casa nell'albero, a sinistra */
export const TREE_HOUSE: readonly Shape[] = [
  fill('void', 'M-200 141Q-190 134 -184 128L-178 96L-182 48L-200 0H-132L-146 50L-146 100L-138 126Q-130 136 -114 141Q-160 144 -200 141Z'),
  fill('woodDark', 'M-200 139L-182 129L-175 96L-179 48L-196 0H-138L-149 50L-149 101L-141 128L-126 139Z'),
  fill('woodMid', 'M-196 139L-180 129L-173 96L-177 48L-192 0H-178L-168 48L-166 96L-172 128L-182 139Z'),
  fill('void', 'M-126 139L-141 128L-149 101L-149 50L-138 0H-148L-157 50L-156 104L-150 130L-140 139Z', 0.45),
  line('void', 1.2, 'M-170 8L-165 40L-167 60M-160 20L-162 44M-176 70L-172 92M-154 60L-155 78M-188 134L-178 124L-174 110M-146 124L-138 134M-184 20L-178 38'),
  line('wood', 0.9, 'M-189 2L-175 48L-171 96L-178 128L-190 138M-181 60L-177 84'),
  fill('void', 'M-172 139V116Q-171 104 -162 104Q-152 104 -152 116V139Z'),
  fill('woodMid', 'M-170 139V116Q-169 106 -162 106Q-154 106 -154 116V139Z'),
  fill('wood', 'M-170 139V116Q-169 106 -163 106V139Z'),
  line('woodDark', 1, 'M-166 108V139M-162 106V139M-158 107V139'),
  line('goldMid', 1.3, 'M-170 114H-165M-170 130H-165'),
  fill('gold', disc(-157, 124, 1.3)),
  fill('void', disc(-162, 84, 7.6)),
  fill('goldMid', disc(-162, 84, 6)),
  fill('gold', 'M-167 81Q-165 78.4 -162.8 78.4V83.2H-167.4ZM-161.2 78.4Q-158 79 -157 82V83.2H-161.2Z'),
  line('woodDark', 1.5, 'M-162 78V90M-168 84H-156'),
  fill('wood', 'M-172 93H-152L-154 96H-170Z'),
  fill('leafMid', 'M-170 93Q-169 89 -167 92Q-165 88 -163 92Q-160 88 -158 92Q-156 89 -154 93Z'),
];

/** L'albero ritorto con la civetta, a destra */
const OWL_TREE: readonly Shape[] = [
  fill('void', 'M120 141Q134 138 140 130L146 104L140 74L148 44L142 0H172L166 40L160 72L168 104L172 128Q180 138 190 141Q156 145 120 141Z'),
  fill('woodDark', 'M130 140L143 131L149 104L143 74L151 44L146 0H168L163 40L157 72L165 104L169 129L182 140Z'),
  fill('woodMid', 'M133 140L145 131L151 104L145 74L153 44L148 0H154L158 44L151 74L157 104L152 130L144 140Z', 0.9),
  line('void', 1.1, 'M160 6L161 38L154 66M156 90L161 110L158 128M150 60L148 74M164 116L168 132'),
  line('void', 6, 'M150 49Q128 45 112 33'),
  line('woodMid', 3, 'M151 48Q128 44 112 32.6'),
  line('void', 2.6, 'M124 40Q116 43 110 43'),
  fill('leafDark', many(LEAF, [[112, 33, -1.8], [110, 43, -1.5], [118, 35, 1.4], [115, 31, 1.5], [128, 43, -1.5], [104, 35, 1.2]])),
  fill('void', 'M121 39Q119 23 123 19L127 22H132L136 19Q140 25 137 39L133 44H125Z'),
  fill('wood', 'M123 38Q121 25 124 22L127 24H132L135 22Q138 27 135 38L132 42H126Z'),
  fill('bone', 'M125.6 33Q129 30 133 33L132 40H126.6Z'),
  line('woodMid', 0.9, 'M127.4 34.6L129 36L130.6 34.6M127.6 37.6L129.2 39L130.8 37.6'),
  fill('goldLight', disc(126.6, 27.6, 2.2) + disc(132, 27.6, 2.2)),
  fill('void', disc(127, 27.8, 1) + disc(131.6, 27.8, 1)),
  fill('flame', 'M128.4 29.6H130.2L129.3 32Z'),
];

/** Lucciole: l'alone e' nel disegno, non si accendono e non si spengono */
const flies = (seed: number, size: number) =>
  spread(15, seed, (i, roll) => disc(-690 + i * 98 + roll(-30, 30), roll(84, 146), size));

export const FOREST: Scene = {
  tile: TILE,
  center: [...MOON, ...TREE_HOUSE, ...OWL_TREE],
  live: drifting([
    { move: 'rq-drift-fireflies-a', shapes: [{ d: flies(13, 5), fill: 'leaf', opacity: 0.16 }, { d: flies(13, 1.6), fill: 'goldLight' }] },
    { move: 'rq-drift-fireflies-b', shapes: [{ d: flies(57, 4), fill: 'leaf', opacity: 0.14 }, { d: flies(57, 1.2), fill: 'gold' }] },
  ]),
};
