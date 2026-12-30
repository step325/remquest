import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { at, disc, fill, line, many, rect, type Spot, spread, tufts } from './scenes_a_kit';
import { drifting } from './scenes_a_live';

/** Lapide tonda, croce e stele: base a y=0 */
const ROUND = 'M-10 0V-20Q-10 -30 0 -30Q10 -30 10 -20V0Z';
const ROUND_IN = 'M-6 -4V-19Q-6 -26 0 -26Q6 -26 6 -19V-4Z';
const CROSS = 'M-3.4 0V-19H-11V-26H-3.4V-35H3.4V-26H11V-19H3.4V0Z';
const PLINTH = 'M-13 1V-4H-10V-6H10V-4H13V1Z';
const ROUNDS: readonly Spot[] = [[172, 139], [226, 140, -1.1, 1.05], [352, 139, 1.15, 1.2]];
const CROSSES: readonly Spot[] = [[199, 139, 1, 1.05], [386, 139, 0.95, 1.1]];

const bars = (seed: number) =>
  spread(27, seed, (i, roll) => at('M-1.2 0V-26L-2.8 -28L0 -34L2.8 -28L1.2 -26V0Z', 8 + i * 14.8, 139, 1, roll(0.94, 1.04)));

/** Un albero secco: solo rami, disegnati a tratti sempre piu' sottili */
const DEAD = 'M0 0Q-2 -24 2 -44Q4 -60 -2 -78';
/** Da vicino il tronco ha corpo e si assottiglia */
const DEAD_TRUNK = 'M-5 1Q-6.6 -24 -2.4 -44Q0 -60 -6 -84L-2 -80Q6 -62 5 -46Q2 -24 5 1Z';
const DEAD_LIMBS = 'M1 -40Q14 -48 18 -66M2 -50Q-14 -56 -20 -74M0 -66Q10 -74 10 -90';
const DEAD_TWIGS = 'M16 -58Q26 -62 30 -74M18 -64Q14 -76 18 -84M-14 -62Q-26 -62 -34 -70M-19 -72Q-16 -84 -22 -92M-2 -76Q-10 -86 -8 -98M10 -84Q18 -90 18 -100';
const far: readonly Spot[] = [[70, 118, 0.5], [148, 116, -0.6], [260, 118, 0.62], [340, 114, 0.5], [378, 120, -0.6]];

const TILE: readonly Shape[] = [
  // Cielo livido, a fasce
  fill('night', rect(0, 0, 400, 160)),
  fill('manaDark', 'M0 20Q60 20 110 30Q180 42 250 28Q330 16 400 30V140H0Z', 0.28),
  fill('manaDark', 'M0 58Q50 58 120 66Q200 74 270 60Q340 50 400 62V140H0Z', 0.4),
  fill('manaMid', 'M0 92Q70 92 140 96Q230 100 300 90Q360 86 400 94V140H0Z', 0.2),
  fill('steelMid', 'M96 24Q104 16 118 20Q130 12 146 19Q164 17 172 25Q140 30 96 24ZM218 44Q230 36 246 41Q262 33 280 41Q300 40 308 47Q262 52 218 44ZM322 18Q334 11 350 16Q366 11 382 20Q352 25 322 18Z', 0.35),
  fill('steelLight', spread(18, 9, (_, roll) => rect(roll(4, 392), roll(3, 50), 1.1, 1.1)), 0.4),
  // Colline con croci e alberi, appena staccate dal cielo
  fill('steelDark', 'M0 112Q60 112 120 116Q160 112 200 116Q260 108 310 118Q360 110 400 116V140H0Z'),
  line('steelDark', 3, many(DEAD, far)),
  line('steelDark', 1.6, many(DEAD_LIMBS, far)),
  line('steelDark', 0.9, many(DEAD_TWIGS, far)),
  fill('steelDark', many(CROSS, [[22, 114, 0.45], [44, 115, 0.4], [96, 117, 0.45], [122, 118, 0.5], [184, 117, 0.45], [232, 114, 0.5], [294, 117, 0.45], [364, 114, 0.5]]) + many(ROUND, [[32, 115, 0.4], [82, 117, 0.45], [110, 118, 0.42], [212, 116, 0.45], [280, 115, 0.4], [322, 118, 0.5]])),
  fill('manaMid', 'M0 124Q80 124 160 126Q260 122 400 126V140H0Z', 0.16),
  // Cancellata
  fill('night', bars(4) + rect(0, 112, 400, 2) + rect(0, 131, 400, 2)),
  line('steelMid', 0.7, spread(27, 4, (i) => `M${7.2 + i * 14.8} 113V138`) + 'M0 112H400M0 131H400'),
  // Mausoleo
  fill('void', 'M262 140V84H256V74L292 52L328 74V84H322V140Z'),
  fill('steelDark', 'M264 139V84H320V139ZM260 82V76L292 56L324 76V82Z'),
  fill('steelMid', 'M264 139V84H276V139ZM260 82V76L292 56V62L268 77V82ZM304 84H308V139H304Z'),
  fill('steel', 'M264 84H267V139H264ZM260 76L292 56V58.4L262 77Z', 0.8),
  fill('void', 'M280 139V104Q280 94 292 94Q304 94 304 104V139Z'),
  fill('steelMid', 'M282 139V104Q282 96 291.4 96V139ZM292.6 139V96Q302 96 302 104V139Z', 0.75),
  line('night', 1, 'M284.6 104V136M288 100V136M296 100V136M299.4 104V136M282 118H302M264 96H276M264 110H276M264 124H276M270 84V96M272 96V110M268 110V124M308 98H320M308 112H320M308 126H320M314 84V98'),
  fill('gold', disc(290, 119.6, 1.1) + disc(294, 119.6, 1.1)),
  fill('steel', 'M289 65L292 61L295 65V71H298V74H286V71H289Z'),
  fill('void', disc(290.8, 66.4, 0.8) + disc(293.4, 66.4, 0.8)),
  line('leafDark', 2.4, 'M318 139Q313 120 319 106Q323 94 316 86M262 78Q270 88 266 102'),
  fill('leafMid', spread(17, 31, (i, roll) => at('M0 0Q1 -3 4 -2Q4 1 0 0Z', (i < 11 ? 316 : 265) + roll(-3, 3), i < 11 ? 87 + i * 4.8 : 82 + (i - 11) * 3.6, i % 2 ? 1.1 : -1.1)), 0.8),
  // Lapidi: contorno, corpo, luce a sinistra, iscrizione
  { d: many(ROUND, ROUNDS) + many(CROSS, CROSSES) + many(PLINTH, [...ROUNDS, ...CROSSES]), fill: 'void', stroke: 'void', width: 3 },
  fill('steelMid', many(ROUND, ROUNDS) + many(CROSS, CROSSES)),
  fill('steelDark', many('M4 0V-28Q10 -27 10 -20V0Z', ROUNDS) + many('M1.4 0V-35H3.4V-26H11V-19H3.4V0Z', CROSSES)),
  line('steel', 1.4, many('M-9 -2V-20Q-9 -28.6 0 -29', ROUNDS) + many('M-2.6 -3V-20M-10.2 -20V-25.2H-2.6V-34H2', CROSSES)),
  fill('steelDark', many(ROUND_IN, ROUNDS), 0.8),
  line('steel', 1, many('M-3 -21H3M-4 -17H4M-3 -13H2M-4 -9H3', ROUNDS)),
  line('void', 1, many('M8 -22L4 -17L6 -13L2 -9M-9 -9L-6 -7', ROUNDS) + many('M3 -32L0 -28L2 -25M-3 -9L0 -6L3 -7', CROSSES)),
  fill('steelMid', many(PLINTH, [...ROUNDS, ...CROSSES])),
  line('steel', 1, many('M-12.4 -3.4H-9.6V-5.4H9', [...ROUNDS, ...CROSSES])),
  fill('leafDark', many('M-13 1Q-12 -4 -8 -2Q-6 -8 -2 -3Q2 -6 4 1ZM-10 -27Q-8 -31 -3 -30Q-6 -26 -8 -22Z', ROUNDS)),
  // Fossa aperta, terra smossa e pala
  fill('void', 'M224 141L236 137H256L262 142Z'),
  fill('woodDark', 'M212 142Q216 132 224 134Q230 127 238 133Q246 131 248 141Z'),
  line('woodMid', 1.2, 'M217 138Q219 135 222 136M226 135Q230 131 233 133M236 137L240 135'),
  line('void', 4, 'M242 137L250 104'),
  line('wood', 2, 'M242 137L250 104M246.6 103L253.6 104.8'),
  fill('steel', 'M238 131L246 133L243 143L238.6 144L236 140Z'),
  // Candele, teschio e fiori appassiti
  fill('bone', rect(182, 133, 3, 6) + rect(187, 130, 3, 9) + rect(336, 132, 3, 7)),
  fill('flame', many('M0 0Q-2 -3 0 -6Q2.4 -3 0 0Z', [[183.5, 133], [188.5, 130], [337.5, 132]])),
  fill('goldLight', many('M0 -0.6Q-1 -2 0 -3.4Q1 -2 0 -0.6Z', [[183.5, 133], [188.5, 130], [337.5, 132]])),
  fill('flame', disc(186, 128, 10) + disc(337.5, 128, 8), 0.12),
  line('leafMid', 1, 'M366 139L370 131M368 139L374 133M370 139L377 136'),
  fill('bloodMid', disc(370, 130, 1.8) + disc(374.6, 132.4, 1.6) + disc(378, 135.4, 1.6)),
  // Terreno
  fill('night', rect(0, 138, 400, 22)),
  fill('leafDark', 'M0 138Q40 136 80 138Q130 135 180 138.4Q240 135 300 138Q350 136 400 138V144Q370 149 340 144Q310 149 270 144Q230 150 200 144Q160 149 130 144Q90 150 60 144Q30 148 0 145Z', 0.75),
  line('leafMid', 1, 'M0 138Q40 136 80 138Q130 135 180 138.4Q240 135 300 138Q350 136 400 138'),
  fill('leafMid', tufts(0, 400, 36, 139.6, 6, 19), 0.6),
  fill('steelDark', spread(17, 12, (i, roll) => at('M-9 0L-6 -3.6H6L10 0L6 3H-7Z', 12 + i * 23.4, roll(149, 156), roll(0.8, 1.3))), 0.95),
  line('steelMid', 0.9, spread(17, 12, (i, roll) => at('M-8 -0.4L-5.4 -3H5M-1 -3L1 0L-1 2.4', 12 + i * 23.4, roll(149, 156), roll(0.8, 1.3)))),
  line('boneDark', 1.8, 'M154 154L163 151M286 155L295 153M322 150L328 155'),
  fill('bone', disc(153.6, 153, 1.4) + disc(154.4, 155.4, 1.4) + disc(163, 149.8, 1.4) + disc(163.8, 152, 1.4) + disc(286, 154, 1.2) + disc(286.4, 156, 1.2) + disc(295, 152, 1.2) + disc(295.6, 154, 1.2)),
  fill('bone', 'M304 153V147Q304 142 310 142Q316 142 316 147L314.6 150V154H306V152Z'),
  fill('void', disc(308, 148, 1.6) + disc(312.6, 148, 1.6) + 'M310.2 150L311 152H309.4ZM308 154V152.6H308.6V154ZM311.6 154V152.6H312.2V154Z'),
  line('boneLight', 1, 'M305 147Q305.4 143 310 143'),
  fill('void', tufts(140, 260, 9, 162, 14, 8) + tufts(330, 400, 6, 162, 16, 15), 0.8),
];

const CROW = 'M0 0L-3 3L-10 5L-4 -3Q-3 -9 2 -10L4 -12Q8 -13 9 -10L13 -8.6L9 -7.6Q9 -1 4 0L4.6 3H3.4L3 0.4L2 3H0.8Z';
const TREE: Spot = [167, 139, 1.12, 1.35];

/** La cappella, in fondo e quasi un'ombra */
const CHAPEL: readonly Shape[] = [
  fill('steelDark', 'M-46 126V84L-38 78V50L-28 22L-18 50V78H22L30 88V126Z'),
  line('steelDark', 1.6, 'M-28 24V10M-32 15H-24'),
  fill('steelMid', 'M-38 78V50L-28 22V78ZM-18 78H22L24 81H-18Z', 0.35),
  fill('night', 'M-31 60V50Q-31 46 -28 45Q-25 46 -25 50V60ZM-44 126V108Q-44 98 -36 98Q-28 98 -28 108V126Z', 0.8),
  fill('goldMid', 'M-12 108V96Q-12 91 -9 90Q-6 91 -6 96V108ZM4 108V96Q4 91 7 90Q10 91 10 96V108Z', 0.6),
  line('steelDark', 1, 'M-9 90V108M-12 100H-6M7 90V108M4 100H10'),
  line('night', 0.8, 'M-46 92H-38M-18 86H28M-18 114H30M-38 68H-18M-14 78V86M2 78V86M16 78V86M-20 114V126M-2 114V126M16 114V126'),
];

/** L'angelo di pietra, a sinistra */
const ANGEL: readonly Shape[] = [
  { d: 'M-184 140V126H-178V118H-142V126H-136V140ZM-172 118L-170 90L-184 98L-192 70L-184 46L-168 66L-164 58Q-166 46 -159 46Q-152 47 -154 58L-150 66L-136 46L-128 70L-136 98L-148 90L-146 118Z', fill: 'void', stroke: 'void', width: 3 },
  fill('steelDark', 'M-184 140V126H-136V140ZM-178 126V118H-142V126ZM-150 66L-136 46L-128 70L-136 98L-150 88ZM-168 66L-184 46L-192 70L-184 98L-168 88Z'),
  fill('steelMid', 'M-184 140V126H-154V140ZM-178 126V118H-156V126ZM-184 46L-192 70L-184 98L-176 92L-178 66ZM-136 46L-146 62L-140 92L-136 98L-132 80Z'),
  line('steel', 1.2, 'M-184 48L-190.6 70L-183.6 95M-180 60L-185 72L-180 91M-174 66L-178 78L-174 88M-183 127H-155M-177 119H-157'),
  line('night', 1, 'M-136 54L-131 70L-136 92M-142 62L-137 74L-142 90M-184 133H-136M-170 126V133M-150 133V140M-162 118V126'),
  fill('steelMid', 'M-172 118L-168 74Q-167 64 -159 63Q-151 64 -150 74L-146 118Z'),
  fill('steel', 'M-172 118L-168 74Q-167 65 -161 64L-164 90L-165 118Z', 0.8),
  fill('steelDark', 'M-146 118L-150 74Q-151 66 -156 64L-153 90V118Z'),
  line('night', 1, 'M-162 92L-163 116M-157 90L-156 116M-168 104L-169 117'),
  fill('steelDark', 'M-168 70Q-169 47 -159 47Q-149 47 -150 70L-154 66H-164Z'),
  line('steelMid', 1.2, 'M-166.4 66Q-167 49 -159 48.4'),
  fill('steel', disc(-159, 56, 4.4, 6)),
  fill('steelMid', 'M-158.6 50Q-154.4 50.4 -154.6 56Q-155 61.6 -158.4 62Q-157 56 -158.6 50Z'),
  line('night', 1, 'M-162.6 55.6L-160.6 56.4M-157 56.4L-155.4 55.6M-160 59.4H-158'),
  fill('steelLight', 'M-168 78L-158 74L-150 78L-156 84H-162Z'),
  line('steelDark', 1, 'M-159 75V83M-165 79L-160 81'),
  fill('leafDark', 'M-184 126Q-180 122 -174 125Q-168 121 -164 126V130Q-168 128 -170 133Q-174 128 -178 131Q-182 129 -184 134ZM-150 90L-146 96L-149 108L-152 98Z'),
];

/** L'albero secco col corvo, a destra */
export const CROW_TREE: readonly Shape[] = [
  { d: at(DEAD_TRUNK, ...TREE), fill: 'void', stroke: 'void', width: 4 },
  line('void', 7, at(DEAD_LIMBS, ...TREE)),
  line('void', 3.6, at(DEAD_TWIGS, ...TREE)),
  line('woodDark', 3.6, at(DEAD_LIMBS, ...TREE)),
  line('woodDark', 1.4, at(DEAD_TWIGS, ...TREE)),
  fill('woodDark', at(DEAD_TRUNK, ...TREE)),
  line('woodMid', 2, 'M164.6 134Q162.6 108 166.8 82Q169.6 60 163 38M170 80Q184 70 188 52M168 68Q150 60 144 42'),
  line('void', 1, 'M168 130Q166 116 169 104M171 98Q170 88 173 78M170 122L172 112'),
  fill('void', disc(168, 92, 2.8, 5) + at(CROW, 144, 40, 1.1)),
  fill('void', 'M154 141Q160 137 163 128H174Q176 137 186 141Z'),
  fill('woodDark', 'M158 140Q163 136 165 128H172Q174 136 181 140Z'),
  fill('steelDark', at('M1 -8Q4 -10 6 -8Q5 -3 0 -1L-5 3Z', 144, 40, 1.1)),
  fill('gold', disc(151, 29, 0.9)),
];

/** La mano che esce da terra */
export const HAND: readonly Shape[] = [
  fill('void', 'M124 142Q130 136 134 137L132 126L128 119L132 118L135 122L134 112H138L139 121L141 111H145L143.6 122L148 116L151 118L146 129L145 137Q150 137 156 142Z'),
  fill('leaf', 'M135.6 138L134.4 125.6L130.6 120L135.6 124.4L135.6 113.4H137L138.2 123H139.8L142 112.4H143.4L142.2 124L148 118L149 118.6L144.4 128.6L143.4 138Z', 0.65),
  line('leafDark', 1, 'M136.6 137L136 128M140 124.6L143 126M138.6 134L141.6 133.4'),
  fill('woodDark', 'M126 142Q130 136 135 138Q139 134 144 138Q150 137 154 142Z'),
  line('woodMid', 1, 'M131 139L134 138M141 137.6L145 139'),
];

const fog = (y: number, seed: number) =>
  spread(6, seed, (i, roll) => disc(-660 + i * 264 + roll(-40, 40), y + roll(-4, 4), roll(200, 260), roll(5, 9)));

export const GRAVEYARD: Scene = {
  tile: TILE,
  center: [...CHAPEL, ...ANGEL, ...CROW_TREE, ...HAND],
  live: drifting([
    { move: 'rq-drift-fog-a', shapes: [{ d: fog(130, 3), fill: 'steelLight', opacity: 0.1 }] },
    { move: 'rq-drift-fog-b', shapes: [{ d: fog(139, 71), fill: 'steelLight', opacity: 0.12 }] },
  ]),
};
