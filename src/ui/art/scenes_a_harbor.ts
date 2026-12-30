import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { HARBOR_CENTER } from './scenes_a_harbor_ships';
import { at, disc, fill, line, many, rect, type Spot, spread } from './scenes_a_kit';
import { drifting } from './scenes_a_live';

/** Casa di porto, base a y=0, larga 30: si allunga e si specchia */
const HOUSE = 'M-15 0V-30L-18 -30L0 -46L18 -30H15V0Z';
const HOUSE_LIT = 'M-15 0V-30H-6V0ZM-17 -30.6L0 -46L-4 -30.6Z';
const PANES = 'M-10 -24H-5V-17H-10ZM4 -24H9V-17H4ZM-10 -11H-5V-4H-10Z';
const HOUSES: readonly Spot[] = [
  [190, 119, 0.8, 0.9], [216, 119, 0.9, 1.25], [247, 119, 1, 0.95], [276, 119, 0.85, 1.4], [306, 119, 1.05, 1.1], [338, 119, 0.9, 1.5], [368, 119, 0.95, 1.1], [390, 119, 0.5, 1.3],
];

const BARREL = 'M-8 0Q-11 -10 -8 -20H8Q11 -10 8 0Z';
const BARRELS: readonly Spot[] = [[256, 141], [276, 141], [266, 122, 0.95]];
const CRATE = 'M-11 0V-20H11V0Z';
const CRATES: readonly Spot[] = [[318, 141, 1.1], [343, 141, 1], [330, 119, 0.95]];
const BOLLARD = 'M-5 0V-12H-7V-17H7V-12H5V0Z';
const BOLLARDS: readonly Spot[] = [[204, 142], [386, 142]];
const FISH = 'M-8 0Q-3 -4.4 4 -1L8 -3.6L7 0L8 3.6L4 1Q-3 4.4 -8 0Z';

const planks = (y: number, seed: number, count: number) =>
  spread(count, seed, (i, roll) => `M${roll(-8, 8) + (400 / count) * (i + 0.5)} ${y}V${y + 6}`);

const TILE: readonly Shape[] = [
  // Cielo dell'ora blu
  fill('night', rect(0, 0, 400, 160)),
  fill('skyDark', 'M0 18Q70 18 140 26Q230 36 300 24Q350 16 400 20V140H0Z', 0.4),
  fill('skyDark', 'M0 52Q60 52 140 58Q240 66 310 54Q360 48 400 52V140H0Z', 0.5),
  fill('manaMid', 'M0 80Q80 80 160 84Q260 88 400 78V140H0Z', 0.24),
  fill('flameDark', 'M0 98Q90 98 200 100Q300 102 400 97V140H0Z', 0.28),
  fill('steelMid', 'M60 36Q72 27 88 31Q102 22 120 30Q140 27 152 37Q110 42 60 36ZM206 20Q220 12 236 17Q252 9 270 17Q290 15 300 23Q250 28 206 20ZM318 48Q332 40 350 44Q366 38 384 48Q350 53 318 48Z', 0.5),
  fill('steel', 'M66 35Q74 28 88 32Q102 23 119 31Q100 29 90 35ZM212 19Q222 13 236 18Q252 10 268 18Q252 16 240 21ZM324 47Q334 41 350 45Q340 45 334 49Z', 0.45),
  fill('ink', spread(16, 33, (_, roll) => rect(roll(4, 392), roll(2, 34), 1.1, 1.1)), 0.45),
  // Promontorio e case accese
  fill('steelDark', 'M130 112L156 104L176 106L200 92L232 84L262 88L292 74L330 66L362 74L400 64V120H130Z', 0.9),
  fill('steelMid', 'M200 92L232 84L262 88L292 74L330 66L362 74L400 64V70L364 80L330 72L292 80L262 94L232 90Z', 0.35),
  fill('night', many(HOUSE, HOUSES)),
  fill('steelDark', many('M-13 0V-29H13V0Z', HOUSES)),
  fill('steelMid', many(HOUSE_LIT, HOUSES), 0.7),
  fill('bloodDark', many('M-15 -31.6L0 -45L15 -31.6Z', HOUSES.filter((_, i) => i % 3 !== 1)), 0.9),
  line('night', 0.7, many('M-10 -35H10M-6 -39H6M-3 -42.6H3', HOUSES)),
  fill('gold', many(PANES, HOUSES.filter((_, i) => i % 2 === 0)), 0.75),
  fill('goldDark', many(PANES, HOUSES.filter((_, i) => i % 2 === 1))),
  line('night', 0.7, many('M-7.5 -24V-17M6.5 -24V-17M-7.5 -11V-4M-10 -20.5H-5M4 -20.5H9', HOUSES)),
  fill('night', rect(222, 64, 4, 9) + rect(284, 58, 4, 10) + rect(344, 50, 4, 10) + rect(374, 72, 4, 8)),
  // Mare
  fill('skyDark', rect(0, 116, 400, 24)),
  fill('night', 'M0 116H400V119Q300 122 200 119Q100 122 0 119Z', 0.45),
  fill('skyMid', spread(34, 6, (i, roll) => at('M-9 0Q0 -1.6 9 0Q0 1.4 -9 0Z', 12 + i * 11.4, roll(120, 135), roll(0.5, 1.2))), 0.5),
  fill('gold', spread(18, 44, (_, roll) => at('M-5 0Q0 -1.2 5 0Q0 1.2 -5 0Z', roll(186, 392), roll(121, 134), roll(0.5, 1))), 0.4),
  // Barca ormeggiata
  { d: 'M210 122Q214 134 224 136H252Q262 134 268 119Q240 126 210 122Z', fill: 'void', stroke: 'void', width: 2.4 },
  fill('woodMid', 'M210 122Q214 134 224 136H252Q262 134 268 119Q240 126 210 122Z'),
  fill('bloodMid', 'M210 122Q240 126 268 119L266 123Q240 129.6 212 126Z'),
  line('wood', 1, 'M214 129Q240 133 262 127M219 133Q240 135.4 257 131.6'),
  // Merci sul molo
  { d: many(BARREL, BARRELS) + many(CRATE, CRATES) + many(BOLLARD, BOLLARDS), fill: 'void', stroke: 'void', width: 3 },
  fill('woodMid', many(BARREL, BARRELS)),
  fill('wood', many('M-8 0Q-11 -10 -8 -20H-1V0Z', BARRELS)),
  fill('woodLight', many('M-7.6 -1Q-10 -10 -7.6 -19H-5.4Q-7.4 -10 -5.4 -1Z', BARRELS)),
  line('woodDark', 0.9, many('M-3 -20Q-4.4 -10 -3 0M2 -20Q2.6 -10 2 0M6 -20Q7.6 -10 6 0', BARRELS)),
  line('steelMid', 2, many('M-9.2 -15.4H9.2M-9.2 -4.6H9.2', BARRELS)),
  line('steelLight', 0.7, many('M-8.8 -16H-2M-8.8 -5.2H-2', BARRELS)),
  fill('wood', many(CRATE, CRATES)),
  fill('woodLight', many('M-11 0V-20H11L9 -18H-9V-2Z', CRATES), 0.8),
  fill('woodDark', many('M11 0V-20L8.6 -17.6V-2.4H-8.6L-11 0Z', CRATES), 0.8),
  line('woodDark', 1, many('M-8 -13H8M-8 -7H8', CRATES)),
  line('woodMid', 2.4, many('M-7.6 -3L7.6 -17', CRATES)),
  fill('bloodMid', at('M0 -4L1.2 -1.2L4 -1L1.8 0.8L2.6 3.8L0 2L-2.6 3.8L-1.8 0.8L-4 -1L-1.2 -1.2Z', 330, 110, 1)),
  fill('steelMid', many(BOLLARD, BOLLARDS)),
  fill('steel', many('M-5 0V-12H-7V-17H-3V0Z', BOLLARDS)),
  line('bone', 2, 'M197 134H211M197 137H211M379 134H393M379 137H393'),
  line('boneDark', 1.6, 'M211 137Q226 148 240 139M379 137Q366 150 358 141'),
  // Pesce in cassetta, corda, ancora
  fill('steelLight', at(FISH, 312, 118.4, 0.8) + at(FISH, 322, 97.6, 0.7) + at(FISH, 336, 98, -0.75)),
  fill('skyMid', at('M-7 -0.4Q-3 -4 4 -1L5 -0.6Q-2 -1 -7 -0.4Z', 322, 97.6, 0.7) + at('M-7 -0.4Q-3 -4 4 -1L5 -0.6Q-2 -1 -7 -0.4Z', 336, 98, -0.75)),
  fill('void', disc(317.8, 97, 0.7) + disc(340.4, 97.4, 0.7)),
  line('void', 6, 'M362 141L372 112M357 129Q354 141 363 141.6Q374 143 377 134'),
  line('steelMid', 3, 'M362 141L372 112M357 129Q354 141 363 141.6Q374 143 377 134M365 116L376 119.6'),
  line('steelLight', 1, 'M361 139L371 112M357 130Q355 139 361 140.6'),
  line('steelMid', 1.8, 'M370 110Q369 105.6 373 105.4Q376.4 106 375 110Q373 112 370 110Z'),
  // Molo: assi, chiodi, pali
  fill('void', rect(0, 137, 400, 23)),
  fill('woodMid', rect(0, 138, 400, 14.6)),
  fill('wood', rect(0, 138, 400, 3.4) + rect(0, 143, 400, 3.8), 0.75),
  line('woodLight', 1, 'M0 138.6H400'),
  line('woodDark', 1.2, `M0 142.2H400M0 147.4H400${planks(138.6, 2, 9)}${planks(142.4, 8, 8)}${planks(147, 21, 9)}`),
  line('woodDark', 0.8, spread(26, 90, (i, roll) => at('M-7 0Q0 -1.4 7 0', 14 + i * 14.6, [140.6, 145, 150][i % 3], roll(0.7, 1.3), 1))),
  fill('steelLight', spread(26, 62, (i, roll) => rect(8 + i * 15 + roll(-3, 3), [139.8, 144.2, 149.2][i % 3], 1, 1)), 0.7),
  fill('woodDark', rect(0, 152.6, 400, 3)),
  fill('skyDark', rect(0, 155.6, 400, 4.4), 0.8),
  fill('woodDark', many('M-6 0V-14H6V0Z', [[36, 160], [120, 160], [204, 160], [290, 160], [372, 160]])),
  fill('woodMid', many('M-6 0V-14H-2V0Z', [[36, 160], [120, 160], [204, 160], [290, 160], [372, 160]])),
  fill('leafDark', many('M-6 0V-4Q-3 -6 0 -4Q3 -6 6 -3V0Z', [[36, 160], [120, 160], [204, 160], [290, 160], [372, 160]])),
  line('skyMid', 1, spread(20, 71, (i, roll) => `M${10 + i * 19.6} ${roll(157, 159)}H${19 + i * 19.6}`)),
];

const glints = (seed: number, from: number) =>
  spread(26, seed, (i, roll) => at('M-7 0Q0 -1 7 0Q0 1 -7 0Z', from + i * 56 + roll(-16, 16), roll(119, 135), roll(0.6, 1.4), 1));

const GULL = 'M-10 -3Q-5 -7 0 -1Q5 -7 10 -3Q5 -4 1 2H-1Q-5 -4 -10 -3Z';

export const HARBOR: Scene = {
  tile: TILE,
  center: HARBOR_CENTER,
  live: drifting([
    { move: 'rq-drift-tide', shapes: [{ d: glints(17, -700), fill: 'sky', opacity: 0.4 }] },
    { move: 'rq-drift-gulls', shapes: [{ d: many(GULL, [[-104, 26, 0.8], [-84, 34, 0.55], [92, 22, 0.6], [-560, 30, 0.9], [-600, 40, 0.6], [588, 28, 0.8]]), fill: 'steelLight', opacity: 0.8 }] },
  ]),
};
