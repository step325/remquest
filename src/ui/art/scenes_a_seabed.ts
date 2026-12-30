import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { at, disc, fill, line, many, rect, type Spot, spread, whole } from './scenes_a_kit';
import { drifting } from './scenes_a_live';
import { SEABED_CENTER } from './scenes_a_seabed_relics';

const FISH = 'M-9 0Q-4 -5 4 -1.4L9 -4.6L7.6 0L9 4.6L4 1.4Q-4 5 -9 0Z';
const FISH_LIT = 'M-8 -0.6Q-3 -4.2 3.6 -1.2Q-2 -1.4 -8 -0.6Z';
const SHOAL: readonly Spot[] = [[236, 62, 0.8], [252, 56, 0.7], [250, 69, 0.75], [267, 63, 0.7], [270, 73, 0.6], [283, 66, 0.6]];
const LONERS: readonly Spot[] = [[348, 78, 1.5], [226, 104, -0.9], [386, 40, -0.9]];

/** Un'alga a nastro, base a y=0, alta 60 */
const KELP = 'M-3 0Q-8 -14 -2 -26Q4 -38 -3 -50Q-4 -56 0 -62Q3 -54 4 -48Q9 -36 3 -25Q-2 -14 4 0Z';
const KELPS: readonly Spot[] = [[166, 141, 1, 1.1], [214, 141, 1, 1.5], [225, 141, -0.8, 1.05], [308, 141, 1, 1.7], [320, 141, -1, 1.2], [388, 141, 1, 1.9]];
const LEAVES = 'M-3 -10Q-12 -12 -13 -20Q-6 -18 -3 -12ZM2 -24Q11 -26 13 -34Q5 -33 2 -27ZM-2 -36Q-10 -40 -10 -47Q-4 -45 -1 -39Z';

/** Corallo a rami: solo tratti, cosi' ha lo spessore che serve */
const BRANCHES = 'M0 0V-14M0 -8Q-9 -12 -10 -24M0 -12Q8 -16 9 -30M-10 -18Q-16 -20 -17 -28M9 -22Q15 -24 16 -32M0 -14Q-3 -24 0 -36M4 -17Q3 -26 5 -32M-6 -13Q-6 -22 -4 -29';
const CORALS: readonly Spot[] = [[196, 141, 1, 0.9], [342, 141, 1.2, 1.15]];
const TUBES = 'M-12 0V-22Q-8 -25 -4 -22V0ZM-4 0V-34Q0.6 -37 5 -34V0ZM5 0V-16Q8.6 -19 12 -16V0Z';
const TUBE_HOLES = 'M-11 -22Q-8 -24 -5 -22Q-8 -20 -11 -22ZM-3 -34Q0.6 -36 4 -34Q0.6 -32 -3 -34ZM6 -16Q8.6 -18 11 -16Q8.6 -14 6 -16Z';
const STAR = 'M0 -6L1.8 -2L6 -1.6L2.8 1.2L4 5.4L0 3L-4 5.4L-2.8 1.2L-6 -1.6L-1.8 -2Z';

const JELLY = 'M-9 0Q-9 -11 0 -11.4Q9 -11 9 0Q6 -2.4 4 0Q2 -2.4 0 0Q-2 -2.4 -4 0Q-6 -2.4 -9 0Z';
const JELLY_ARMS = 'M-6 0Q-8 6 -5 11Q-3 15 -6 19M-2 0Q-3 7 0 12Q2 17 -1 23M2 0Q4 6 2 11Q1 16 4 21M6 0Q8 5 6 10Q5 13 8 17';
const JELLIES: readonly Spot[] = [[148, 28, 0.7], [330, 30, 1.1], [364, 50, 0.6]];

const TILE: readonly Shape[] = [
  // Acqua: piu' chiara verso la superficie
  fill('night', rect(0, 0, 400, 160)),
  fill('skyDark', rect(0, 0, 400, 160), 0.62),
  fill('skyMid', 'M0 0H400V36Q340 42 270 34Q200 28 130 38Q70 42 0 40Z', 0.24),
  fill('skyMid', 'M0 0H400V18Q340 24 270 16Q190 12 120 20Q60 22 0 22Z', 0.24),
  fill('night', 'M0 92Q80 92 170 98Q280 104 400 90V160H0Z', 0.4),
  // Raggi che scendono storti
  fill('sky', 'M36 0H62L24 138H0V122ZM120 0H138L92 138H58ZM210 0H250L196 138H142ZM300 0H314L284 138H256ZM352 0H388L348 138H300Z', 0.08),
  fill('ink', spread(12, 91, (_, roll) => rect(roll(4, 392), roll(20, 130), 1.1, 1.1)), 0.28),
  // La balena, molto lontana
  fill('night', 'M206 40Q214 24 246 22Q282 21 302 34Q312 38 322 28Q324 22 334 21Q330 29 332 33Q338 36 338 42Q328 39 322 40Q306 48 284 49Q276 58 266 58Q269 53 268 50Q232 52 206 40Z', 0.5),
  line('skyMid', 0.8, 'M210 41Q236 47 268 45M216 44Q238 50 262 48'),
  fill('skyLight', disc(224, 36, 0.9), 0.7),
  // Citta' sommersa e montagne
  fill('steelDark', 'M0 112Q40 112 70 106L92 96L110 104L136 90L160 100L190 84L214 98L246 86L276 100L310 82L344 98L372 88L400 94V140H0Z', 0.6),
  fill('steelDark', 'M56 120V94H52V90H92V94H88V120H82V96H77V120H71V96H66V120ZM112 120V88Q112 74 128 74Q144 74 144 88V120ZM126 74V66H130V74ZM214 120V80H210V75H238V80H234V120ZM282 120V92Q282 80 296 80Q310 80 310 92V120ZM354 120V84H350V80H382V84H378V120Z', 0.9),
  fill('skyMid', 'M56 94H59V120H56ZM112 88Q112 74 128 74Q116 78 116 90V120H112ZM214 80H218V120H214ZM282 92Q282 80 296 80Q286 84 286 93V120H282ZM354 84H358V120H354Z', 0.3),
  fill('night', 'M122 120V104Q122 98 128 98Q134 98 134 104V120ZM220 88H228V98H220ZM220 104H228V120H220ZM291 120V108Q291 103 296 103Q301 103 301 108V120ZM362 92H371V102H362Z', 0.7),
  fill('skyDark', 'M0 122Q70 122 130 116Q200 112 260 122Q330 130 400 118V140H0Z', 0.65),
  line('skyMid', 0.9, 'M0 122Q70 122 130 116Q200 112 260 122Q330 130 400 118'),
  // Banco di pesci, solitari e meduse
  fill('sky', many(FISH, SHOAL), 0.75),
  fill('skyLight', many(FISH_LIT, SHOAL), 0.8),
  fill('void', many(rect(-6.4, -1.4, 1.4, 1.4), SHOAL)),
  { d: many(FISH, LONERS), fill: 'void', stroke: 'void', width: 2.4 },
  fill('flame', many(FISH, LONERS)),
  fill('flameLight', many(FISH_LIT, LONERS)),
  fill('boneLight', many('M-3 -3.2Q-1.6 0 -3 3.2L-1 2.8Q0 0 -1 -2.8ZM3 -1.6V1.6L4.4 1.6V-1.6Z', LONERS)),
  fill('void', many(disc(-6, -0.6, 0.8), LONERS)),
  line('mana', 1, whole(many(JELLY_ARMS, JELLIES))),
  fill('manaMid', many(JELLY, JELLIES)),
  fill('mana', many('M-8 -1Q-8 -10 0 -10.6Q3 -10.4 5 -8Q-3 -8 -4 -1L-6 -2Z', JELLIES)),
  fill('manaLight', many('M-6.4 -4Q-6 -8.6 -1 -9.4Q-4.6 -7 -4.8 -4Z', JELLIES)),
  // Alghe
  fill('void', whole(many(KELP, KELPS.map(([x, y, sx = 1, sy = 1]): Spot => [x + 1.6, y, sx * 1.2, sy * 1.03]))), 0.6),
  fill('leafDark', whole(many(KELP, KELPS) + many(LEAVES, KELPS))),
  line('leafMid', 1.1, whole(many('M0 -2Q-5 -14 0.6 -26Q6 -38 0 -50V-58M-4 -11L-11 -18M3 -25L11 -32M-2 -37L-8.6 -44', KELPS))),
  // Rocce e coralli
  { d: 'M240 141L244 124L256 114L272 112L286 122L294 141Z', fill: 'void', stroke: 'void', width: 3 },
  fill('steelDark', 'M240 141L244 124L256 114L272 112L286 122L294 141Z'),
  fill('steelMid', 'M240 141L244 124L256 114L264 113L258 126L262 141Z'),
  line('steel', 1.1, 'M245 125L256 115L270 113M250 132L255 126M270 122L276 128L274 136'),
  line('void', 7.4, whole(many(BRANCHES, CORALS))),
  line('bloodMid', 4.6, whole(many(BRANCHES, CORALS))),
  line('blood', 2, whole(many(BRANCHES, CORALS))),
  { d: at(TUBES, 278, 124, 0.9) + at(TUBES, 362, 141, 1), fill: 'void', stroke: 'void', width: 3 },
  fill('goldMid', at(TUBES, 278, 124, 0.9) + at(TUBES, 362, 141, 1)),
  fill('gold', many('M-12 0V-22L-9.6 -23.4V0ZM-4 0V-34L-1 -35.4V0ZM5 0V-16L7 -17.4V0Z', [[278, 124, 0.9], [362, 141, 1]])),
  fill('goldDark', many(`${TUBE_HOLES}M-6 -21V0H-4V-22ZM3 -33V0H5V-34Z`, [[278, 124, 0.9], [362, 141, 1]])),
  // Elmo da palombaro, dimenticato
  { d: 'M300 141L303 134Q296 128 298 119Q302 108 314 108Q327 109 329 120Q330 129 324 134L328 141Z', fill: 'void', stroke: 'void', width: 3 },
  fill('goldDark', 'M300 141L303 134Q296 128 298 119Q302 108 314 108Q327 109 329 120Q330 129 324 134L328 141Z'),
  fill('goldMid', 'M300 141L303 134Q296 128 298 119Q302 108 314 108Q319 108 322 111Q308 112 306 122Q306 130 310 134L308 141Z'),
  line('goldLight', 1.1, 'M299.6 120Q303 110 313 109.4M302 139L305 134.6'),
  line('void', 1, 'M303 134.4H324M298.6 124L303 124'),
  fill('goldLight', disc(302, 137.6, 0.9) + disc(309, 138, 0.9) + disc(317, 138, 0.9) + disc(324.6, 137.6, 0.9)),
  fill('void', disc(315, 121, 7.6)),
  fill('skyMid', disc(315, 121, 5.8)),
  fill('skyLight', 'M310.4 121Q310.6 116.4 315 115.6Q312 118.6 312.4 123Z'),
  line('goldMid', 1.4, 'M315 114V128M308 121H322'),
  // Fondo di sabbia
  fill('skyDark', rect(0, 138, 400, 22)),
  fill('boneDark', 'M0 138Q50 138 100 136.6Q170 135 230 138.4Q300 141 350 137Q380 136 400 137V160H0Z', 0.62),
  line('bone', 1, 'M0 138Q50 138 100 136.6Q170 135 230 138.4Q300 141 350 137Q380 136 400 137'),
  fill('woodDark', 'M0 151Q60 151 120 148Q200 146 260 152Q330 156 400 149V160H0Z', 0.4),
  line('woodMid', 1, spread(13, 27, (i, roll) => at('M-14 0Q-7 -2.6 0 0Q7 2.6 14 0', 17 + i * 30, 143 + (i % 3) * 5.6, roll(0.6, 1), 1))),
  // Quello che la corrente ha lasciato
  fill('void', many(STAR, [[158, 152, 1.25], [288, 150, 1.25], [390, 153, 1]])),
  fill('flame', many(STAR, [[158, 151.4], [288, 149.4], [390, 152.6, 0.8]])),
  line('flameLight', 0.9, many('M0 -4V0L-3.6 -1M0 0L-2.4 3', [[158, 151.4], [288, 149.4], [390, 152.6, 0.8]])),
  fill('void', many('M-6 3Q-7 -4 0 -5Q7 -4 6 3Z', [[222, 153], [60, 156, 0.8], [336, 154, 0.9]])),
  fill('manaLight', many('M-5 2Q-5.6 -3.6 0 -4Q5.6 -3.6 5 2Z', [[222, 153], [60, 156, 0.8], [336, 154, 0.9]])),
  line('manaMid', 0.8, many('M0 2L-3 -3M0 2V-3.6M0 2L3 -3', [[222, 153], [60, 156, 0.8], [336, 154, 0.9]])),
  fill('steelDark', spread(10, 8, (i, roll) => at('M-4 0L-2 -3H2L4 0L2 1.6H-3Z', 20 + i * 39, roll(144, 158), roll(0.6, 1.2)))),
  fill('gold', disc(250, 148, 1.6) + disc(256, 151, 1.6) + disc(243, 152, 1.4)),
];

/** Bolle da un capo all'altro: 200 di corsa, il disegno e' ripetuto due volte */
function bubbles(seed: number, shift: number): string {
  const one = spread(22, seed, (i, roll) => disc(-690 + i * 65 + roll(-24, 24), roll(4, 196), roll(1.2, 3)));
  return at(one, shift, 0) + at(one, shift, 200);
}

const float = (move: string, seed: number, shift: number) => ({
  move,
  shapes: [
    { d: bubbles(seed, shift), fill: 'sky', opacity: 0.45 },
    { d: bubbles(seed, shift - 0.7), fill: 'skyLight', opacity: 0.25 },
  ] as const,
});

export const SEABED: Scene = {
  tile: TILE,
  center: SEABED_CENTER,
  live: drifting([float('rq-drift-bubbles-a', 7, 0), float('rq-drift-bubbles-b', 53, 9)]),
};
