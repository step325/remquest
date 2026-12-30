/** Il pezzo unico del fondale: il relitto, la colonna col polpo, lo scrigno e l'ancora. */

import type { Shape } from './art';
import { at, disc, fill, line, rect, spread } from './scenes_a_kit';

const shift = (shapes: readonly Shape[], x: number, y = 0): Shape[] =>
  shapes.map((s) => ({ ...s, d: at(s.d, x, y) }));

const COIN = 'M-2.6 0L-1.4 -1.8H1.4L2.6 0L1.4 1.8H-1.4Z';

/** Il relitto inclinato: sta dietro ai combattenti, quindi quasi un'ombra */
const WRECK: readonly Shape[] = [
  fill('night', 'M-78 128L-86 84L-70 88L-64 100L40 116L56 98L74 100L66 130Z', 0.75),
  line('night', 4, 'M-44 104L-28 40M8 112L22 62'),
  line('night', 2, 'M-52 60L-6 66M-46 78L-10 82M4 78L36 80M-28 42L-84 86M-28 42L20 64'),
  fill('steelDark', 'M-74 126L-82 88L-71 91L-66 102L40 119L57 101L70 103L63 128Z', 0.85),
  fill('steelMid', 'M-51 62L-29 65L-33 79L-46 77ZM-25 66L-8 68L-14 80L-28 79ZM6 79L18 80L15 94L10 88L4 92Z', 0.4),
  line('night', 1, 'M-76 100L-62 108L38 123L62 112M-74 112L-56 116L36 128M-52 105L-50 124M-24 110L-22 126M6 114L8 127'),
  fill('night', 'M-44 110L-32 112L-28 122L-40 121ZM-10 115L-2 116V122L-10 121ZM14 118L22 119V125L14 124ZM46 114L58 108L56 120L48 122Z'),
  line('leafDark', 1.8, 'M-30 44Q-36 56 -31 66M-49 62Q-54 72 -50 80M20 66Q26 76 22 84M-64 100Q-70 110 -66 120'),
];

export const COLUMN: readonly Shape[] = [
  { d: 'M-196 141V132H-190V52L-198 44V36H-150V44L-158 52V132H-152V141Z', fill: 'void', stroke: 'void', width: 3 },
  fill('steelMid', 'M-196 141V132H-190V52L-198 44V36H-150V44L-158 52V132H-152V141Z'),
  fill('steel', 'M-196 141V132H-190V52L-198 44V36H-176L-178 52V132L-180 141Z'),
  fill('steelLight', 'M-198 44V36H-190V43L-186 52V130L-190 132V52ZM-196 141V132H-190L-191 141Z', 0.8),
  fill('steelDark', 'M-150 44V36H-156V43L-164 52V132L-160 141H-152V132H-158V52Z'),
  line('steelDark', 1.1, 'M-198 44H-150M-190 52H-158M-190 132H-158M-181 56V128M-174 56V128M-167 56V128M-196 136.4H-152'),
  line('void', 1.1, 'M-176 52L-172 60L-176 66L-170 74M-186 118L-180 112L-182 106M-160 124L-165 118'),
  fill('leafDark', 'M-198 37Q-192 32 -186 36Q-178 31 -170 36Q-160 31 -150 37V41Q-154 40 -156 46Q-160 40 -166 41Q-170 50 -174 41Q-182 40 -186 44Q-190 54 -193 42Z'),
  line('leafMid', 0.9, 'M-196 37Q-191 34 -186 37M-182 36Q-176 33 -170 37M-164 36Q-158 33 -152 37'),
];

const ARMS = 'M-166 92Q-150 96 -146 108Q-144 118 -150 118M-172 95Q-160 106 -164 118Q-168 128 -178 124M-178 95Q-178 108 -190 112Q-202 114 -199 106M-182 91Q-196 92 -198 82Q-198 75 -193 77M-162 86Q-148 86 -145 78Q-144 72 -149 73';
export const OCTOPUS: readonly Shape[] = [
  line('void', 9, ARMS),
  line('flameDark', 6, ARMS),
  line('flame', 2.6, at(ARMS, -0.8, -0.8)),
  { d: 'M-184 92Q-190 80 -187 70Q-183 59 -171 59Q-159 60 -157 71Q-155 82 -161 92Q-172 99 -184 92Z', fill: 'void', stroke: 'void', width: 3 },
  fill('flameDark', 'M-184 92Q-190 80 -187 70Q-183 59 -171 59Q-159 60 -157 71Q-155 82 -161 92Q-172 99 -184 92Z'),
  fill('flame', 'M-184 91Q-189 80 -186 70Q-182 60 -171 60Q-164 61 -161 66Q-174 66 -175 78Q-175 88 -171 94Q-178 95 -184 91Z'),
  fill('flameLight', 'M-184.6 74Q-183 64 -174 62Q-181 67 -182 76Z'),
  fill('flameDark', disc(-178, 72, 1.6) + disc(-173, 67, 1.3) + disc(-181, 79, 1.2)),
  fill('flameLight', disc(-164, 68, 1.1) + disc(-161, 74, 0.9)),
  fill('boneLight', disc(-177, 84, 3.6) + disc(-165, 84, 3.6)),
  fill('void', rect(-179, 82.8, 4.4, 2) + rect(-167, 82.8, 4.4, 2)),
  line('flameDark', 1.6, 'M-181 80.6L-174 81.6M-161 80.6L-168 81.6'),
  line('void', 1.1, 'M-174 91Q-171 89.4 -168 91'),
  fill('flameLight', disc(-147.4, 104, 0.9) + disc(-146.6, 109, 0.9) + disc(-163, 112, 0.9) + disc(-165, 119, 0.9) + disc(-186, 110.4, 0.9) + disc(-193, 111.6, 0.9) + disc(-196, 86, 0.9)),
];

export const CHEST: readonly Shape[] = [
  // Ancora piantata di sbieco, con la catena
  line('void', 9, 'M186 138L172 62M158 78L188 72M160 122Q168 140 186 138Q202 132 203 114'),
  line('steelMid', 5.4, 'M186 138L172 62M158 78L188 72M160 122Q168 140 186 138Q200 132 201 114'),
  line('steel', 1.8, 'M184.4 136L170.6 63M158 77L186 71.4M160 124Q168 138 184 136.6'),
  fill('void', 'M154 126L160 112L168 124ZM194 118L200 104L206 118Z'),
  fill('steel', 'M157 123.6L160.4 115.6L165 122.6ZM197 115.6L200 108L203 115.6Z'),
  line('void', 5, 'M171 60Q165 55 168 50Q173 46 177 51Q178 57 171 60Z'),
  line('steelMid', 2.4, 'M171 60Q165 55 168 50Q173 46 177 51Q178 57 171 60Z'),
  line('steelMid', 2, spread(8, 1, (i) => at('M-2.6 0Q0 -3 2.6 0Q0 3 -2.6 0Z', 172 + (i % 2) * 1.6 + i * 1.2, 45 - i * 5.6, 1))),
  line('leafDark', 2.2, 'M180 104Q174 110 178 118Q182 126 177 132M165 77Q162 86 166 92'),
  fill('woodMid', 'M176 88L181 86.6L182 94L178 95ZM179 100L183 99L184 106Z', 0.8),
  // Scrigno socchiuso
  fill('gold', disc(154, 118, 24, 18), 0.1),
  { d: 'M128 142L130 122L126 108Q128 98 140 97L166 101Q176 104 176 114L174 124L178 142Z', fill: 'void', stroke: 'void', width: 3 },
  fill('woodMid', 'M128 116L126 108Q128 98 140 97L166 101Q176 104 176 114L174 120Z'),
  fill('wood', 'M127 109Q129 99 140 98L166 102Q172 103.6 174.4 108Z'),
  line('woodDark', 1, 'M128 112L175 116M132 103L172 107'),
  fill('goldMid', 'M136 97.6L142 97.6L142 118H136ZM160 100.4L167 101.6L166 120H160Z'),
  fill('goldLight', 'M136 98L138 97.6V118H136ZM160 100.6L162 100.8V120H160Z'),
  fill('goldDark', 'M129 124Q134 114 142 118Q150 110 158 117Q168 113 175 125Z'),
  fill('gold', spread(13, 6, (i, roll) => at(COIN, 132 + (i % 7) * 6.4 + roll(-1, 1), i < 7 ? 122 : 118.4))),
  fill('goldLight', spread(6, 66, (i, roll) => rect(132.4 + i * 7 + roll(-1, 1), roll(116.4, 121.4), 1.8, 1.1))),
  fill('blood', 'M146 117L149 113.4H153L156 117L151 121Z'),
  fill('bloodLight', 'M146 117L149 113.4H151L149.6 117Z'),
  line('boneLight', 2, 'M160 118Q164 122 169 120Q173 120 173 126'),
  fill('woodMid', 'M129 124H175L177 141H128Z'),
  fill('wood', 'M129 124H175L175.4 128H129Z'),
  fill('woodDark', 'M169 128H175.4L177 141H168Z'),
  line('woodDark', 1, 'M129 132.6H176M150 128V132M141 133V141M163 133V141'),
  fill('goldMid', rect(134, 124, 6, 17) + rect(162, 124, 6, 17) + 'M146 124H158V131L152 135L146 131Z'),
  fill('goldLight', rect(134, 124, 1.8, 17) + rect(162, 124, 1.8, 17) + rect(146, 124, 2, 6)),
  fill('void', disc(152, 127.6, 1.5) + 'M151.2 128H152.8L153.2 132H150.8Z'),
];

/** Granchio di guardia, fra lo scrigno e l'ancora */
const CRAB: readonly Shape[] = [
  line('void', 1.6, 'M116 147L111 145M116 149L110 149.6M126 147L131 145M126 149L132 149.6M117 145L113 141M125 145L129 141'),
  fill('void', disc(121, 147.6, 7, 4.8) + disc(112.4, 139.6, 3) + disc(129.6, 139.6, 3)),
  fill('blood', disc(121, 147.4, 5.6, 3.6) + 'M110.4 139.6Q111 137.4 113 137.6L112.4 139.4L114.4 139.6Q113 142 110.4 139.6ZM131.6 139.6Q131 137.4 129 137.6L129.6 139.4L127.6 139.6Q129 142 131.6 139.6Z'),
  line('bloodLight', 1, 'M117 146Q119 144.6 121.4 144.6'),
  fill('white', disc(119, 143.6, 1.3) + disc(123, 143.6, 1.3)),
  fill('void', disc(119.2, 143.6, 0.6) + disc(122.8, 143.6, 0.6)),
];

export const SEABED_CENTER: readonly Shape[] = [
  ...WRECK, ...shift(COLUMN, 3), ...shift(OCTOPUS, 4), ...shift(CHEST, -5),

  // Sabbia che ricopre i piedi delle cose
  fill('boneDark', 'M-200 146Q-194 137 -174 139Q-156 137 -140 146ZM118 145Q130 138 150 140Q180 137 200 145Z'),
  line('bone', 0.9, 'M-196 142Q-186 138.6 -174 139.4Q-158 138 -146 143M126 142.4Q136 139.6 150 140.4Q176 138.6 194 142'),
  ...shift(CRAB, 68, 5),
];
