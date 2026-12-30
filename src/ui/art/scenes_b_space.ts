/** Stazione su un asteroide: cupole, pannelli, un razzo, e il pianeta che sorge. */

import { createElement } from 'react';
import type { ColorName, Shape } from './art';
import type { Scene } from './scene_kit';
import { type Area, box, disc, everywhere, fill, line, moving, specks, stamp } from './scenes_b_kit';

/** La serra: vetro a spicchi, piante dentro, base con gli oblo' */
const dome: Shape[] = [
  fill('void', 'M150 131Q150 88 194 86Q238 88 238 131V139H150Z'),
  fill('skyDark', 'M153 130Q154 91 194 89Q234 91 235 130Z'),
  fill('skyMid', 'M153 130Q154 91 194 89Q176 96 172 130Z', 0.6),
  // L'orto
  fill('leafDark', 'M158 130V120L164 112L170 118L175 104L183 98L192 106L199 101L206 110L212 104L221 112L226 120L231 122V130Z'),
  fill('leafMid', 'M160 130L160 121L164 115L169 122L176 107L182 102L187 110L183 118L190 130ZM196 130L198 107L204 113L203 122L212 108L218 114L213 124L222 119L228 130Z'),
  line('leaf', 1, 'M164 118l-2 6M179 106l-3 8M182 112l-3 7M200 110l1 8M213 111l-4 9M223 121l1 6'),
  fill('blood', box(169, 121, 2.6, 2.6) + box(189, 117, 2.6, 2.6) + box(208, 118, 2.6, 2.6)), fill('gold', box(178, 122, 2.4, 2.4) + box(217, 123, 2.4, 2.4)),
  line('void', 2.6, 'M194 89V130M194 89Q172 96 171 130M194 89Q216 96 217 130M157 112Q194 104 231 112'),
  line('steel', 1.1, 'M194 89V130M194 89Q172 96 171 130M194 89Q216 96 217 130M157 112Q194 104 231 112M153 130Q154 91 194 89Q234 91 235 130'),
  line('skyLight', 1.8, 'M160 118Q163 102 176 96M164 122Q166 112 172 106', 0.85),
  fill('void', 'M146 129H242V140H146Z'), fill('steelMid', 'M148 130.6H240V138H148Z'), fill('steelLight', 'M148 130.6H240V132.2H148Z'), fill('steelDark', 'M148 135.6H240V138H148Z'),
  fill('gold', box(156, 133, 5, 2.4) + box(168, 133, 5, 2.4) + box(204, 133, 5, 2.4) + box(216, 133, 5, 2.4)), fill('void', 'M186 139V131H200V139Z'), fill('skyMid', box(187.4, 132.4, 5, 5.6) + box(193.6, 132.4, 5, 5.6)),
  line('void', 2.6, 'M194 86V74'), line('steelLight', 1, 'M194 87V75'), fill('blood', disc(194, 74, 1.8)),
];

/** Pannelli solari su traliccio */
const panels: Shape[] = [
  line('void', 5, 'M286 140V96M276 140L286 122L296 140'), line('steelMid', 2.6, 'M286 139V96M276 140L286 122L296 140'), line('steelLight', 0.7, 'M285 138V98'),
  fill('void', 'M248 84L280 76L282 100L250 108ZM290 74L322 66L324 90L292 98Z'),
  fill('skyDark', 'M250 85.6L278.6 78.4L280.4 98.6L251.8 105.8ZM291.8 75.4L320.4 68.2L322.2 88.4L293.6 95.6Z'),
  fill('skyMid', 'M250 85.6L264 82L257 104.6L251.8 105.8ZM291.8 75.4L306 71.8L299 94.2L293.6 95.6Z'),
  line('void', 0.9, 'M259.6 83.2L261.4 103.4M269 80.8L270.8 101M250.6 92.4L279.2 85.2M251.2 99L279.8 91.8M301.4 73L303.2 93.2M310.8 70.6L312.6 90.8M292.4 82.2L321 75M293 88.8L321.6 81.6'),
  line('steelLight', 0.9, 'M250 85.4L278.6 78.2M291.8 75.2L320.4 68'), line('skyLight', 0.9, 'M253 89l4 -1M262 87l3 -.8M295 79l4 -1M305 76l3 -.8'),
  line('steel', 2.4, 'M279 88L293 84.6'), fill('goldMid', disc(286, 87, 3)),
  line('void', 1, 'M313 91l6 -8l-3 -2l4 -7', 0.9),
];

const rocket: Shape[] = [
  // Torre di lancio
  line('void', 5, 'M334 140V40M346 140V40'), line('bloodMid', 1.8, 'M334 140V40M346 140V40M334 44L346 56L334 68L346 80L334 92L346 104L334 116L346 128L334 140M334 44H346M334 68H346M334 92H346M334 116H346'),
  fill('void', 'M344 62H362V67H344ZM344 98H362V103H344Z'), fill('steelMid', 'M345 63.4H362V65.6H345ZM345 99.4H362V101.6H345Z'),
  fill('void', 'M372 18L382 32L386 48V108L396 124V138L384 131L380 137H364L360 131L348 138V124L358 108V48L362 32Z'),
  fill('steelLight', 'M372 21L380 33L384 49V130H360V49L364 33Z'), fill('ink', 'M372 21L370 34L368 49V130H360V49L364 33Z'), fill('steel', 'M377 29L380 33L384 49V130H378V49Z'),
  fill('blood', 'M372 21L380 33L382 41H362L364 33Z'), fill('bloodLight', 'M372 21L368 41H362L364 33Z'),
  fill('blood', 'M358 111V130L350 134.6V125ZM386 111V130L394 134.6V125Z'), fill('bloodMid', 'M386 111V130L390 132V118Z'), fill('void', 'M371 112H373V136H371Z'),
  fill('void', disc(372, 60, 7.4) + disc(372, 80, 5)), fill('goldMid', disc(372, 60, 6) + disc(372, 80, 3.8)), fill('skyDark', disc(372, 60, 4.4) + disc(372, 80, 2.6)), fill('skyLight', 'M369 60l3 -3l1.4 .6l-3.4 3.6zM370.4 80l1.8 -1.8l.8 .4l-1.8 2z'),
  line('steel', 0.8, 'M360 50H384M360 70H384M360 90H384M360 106H384'), fill('steelDark', stamp('m0 0h1.2v1.2h-1.2z', [362, 52], [381, 52], [362, 87], [381, 87], [362, 103], [381, 103])),
  fill('goldMid', 'M361 92H383V96H361Z'), fill('void', stamp('m0 0h3l-3 4h-3z', [366, 92], [372, 92], [378, 92])),
  fill('steelDark', 'M363 131H381L384 137H360Z'), fill('flameDark', 'M365 137H379L377 139H367Z'),
];

const CRYSTAL = 'm0 0l-4 -8l2 -14l4 -5l4 7l-1 14l-2 6z';
const CRYSTAL_LIT = 'm-1 -3l-2 -5l2 -13l3 -4l-1 13z';
const CRYSTALS = [[136, 143, 0.9], [128, 144, 0.6], [143, 144, 0.55], [262, 153, 0.8], [270, 154, 0.55], [328, 157, 0.7]] as const;
const crystals: Shape[] = [
  fill('void', stamp(CRYSTAL, ...CRYSTALS.map(([x, y, s]) => [x, y + 1, s * 1.2] as const))), fill('manaMid', stamp(CRYSTAL, ...CRYSTALS)), fill('manaLight', stamp(CRYSTAL_LIT, ...CRYSTALS)),
  line('mana', 1, stamp('m2 -24l0 10l2 6', ...CRYSTALS)),
];

/** L'astronauta con la bandiera: sulla bandiera c'e' una spada, non una nazione */
const astronaut: Shape[] = [
  line('void', 3, 'M250 150V112'), line('steelLight', 1.2, 'M250 150V113'), fill('void', 'M250 111H274V127H250Z'), fill('bloodMid', 'M251 112.4H272.6V125.6H251Z'), fill('blood', 'M251 112.4H259L257 125.6H251Z'),
  line('goldLight', 1.4, 'M258 122L267 115M259.6 118.4L263 122.4'),
  fill('void', 'M229 152V142L227 138V130L231 126V118L236 114H242L247 118V127L249 131L252 130V134L247 137V152H240V146H237V152Z'),
  fill('steelLight', 'M231 150.6V141L229 137V131L233 127H245L247.4 132L250.6 132L246 135.6L245.6 150.6H241.4V144.6H235.6V150.6Z'), fill('ink', 'M231 150.6V141L229 137V131L233 127H237L234 134L234.6 150.6Z'),
  fill('ink', 'M232.6 125V119L236.6 115.6H241.4L245.4 119V125L242 127.4H236Z'), fill('goldMid', 'M236.6 119H245V124.4H237.6Z'), fill('goldLight', 'M238 120h3v1.6h-3z'),
  fill('blood', box(238, 130, 2, 2)), fill('sky', box(241.4, 130, 2, 2)), line('steel', 0.8, 'M235 137H246M231 146H235M241.6 146H245.6'), fill('steelMid', 'M227.4 128H230.4V137H227.4Z'),
];

const CRATER = 'm0 0l3 -3l8 -2l10 0l7 2l3 3l-4 2.6l-9 1.4l-10 -.6l-6 -1.6z';
const CRATER_IN = 'm3 -.4l3 -2l6 -1.4l8 .2l6 2l1 1.4l-6 -1l-8 -.4l-7 .8z';
const HOLES = [[160, 149, 0.8], [196, 155, 1.1], [286, 148, 0.8], [300, 156.6, 1], [356, 148, 0.7], [374, 156, 0.8], [118, 153, 0.5]] as const;

const ground: Shape[] = [
  fill('void', 'M0 138L140 139L156 137L250 138.6L320 136.4L400 138V160H0Z'),
  fill('steelDark', 'M110 160L124 141L160 138.6L250 140L320 138L400 139.6V160Z'),
  fill('steelMid', 'M132 143L170 140.4L230 141.4L262 143L214 145L160 145.6ZM280 141.6L322 139.4L380 141L400 143V145L340 144.6ZM216 152L256 149L282 151L262 154.4L226 155ZM330 152L360 151L384 153L350 154.6Z', 0.9),
  fill('steelMid', stamp(CRATER, ...HOLES)), fill('void', stamp(CRATER, ...HOLES.map(([x, y, s]) => [x + 2 * s, y - 0.4, s * 0.86] as const)), 0.75), line('steel', 0.9, stamp(CRATER_IN, ...HOLES)),
  line('steel', 0.9, 'M140 141L168 139.4M200 140L236 140.6M296 139.6L322 138.6L352 140M150 157L166 156M236 158L254 157.4M322 150L340 149'), fill('steel', specks(71, 34, [126, 142, 398, 159], 0.8, 1.7), 0.7),
  // Pedana di metallo, al centro: qui si combatte
  fill('steelDark', 'M0 139.6H112L122 146V160H0Z'), fill('night', 'M0 146H122V160H0Z', 0.75),
  line('void', 1.2, 'M0 146H122M30 139.6V146M74 139.6V146M0 153.6H122M52 146V160M96 146V160'), line('steelMid', 0.9, 'M0 140.2H112.4L122 146.4V160M2 147H50M54 147H94M98 147H120', 0.9),
  fill('steelMid', stamp('m0 0h1.4v1.4h-1.4z', [5, 149], [46, 149], [57, 149], [90, 149], [101, 149], [5, 156], [46, 156], [57, 156], [90, 156], [101, 156])),
  fill('skyMid', 'M36 142.4H68V143.6H36ZM80 142.4H106V143.6H80ZM0 142.4H24V143.6H0Z', 0.8),
  fill('goldDark', stamp('m0 0h5l-4 5h-5z', [62, 154.6], [72, 154.6], [82, 154.6], [18, 154.6], [28, 154.6], [38, 154.6]), 0.7),
  // Il cavo che porta la corrente: gli impulsi stanno in `live`
  line('void', 4.4, 'M122 151L148 147L186 146L226 148L286 144L330 146L364 141'), line('steelMid', 2.4, 'M122 151L148 147L186 146L226 148L286 144L330 146L364 141'),
];

const SKY: Area = [0, 0, 400, 132];
const tile: Shape[] = [
  fill('void', 'M0 0H400V160H0Z'),
  fill('night', 'M0 22H70V14H150V30H230V10H310V26H400V138H0Z', 0.8),
  fill('manaDark', 'M110 56H146V44H186V28H236V38H272V24H330V40H366V30H400V96H352V108H296V92H240V104H180V90H140V78H110Z', 0.35), fill('manaDark', 'M160 60H200V46H256V54H300V42H352V56H400V82H330V90H270V78H210V88H160Z', 0.5),
  fill('skyDark', 'M0 60H50V52H96V66H130V84H86V92H30V84H0ZM300 104H350V96H400V124H310V118H300Z', 0.4), fill('bloodMid', 'M210 58H262V52H300V64H258V70H210ZM340 62H384V70H340Z', 0.35),
  fill('steel', specks(17, 80, SKY, 0.6, 1.2), 0.7), fill('skyLight', specks(43, 18, SKY, 1.2, 1.9), 0.8), fill('goldLight', specks(59, 9, SKY, 1.4, 2.2), 0.8),
  fill('ink', stamp('m0 0l-1 -1l-4 -.4l4 -.4l1 -4l1 4l4 .4l-4 .4zm0 0l-1 -1h2z', [152, 40], [246, 22, 1.3], [318, 34], [120, 24, 0.8], [392, 14])),
  // Creste dell'asteroide, lontane
  fill('night', 'M100 138L114 124L126 128L140 112L152 120L170 106L186 116L204 104L226 118L244 108L262 120L284 102L302 114L326 100L344 112L366 104L384 116L400 110V140H100Z'), line('steelDark', 1.3, 'M100 138L114 124L126 128L140 112L152 120L170 106L186 116L204 104L226 118L244 108L262 120L284 102L302 114L326 100L344 112L366 104L384 116L400 110'),
  fill('gold', stamp('m0 0h1.6v2h-1.6z', [246, 118], [250, 118], [246, 122], [322, 112], [328, 116], [142, 120]), 0.7),
  ...panels, ...rocket, ...ground, ...dome, ...crystals, ...astronaut,
];

/** Il pianeta: enorme, a fasce, e tenuto scuro perche' davanti c'e' chi combatte */
const center: Shape[] = [
  fill('manaDark', 'M-81.2 138A88 88 0 1 1 81.2 138Z', 0.35), fill('manaDark', 'M-72.4 138A80 80 0 1 1 72.4 138Z'),
  fill('skyDark', 'M-68 62Q0 82 68 62L76 78Q0 100 -76 78ZM-79 96Q0 120 79 96V110Q0 134 -79 110Z', 0.75),
  fill('manaMid', 'M-52 43Q0 58 52 43L58 49Q0 66 -58 49ZM-78 88Q0 110 78 88L79 93Q0 116 -79 93Z', 0.45), fill('bloodDark', 'M20 84q14 -7 28 -2q3 6 -8 9q-14 3 -20 -7z', 0.8),
  fill('void', 'M14 25Q78 34 80 104Q80 126 72 138H24Q58 92 14 25Z', 0.4), line('mana', 1.4, 'M-79 96Q-76 46 -34 32Q-18 25 0 24', 0.6),
  fill('night', disc(-34, 66, 5) + disc(-20, 52, 3) + disc(-50, 88, 3.4), 0.5),
  line('void', 9, 'M-128 118Q-60 132 20 104Q104 74 128 44', 0.5), line('goldDark', 4, 'M-128 118Q-60 132 20 104Q104 74 128 44', 0.75), line('bloodMid', 1.6, 'M-126 122.6Q-58 137 22 109Q106 79 130 49', 0.8), line('goldMid', 0.8, 'M-127 115Q-60 129 19 101Q102 71 126 42', 0.6),
  // Rottami della cintura, e il profilo della base laggiu'
  fill('steelDark', stamp('m0 0l3 -3l4 1l1 4l-4 2l-4 -1z', [-146, 60], [-158, 78, 1.3], [138, 72, 1.1], [152, 54, 0.8])), line('steelMid', 0.8, 'M-145.4 59.4l2.6 -2.4l3.4 .8M-157.4 77.4l3.6 -3.4l4.6 1M138.6 71.4l3 -2.8l4 .8'),
  fill('void', 'M-126 138V130H-100V124H-92V130H-64V126L-58 121H-48L-42 126V130H-10V127H16V131H44V122H48V112H50V122H54V131H86V126H104V132H126V138Z', 0.85),
  fill('goldMid', stamp('m0 0h2v1.6h-2z', [-116, 133], [-108, 133], [-54, 126], [-4, 131], [6, 131], [92, 130], [98, 130]), 0.6),
];

const stars = (seed: number, n: number, color: ColorName, side: number): Shape[] => {
  const at = (left: number): Area => [left, 0, left + 1600, 96];
  return [fill(color, specks(seed, n, at(-800), side, side * 1.6) + specks(seed, n, at(-2400), side, side * 1.6), 0.8)];
};

/** Un sasso che galleggia, con un cristallo addosso */
const boulder = (x: number, y: number): Shape[] => [
  fill('void', stamp('m0 0l4 -9l10 -5l12 2l6 8l-3 8l-10 6l-12 -2z', [x, y])), fill('steelDark', stamp('m2 0l3.4 -7.6l9 -4.6l10.6 1.8l5 6.8l-2.6 6.6l-9 5.2l-10.4 -1.8z', [x, y])),
  fill('steelMid', stamp('m2 0l3.4 -7.6l9 -4.6l3 1l-4 4l-2 6l-5 3z', [x, y])), line('steel', 0.9, stamp('m5.4 -7.4l8.8 -4.4l6 1', [x, y])), fill('void', disc(x + 21, y + 0.6, 2)), fill('mana', stamp('m22 -12l1 -7l3 -3l2 5l-1 6z', [x, y])), fill('manaLight', stamp('m22 -12l1 -7l3 -3l-1 9z', [x, y])),
];

const satellite: Shape[] = [
  fill('void', 'M-21 28H-6V25H6V28H21V38H6V41H-6V38H-21Z'), fill('skyMid', 'M-19.6 29.4H-7.4V36.6H-19.6ZM7.4 29.4H19.6V36.6H7.4Z'), line('void', 0.8, 'M-15.6 29V37M-11.4 29V37M11.4 29V37M15.6 29V37M-20 33H-7M7 33H20'),
  fill('goldMid', 'M-5 26.4H5V39.6H-5Z'), fill('goldLight', 'M-5 26.4H-1V39.6H-5Z'), line('steelLight', 1, 'M0 41V47M-4 46Q0 50 4 46'), line('steelLight', 0.8, 'M-19 29.8H-8M8 29.8H19'),
];

/** La parabola guarda ora di qua ora di la', piano */
const dish: Shape[] = [
  fill('void', 'M96 108Q98 90 116 86L119 92L124 86L126 88L121 95L126 100Q114 116 96 108Z'), fill('steelMid', 'M98 107Q100 92 115 88L124 100Q113 113 98 107Z'), fill('steel', 'M98 107Q100 92 115 88L118 92Q104 96 98 107Z'), line('steelLight', 1, 'M111 100L123 87.6'), fill('blood', disc(124, 87, 1.6)),
];

const live = () => [
  moving('rq-sb-stars is-far', stars(101, 60, 'steel', 0.8), 'far'), moving('rq-sb-stars', stars(131, 26, 'skyLight', 1.4), 'near'),
  createElement('g', { key: 'base' }, everywhere((side) => [
    moving('rq-sb-part', [line('void', 5, 'M110 139V106'), line('steelMid', 2.6, 'M110 139V106'), fill('void', 'M102 140V135H118V140Z')], 'mast'),
    moving('rq-sb-dish', dish, 'dish'),
    moving('rq-sb-float', boulder(152, 66), 'a'), moving('rq-sb-float is-late', boulder(262, 46), 'b'),
    moving('rq-sb-pulse', [line('sky', 1.6, 'M152 147L186 146L224 148M278 144.6L286 144L322 145.6')], `pulse${side}`),
  ])),
  moving('rq-sb-satellite', satellite, 'sat'),
];

export const SPACE: Scene = { tile, center, live };
