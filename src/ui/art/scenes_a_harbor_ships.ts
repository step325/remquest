/** Il pezzo unico del porto: il veliero in rada, il faro e la prua ormeggiata. */

import type { Shape } from './art';
import { at, disc, fill, line, rect, spread } from './scenes_a_kit';

/** Veliero lontano: quasi un'ombra, perche' ci si combatte davanti */
const GALLEON: readonly Shape[] = [
  fill('steelDark', 'M-52 98L-44 116H40L50 92L34 95L30 100H-30L-34 94Z'),
  line('steelDark', 2.4, 'M-24 100V30M4 100V20M28 98V40'),
  line('steelDark', 1.4, 'M-42 46H-6M-38 66H-10M-18 38H26M-16 60H24M14 52H42M16 70H40M-52 97L-74 84'),
  fill('steelMid', 'M-40 47Q-24 51 -8 47L-11 64Q-24 60 -37 64ZM-36 67H-12L-10 84Q-24 79 -40 84ZM-16 39Q4 44 24 39L22 58Q4 53 -14 58ZM-14 61H22L25 82Q4 76 -18 82ZM16 53H40L38 68Q28 64 18 68ZM18 71H38L41 86Q28 81 15 86Z', 0.75),
  fill('steel', 'M-40 47Q-34 49 -30 49L-32 62L-37 64ZM-16 39Q-8 42 -4 42L-6 55L-14 58ZM-14 61H-6L-9 78L-18 82ZM16 53H22L22 65L18 68Z', 0.35),
  line('steelDark', 0.7, 'M-24 30L-54 97M-24 30L4 24M4 20L28 42M28 40L50 92M-24 34L-44 66M4 26L-16 60M4 26L24 60M-46 104H42M-45 109H40M-24 49V63M4 42V56M4 62V79M28 54V67'),
  fill('goldMid', spread(7, 3, (i) => rect(-34 + i * 10, 105.4, 2.6, 2.6)) + rect(41, 97, 3, 4), 0.7),
  fill('bloodMid', 'M4 20Q10 17 16 20Q12 23 4 25ZM-24 30Q-19 27 -14 30Q-18 32 -24 34Z', 0.9),
  fill('skyMid', 'M-50 116H48L40 119H-40ZM-34 121H30L22 123H-24Z', 0.45),
];

export const LIGHTHOUSE: readonly Shape[] = [
  // Il fascio e' fermo: girando, farebbe da lampo
  fill('goldLight', 'M-154 27L-74 -4H-26L-154 36Z', 0.1),
  fill('goldLight', 'M-160 27L-184 -4H-200V6L-160 36Z', 0.1),
  { d: 'M-190 139L-184 126L-172 116L-166 44H-170V40H-166V24L-157 14L-148 24V40H-144V44H-148L-142 116L-130 124L-122 139Z', fill: 'void', stroke: 'void', width: 3 },
  fill('steelDark', 'M-190 139L-184 126L-170 114H-144L-130 124L-122 139Z'),
  fill('steelMid', 'M-190 139L-184 126L-170 114L-160 118L-166 128L-162 139ZM-152 139L-150 128L-142 122L-134 126L-138 139Z'),
  line('steel', 1.1, 'M-184 127L-171 115.4L-162 118M-150 128L-142 122.6L-135 126M-178 134L-172 130M-146 134L-141 131'),
  fill('bone', 'M-171 118L-165.6 45H-148.4L-143 118Z'),
  fill('boneLight', 'M-171 118L-165.6 45H-161L-164 118Z'),
  fill('boneDark', 'M-143 118L-148.4 45H-153L-150 118Z'),
  fill('blood', 'M-166.6 58H-147.4L-146 76H-168ZM-169.4 94H-144.8L-143.4 112H-170.8Z'),
  fill('bloodLight', 'M-166.6 58H-161.6L-162.4 76H-168ZM-169.4 94H-163L-163.8 112H-170.8Z', 0.7),
  fill('bloodMid', 'M-152 58H-147.4L-146 76H-151ZM-150.6 94H-144.8L-143.4 112H-150Z'),
  fill('night', 'M-159.6 86V80Q-157 77 -154.4 80V86ZM-160 118V108Q-157 104 -153.6 108V118ZM-159 70V65Q-157 63 -155 65V70Z'),
  fill('gold', rect(-158, 81.4, 2, 3) + rect(-157.8, 66, 1.6, 2.6)),
  fill('steelMid', 'M-170 40H-144V44H-170ZM-166 24L-157 14L-148 24Z'),
  line('steelLight', 1, 'M-169.4 40.4H-150M-164.6 23.4L-157 15'),
  fill('gold', rect(-163, 26, 12, 13)),
  fill('goldLight', disc(-157, 32.4, 4.4)),
  line('void', 1.2, 'M-164 25V40M-150 25V40M-159.6 25V40M-154.4 25V40M-157 14V9'),
  line('boneDark', 0.8, 'M-162 50H-155M-164 90H-156M-160 102H-154M-151 88H-147'),
];

/** Caravella tozza, vista dalla prua: tutta intera, dentro i 200 */
export const PROW: readonly Shape[] = [
  // Albero, vela raccolta e sartie, dietro lo scafo
  line('void', 7, 'M176 70V-2'),
  line('woodMid', 4, 'M176 70V-2'),
  line('wood', 1.2, 'M174.8 68V-2'),
  line('void', 9, 'M152 25L200 19'),
  line('bone', 6, 'M152 25L200 19'),
  line('boneLight', 1.6, 'M152 23.4L198 17.6'),
  line('woodDark', 1.2, 'M158 21V28M165 20V27.4M172 19V26.6M181 18V25.4M188 17V24.6M195 16V23.8M152 30L200 23.6'),
  line('boneDark', 0.9, 'M119 37L175 2M126 44L175 8M150 70L175 26M160 67L176 30M198 52L178 6M192 54L177 26M162 55L190 47M157 60L194 50'),
  { d: 'M200 52L150 72L132 66L134 78Q138 112 160 139H190Q200 112 200 82V44H186V56Z', fill: 'void', stroke: 'void', width: 3 },
  fill('woodDark', 'M200 52L150 72L132 66L134 78Q138 112 160 139H190Q200 112 200 82V44H186V56Z'),
  fill('woodMid', 'M201 71L152 82L134 78Q137 100 148 118L200 107Q201 90 200 71Z'),
  fill('wood', 'M201 44H186V58L150 72L132 66L134 78L152 81L201 70Z'),
  line('gold', 1.6, 'M201 71L152 82.6L134 78.6M134 67.4L151 72.6L187 59.6M185 44H201'),
  line('woodDark', 1.1, 'M137 90L154 92L200 83M141 101L158 102L200 94M147 112L162 112L199 103.6M154 124L170 124L195 118M170 80L171 90M188 87L189 96M176 100L177 109M160 92L161 102M184 110L185 119M187 51H201'),
  line('wood', 0.9, 'M156 84L200 75.4M160 94L200 86'),
  fill('gold', rect(190, 47, 3, 3) + rect(196, 47, 3, 3)),
  fill('void', 'M164 85L173 83V91.6L164 93.6ZM182 81.4L191 79.6V88L182 90Z'),
  fill('goldDark', 'M162 82.6L175 80V82.8L162 85.2ZM180 79L193 76.4V79.2L180 81.6Z'),
  fill('steelMid', disc(168.6, 88, 2.6) + disc(186.6, 84.4, 2.6)),
  fill('void', disc(168.2, 88, 1.3) + disc(186.2, 84.4, 1.3)),
  // Polena: una sirena d'oro
  { d: 'M136 82Q126 78 124 66L118 58Q118 50 125 50Q131 51 130 58L136 66L142 72Z', fill: 'void', stroke: 'void', width: 2.4 },
  fill('goldMid', 'M138 80Q127 77 125 66L128 60L136 66L142 72Z'),
  fill('gold', 'M125 66L128 60L133 64L131 72Q134 76 138 80Q127 77 125 66ZM119 57Q119 51 125 51Q129 52 128.6 57Q127 61 123 61Z'),
  fill('goldDark', 'M125 51Q131 51 130 58L133 65L128 61Q130 55 125 51Z'),
  line('goldDark', 1, 'M129 70L133 69M130 74L135 73M121 57H122.4M127 64L122 69'),
  line('woodDark', 4, 'M150 70L118 36'),
  line('wood', 1.6, 'M149 69L117.4 36'),
  // Gomena e gabbiano sulla murata
  line('bone', 1.8, 'M160 104Q170 124 192 137'),
  line('boneDark', 0.8, 'M161.6 108L163.6 107M165 114L167 112.6M169.6 120L171.4 118.4M175 126L176.6 124M181 131L182.4 129'),
  fill('ink', 'M160 69Q160 61 166 60Q166 55 170 55Q174 55 174 59L176 60.4L173.6 61Q173 67 168 69L157 71Z'),
  fill('steel', 'M160 69Q161 63 167 63Q170 66 166 68L157 71Z'),
  fill('flame', 'M174 59L178 60.6L173.8 61.4Z'),
  fill('void', disc(171.4, 58.4, 0.8)),
  line('flame', 1, 'M166 69V71M169 68.6V70.6'),
  fill('skyMid', 'M150 138L160 134H196Q200 137 196 138Z', 0.7),
  line('skyLight', 1, at('M0 0Q8 -2 14 0Q24 -2 32 0', 158, 134)),
];

export const HARBOR_CENTER: readonly Shape[] = [
  ...GALLEON, ...LIGHTHOUSE, ...PROW,
  // Il bordo del molo torna davanti agli scogli e alla chiglia
  fill('woodMid', rect(-198, 138, 398, 5)),
  fill('wood', rect(-198, 138, 398, 3.4), 0.75),
  line('woodLight', 1, 'M-198 138.6H200'),
  line('woodDark', 1.2, 'M-198 142.2H200M-150 139V142M-96 139V142M-40 139V142M12 139V142M66 139V142M118 139V142M170 139V142'),
];
