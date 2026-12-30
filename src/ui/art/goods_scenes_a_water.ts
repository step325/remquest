/** Vetrina: porto, biblioteca e fondale. */

import type { ColorName } from './art';
import { diorama, mini } from './goods_scenes_kit';
import { at, disc, fill, line, many, rect } from './scenes_a_kit';
import { LIGHTHOUSE, PROW } from './scenes_a_harbor_ships';
import { LECTERN } from './scenes_a_library_hall';
import { CHEST, COLUMN, OCTOPUS } from './scenes_a_seabed_relics';

export const HARBOR = diorama({
  sky: 'skyDark',
  soil: ['woodDark', 'woodMid', 'woodLight'],
  back: [
    fill('night', 'M9 14L15 8H49L55 14V18Q32 14 9 19Z', 0.7),
    fill('manaMid', 'M9 30Q32 28 55 31V38H9Z', 0.35),
    fill('steelMid', 'M24 16Q28 12.6 32 14.6Q36 12 40 16Q32 18 24 16Z'),
    fill('steelDark', 'M27 37V30L30 26.6L33 30V37ZM33 37V32L35.6 29L38 32V37Z'),
    fill('gold', rect(29, 32, 1.6, 2) + rect(35, 33.6, 1.4, 1.8)),
    fill('skyMid', rect(9, 37, 46, 9)),
    line('sky', 0.9, 'M26 40H32M36 42.4H42M24 43.6H28'),
  ],
  ground: [
    line('woodDark', 1.1, 'M3 49H61M14 46V49M29 46V49M44 46V49M22 49.4V52M38 49.4V52'),
    fill('skyMid', 'M5.6 56H58.4L56.6 58.8H7.4Z', 0.6),
    fill('woodMid', rect(12, 51, 4, 8) + rect(30, 51, 4, 8) + rect(46, 51, 4, 8)),
    fill('wood', rect(12, 51, 1.4, 8) + rect(30, 51, 1.4, 8) + rect(46, 51, 1.4, 8)),
    fill('steelLight', rect(9, 47, 1, 1) + rect(25, 47, 1, 1) + rect(40, 47, 1, 1) + rect(55, 47, 1, 1)),
  ],
  cast: [
    ...mini(LIGHTHOUSE.slice(2, -1), 73, -0.4, 0.335),
    ...mini(PROW.slice(0, -1), -5.6, 0.8, 0.322),
    fill('woodMid', 'M3.4 45H60.6V47.4H3.4Z'),
    line('woodLight', 1, 'M3.6 45.4H60.4'),
  ],
});

const VOLUMES: readonly (readonly [ColorName, number, number, number])[] = [
  ['blood', 11, 13, 4], ['skyMid', 15.2, 11.4, 3], ['leafMid', 18.4, 13.6, 4], ['goldMid', 22.6, 12, 3], ['mana', 26, 13, 3.6],
  ['leafMid', 11, 27, 3.4], ['goldMid', 14.6, 28.4, 4], ['blood', 18.8, 26.6, 3], ['skyMid', 22, 28, 4], ['bloodMid', 26.2, 27, 3],
];
export const LIBRARY = diorama({
  sky: 'woodDark',
  soil: ['bloodDark', 'bloodMid', 'gold'],
  back: [
    fill('night', 'M34 46V22Q34 12 43 11Q53 12 53 22V46Z'),
    fill('goldDark', 'M39 40V27Q39 21 43.4 20.6Q48 21 48 27V40Z'),
    line('woodMid', 1.6, 'M36 46V23Q36 13.6 43.4 13Q51 13.6 51 23V46M38 43V25.6Q38 18 43.4 17.4Q49 18 49 25.6V43'),
    line('wood', 2, 'M33.4 46V22Q33.4 10.8 43.4 10Q53.6 10.8 53.6 22V46'),
    ...VOLUMES.map(([hue, x, y, w]) => fill(hue, rect(x, y, w, (y < 20 ? 23 : 38) - y))),
    fill('white', VOLUMES.map(([, x, y]) => rect(x, y, 0.9, (y < 20 ? 23 : 38) - y)).join(''), 0.3),
    line('gold', 0.8, 'M11.6 16H14.4M19 17H21.8M26.6 16H29M15.2 31.6H18M22.6 31.4H25.4'),
    fill('woodMid', rect(9, 23, 23, 2.4) + rect(9, 38, 23, 2.4)),
    line('wood', 0.9, 'M9 23.4H32M9 38.4H32'),
  ],
  ground: [
    line('goldMid', 1, 'M5 48.4H59'),
    fill('goldDark', many('M-4 0L0 -2.6L4 0L0 2.6Z', [[14, 54], [25, 54.6], [36, 54.6], [47, 54]])),
    fill('gold', many('M-1.8 0L0 -1.2L1.8 0L0 1.2Z', [[14, 54], [25, 54.6], [36, 54.6], [47, 54]])),
  ],
  cast: [
    ...mini(LECTERN.slice(1), -52.6, -16.4, 0.535),
    { d: 'M5.6 47V42.4H7V38.6H5V34.6H19V38.6H18V42.4H20V47Z', fill: 'void', stroke: 'void', width: 2.4 },
    fill('leafMid', rect(5.8, 43, 14, 4)),
    fill('goldMid', rect(7, 39, 11, 4)),
    fill('skyMid', rect(5, 35, 14, 4)),
    fill('boneLight', rect(7.6, 44, 12, 2) + rect(8.6, 40, 9.4, 2) + rect(6.8, 36, 12, 2)),
  ],
});

export const SEABED = diorama({
  sky: 'skyDark',
  soil: ['woodMid', 'boneDark', 'boneLight'],
  back: [
    fill('skyMid', 'M9 14L15 8H49L55 14V22Q32 27 9 21Z', 0.8),
    fill('sky', 'M20 8H27L18 46H9V40ZM36 8H42L32 46H25Z', 0.2),
    fill('night', 'M26 46L28 37L42 41L52 36L51 46ZM34 39L37 22L38.6 22.4L36.6 40Z', 0.55),
    line('leafDark', 3, 'M51 46Q47 38 51 31Q54 25 50 18M11 46Q14 40 11 34'),
    line('leafMid', 1.1, 'M51 46Q47 38 51 31Q54 25 50 18M50 36L47 33M51.6 28L48.6 25M11 46Q14 40 11 34'),
    fill('flame', 'M34 17Q37 14 41 16L44 14V20L41 18Q37 20 34 17Z'),
    fill('boneLight', 'M38 15.4L39.4 15.6V18.4L38 18.6Z'),
    fill('skyLight', disc(31, 24, 1.3) + disc(29, 13, 1) + disc(47, 25, 1.1) + disc(33, 30, 0.9)),
  ],
  ground: [
    line('woodMid', 1, 'M7 48.6Q11 47 15 48.6Q19 50 23 48.6M34 49Q38 47.6 42 49'),
    fill('flame', at('M0 -4L1.2 -1.4L4 -1L1.9 0.8L2.6 3.6L0 2L-2.6 3.6L-1.9 0.8L-4 -1L-1.2 -1.4Z', 26, 54.4)),
    fill('manaLight', 'M9 57Q8.6 53 12 52.6Q15.4 53 15 57Z'),
    line('manaMid', 0.8, 'M12 57L10.4 54M12 57V53.4M12 57L13.6 54'),
    fill('steelDark', 'M33 55L35 54L37 55L36 56.4H34ZM41 57L43 55.6L45 57ZM48 55L50 53.6L52 55L50 56Z'),
  ],
  cast: [...mini(COLUMN, 82, -9.4, 0.39), ...mini(OCTOPUS.slice(0, -1), 92, -13, 0.44), ...mini(CHEST.slice(12), -30.4, -16.6, 0.452)],
});
