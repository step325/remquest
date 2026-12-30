import type { Shape } from './art';
import type { Scene } from './scene_kit';
import { at, disc, fill, line, many, rect, type Spot, spread, tufts } from './scenes_a_kit';
import { drifting } from './scenes_a_live';

/** Colonna intera, base a y=0: fusto scanalato, capitello a loto */
const COLUMN = 'M-13 0V-6H-9V-84L-15 -92V-98H15V-92L9 -84V-6H13V0Z';
const STUMP = 'M-13 0V-6H-9V-30L-5 -35L-1 -31L4 -39L9 -34V-6H13V0Z';
const COLUMNS: readonly Spot[] = [[222, 140], [362, 141, 1.08, 1.12]];
const STUMPS: readonly Spot[] = [[178, 139], [322, 140, -1, 0.8]];
const BUSH = 'M0 0L-7 -7M0 0L-3 -10M0 0L2 -11M0 0L7 -8M-3 -4L-9 -3M4 -5L9 -4';

/** I segni incisi sono sempre gli stessi: occhio, onda, uccello, sole, pianta */
const GLYPHS = [
  'M-3 0Q0 -3 3 0Q0 2.4 -3 0M0 1.4L-1 3.4',
  'M-3 -1L-1.5 1L0 -1L1.5 1L3 -1M-3 2H3',
  'M-3 2L-1 -1.6L1 -2L3 -1M-1 1L2 0.6M0 1V3',
  'M-1.6 0Q0 -2.6 1.6 0Q0 2.6 -1.6 0M0 -3.2V-2.6M-3 0H-2.6M3 0H2.6',
  'M0 3V-2M0 0L-2.6 -2M0 0L2.6 -2M-2 3H2',
];
const glyphs = (x: number, y: number, count: number, step: number, from = 0): string =>
  Array.from({ length: count }, (_, i) => at(GLYPHS[(i + from) % GLYPHS.length], x, y + i * step)).join('');

const CAMEL = 'M0 0V-6L-1 -9L1 -11L3 -14L6 -10.6L9 -14L12 -10L14 -11L15 -15L19 -15.6L19 -13.6L16.4 -13L15 -8L11 -7L11 0H10L9.6 -6H2L1 0Z';

const TILE: readonly Shape[] = [
  // Tramonto a fasce: viola in alto, brace all'orizzonte
  fill('night', rect(0, 0, 400, 160)),
  fill('bloodDark', rect(0, 0, 400, 160), 0.55),
  fill('bloodMid', 'M0 44Q60 44 130 38Q220 32 290 42Q350 50 400 44V140H0Z', 0.38),
  fill('flameDark', 'M0 74Q70 74 140 68Q230 62 300 72Q360 78 400 72V140H0Z', 0.4),
  fill('flameDark', 'M0 98Q80 98 160 94Q260 90 400 98V140H0Z', 0.45),
  fill('flame', 'M118 32Q150 28 178 31Q200 27 226 32Q180 36 118 32ZM240 54Q280 49 330 54Q290 58 240 54ZM20 22Q50 18 84 22Q56 26 20 22ZM330 24Q360 20 396 25Q362 29 330 24Z', 0.28),
  fill('goldLight', spread(12, 21, (_, roll) => rect(roll(4, 392), roll(2, 22), 1.1, 1.1)), 0.4),
  // Piramidi lontane e mura
  fill('bloodDark', 'M96 122L146 74L196 122ZM168 122L204 90L238 122ZM280 122L340 64L398 122Z', 0.8),
  fill('flameDark', 'M96 122L146 74L138 122ZM168 122L204 90L198 122ZM280 122L340 64L330 122Z', 0.55),
  line('bloodDark', 0.8, 'M136 84L145 86L156 84M126 93.6L143 96L166 93.6M116 103L141 106L176 103M108 111L139 115L186 111M330 74L339 77L350 74M318 86L337 89L362 86M306 97L334 101L374 97M294 109L332 113L386 109'),
  fill('goldMid', 'M340 64L334 70L339 71.4L346 70Z', 0.7),
  // Dune, tre file
  fill('woodDark', 'M0 114Q40 114 84 106Q130 98 176 112Q230 124 280 110Q340 98 400 112V140H0Z'),
  fill('woodMid', 'M0 114Q40 114 84 106Q100 103 116 104Q90 114 40 122Q20 124 0 124ZM176 112Q230 124 280 110Q310 103 330 104Q300 118 250 124Q210 124 176 112Z', 0.65),
  fill('void', at(CAMEL, 134, 104, 0.8) + at(CAMEL, 154, 107.6, 0.8) + at(CAMEL, 176, 113, 0.8) + 'M141 94L143 88L145 90L145 95Z', 0.75),
  line('void', 0.6, 'M149 95L155 99M169 99L177 104.6'),
  fill('woodMid', 'M0 126Q60 126 110 120Q170 114 220 126Q290 134 340 122Q380 116 400 122V140H0Z', 0.85),
  line('wood', 1, 'M0 126Q60 126 110 120Q170 114 220 126Q290 134 340 122Q380 116 400 122'),
  line('woodDark', 0.9, 'M120 124Q150 120 178 125M136 128Q160 125 190 130M300 132Q330 127 356 126M60 129Q86 127 104 125M20 132Q50 132 70 130'),
  // Tempio diroccato: architrave sulle due colonne di sinistra
  { d: many(COLUMN, COLUMNS) + many(STUMP, STUMPS), fill: 'void', stroke: 'void', width: 3 },
  fill('woodMid', many(COLUMN, COLUMNS) + many(STUMP, STUMPS)),
  fill('wood', many('M-13 0V-6H-9V-84L-15 -92V-98H4V-92L1 -84V0Z', COLUMNS) + many('M-13 0V-6H-9V-30L-5 -35L-1 -31V0Z', STUMPS)),
  fill('woodLight', many('M-13 0V-6H-9V-84L-15 -92V-98H-10V-92L-5.6 -84V-4L-9 0Z', COLUMNS) + many('M-13 0V-6H-9V-30L-5.6 -34V-4L-9 0Z', STUMPS), 0.85),
  fill('woodDark', many('M9 -84L15 -92V-98H11V-92L6 -84V0H13V-6H9Z', COLUMNS) + many('M9 -34L6 -36V0H13V-6H9Z', STUMPS)),
  line('woodDark', 1, many('M-9 -80H9M-9 -76H9M-9 -46H9M-15 -92H15M-13 -6H13M-2 -74V-48M3 -74V-48M-2 -44V-8M3 -44V-8', COLUMNS) + many('M-9 -12H9M-2 -28V-14M3 -34V-14', STUMPS)),
  line('bloodMid', 1.8, many('M-8.6 -78H8.6', COLUMNS)),
  line('skyMid', 1.4, many('M-13 -95H13', COLUMNS)),
  line('void', 1, many('M8 -66L3 -60L5 -54L1 -50M-8 -30L-4 -24L-6 -18', COLUMNS) + many('M-1 -31L1 -24L-2 -18', STUMPS)),
  line('woodDark', 1, glyphs(216, 74, 4, 8) + glyphs(355, 64, 5, 9, 2)),
  // Obelisco e gatto di pietra
  fill('void', 'M264 141V134H269L273 46L282 34L291 46L295 134H300V141Z'),
  fill('woodMid', 'M266 139.6V135.6H271L275 47L282 37.4L289 47L293 135.6H298V139.6Z'),
  fill('wood', 'M266 139.6V135.6H271L275 47L282 37.4V139.6Z'),
  fill('woodLight', 'M271 135L275 47L278 43L274.6 135Z'),
  fill('gold', 'M275 47L282 37.4L289 47Z'),
  fill('goldDark', 'M282 37.4L289 47H282Z'),
  line('woodDark', 1, `M282 49V134M270.6 132H293.4${glyphs(278.4, 56, 8, 9.4, 1)}${glyphs(286, 56, 8, 9.4, 3)}`),
  line('void', 1, 'M292 104L287 108L289 114L284 119'),
  // Palme e arbusti
  line('void', 6, 'M396 141Q390 112 398 84'),
  line('woodMid', 3.4, 'M396 141Q390 112 398 84'),
  line('woodDark', 1, 'M392 130L396 131M391.4 122L395.6 123M391.6 114L395.4 115M392.6 106L396 107M394 98L398 99'),
  fill('leafDark', 'M398 85Q384 70 366 80Q378 80 384 86Q370 86 364 98Q380 92 398 87ZM397 85Q392 68 378 62Q388 74 392 84ZM400 84V66Q396 74 397 85Z'),
  line('leafMid', 1, 'M397 85Q384 74 370 79.6M396 87Q380 87 368 95M396 84Q390 71 381 64.6'),
  fill('flameDark', disc(395, 88, 2) + disc(398, 90, 2)),
  // Terreno: sabbia con le onde del vento
  fill('woodMid', rect(0, 138, 400, 22)),
  fill('wood', 'M0 138Q60 138 100 137Q160 134 210 138Q270 141 320 137Q370 135 400 138V145Q350 142 300 146Q240 150 190 145Q120 141 60 146Q30 148 0 147Z'),
  line('woodLight', 1.2, 'M0 138Q60 138 100 137Q160 134 210 138Q270 141 320 137Q370 135 400 138', ),
  line('woodDark', 1, spread(26, 14, (i, roll) => at('M-14 0Q-7 -2.4 0 0Q7 2.4 14 0', 18 + i * 14.4, 143 + (i % 4) * 4.4, roll(0.6, 1.1), 1))),
  line('woodLight', 0.7, spread(26, 14, (i, roll) => at('M-13 -1.2Q-7 -3.4 0 -1.2Q7 1.2 13 -1.2', 18 + i * 14.4, 143 + (i % 4) * 4.4, roll(0.6, 1.1), 1))),
  // Lastre affioranti, cocci, teschio di bue
  fill('woodDark', 'M20 152L26 148H52L60 153L48 157H26ZM96 155L104 150H132L138 155L128 159H102ZM196 154L204 149H236L244 154L232 158H204ZM336 155L344 150H372L380 155L368 159H342Z'),
  fill('wood', 'M23 151.6L27 149H51L56 152.6L47 155H27ZM99 154.4L105 151H131L135 154.6L127 157H103ZM199 153.4L205 150H235L240 153.6L231 156H205ZM339 154.4L345 151H371L376 154.6L367 157H343Z', 0.8),
  line('woodDark', 0.9, 'M38 149L36 155M118 151L114 154L117 157M220 150L222 156M212 152H217M228 153H233M358 151L355 157'),
  line('boneDark', 2.4, 'M280 148Q272 149 270 142M296 148Q304 149 306 142'),
  fill('bone', 'M281 144H295L297 148L292 151L291 158H285L284 151L279 148Z'),
  line('boneLight', 1.4, 'M270.4 143Q272 147.6 280 146.6M282 145H293M305.6 143Q304 147.6 296 146.6'),
  fill('void', disc(284.6, 149, 1.5) + disc(291.4, 149, 1.5) + 'M286 156H287.2V158H286ZM289 156H290.2V158H289Z'),
  fill('flameDark', 'M152 143L160 141L163 147L156 149ZM166 148L171 146L172 150Z'),
  line('goldMid', 1, 'M153.6 145L161 143'),
  line('woodDark', 1.6, many(BUSH, [[150, 140], [246, 141, 1.2], [310, 141, 0.9], [340, 141, 1.1]])),
  line('leafMid', 0.9, many(BUSH, [[150, 139.4, 0.9], [246, 140.4, 1.1], [310, 140.4, 0.8], [340, 140.4]])),
  fill('woodDark', tufts(140, 400, 12, 162, 11, 52), 0.8),
];

/** Il sole basso e le dune davanti, dietro ai combattenti */
const SUNSET: readonly Shape[] = [
  fill('flame', disc(16, 92, 62, 58), 0.07),
  fill('flame', disc(16, 92, 46, 43), 0.12),
  fill('flame', disc(16, 92, 31, 29), 0.24),
  fill('bloodDark', 'M-24 82Q0 79 20 82Q40 80 58 83Q30 87 -24 82ZM-30 95Q0 92 60 96Q20 100 -30 95Z', 0.45),
  // Dune davanti al sole
  fill('woodDark', 'M-66 112Q-30 104 0 108Q40 104 84 107Q60 124 0 126Q-50 124 -66 112Z'),
  fill('woodMid', 'M-160 138Q-70 112 0 119Q60 113 160 138Z'),
  line('wood', 1, 'M-130 130.6Q-60 113.6 0 119Q56 114 126 130'),
  line('woodDark', 0.9, 'M-70 124Q-40 119 -10 123M-50 129Q-20 126 6 129M30 125Q56 121 84 126M20 132Q50 129 78 132'),
];

/** Il colosso sepolto fino al mento, a sinistra */
export const COLOSSUS: readonly Shape[] = ([
  { d: 'M-214 142L-210 96L-196 48L-180 34H-150L-134 50L-122 98L-116 142Z', fill: 'void', stroke: 'void', width: 3 },
  fill('woodMid', 'M-212 141L-208 96L-195 50L-180 36H-150L-136 50L-124 98L-118 141Z'),
  fill('wood', 'M-212 141L-208 96L-195 50L-180 36H-170L-184 60L-190 100L-192 141Z'),
  fill('woodLight', 'M-206 96L-194 51L-181 37H-176L-190 56L-200 98L-203 126Z', 0.8),
  fill('woodDark', 'M-118 141L-124 98L-136 50L-150 36L-143 60L-138 100L-137 141Z'),
  line('goldMid', 2, 'M-196 62L-186 64M-200 74L-189 76M-204 87L-191 88M-207 100L-192 101M-209 114L-193 114M-210 128L-194 128M-133 62L-143 64M-129 74L-141 76M-126 87L-139 88M-123 100L-138 101M-121 114L-137 114M-119 128L-136 128'),
  fill('wood', 'M-188 64L-182 54H-149L-143 64L-141 100L-150 124L-160 132H-172L-182 124L-190 100Z'),
  fill('woodLight', 'M-188 64L-182 54H-172L-178 70L-180 98L-174 124L-170 132H-172L-182 124L-190 100Z'),
  fill('woodMid', 'M-143 64L-149 54H-155L-150 70L-149 98L-156 124L-160 132L-150 124L-141 100Z'),
  fill('goldDark', 'M-189 60L-182 50H-149L-142 60V65H-189Z'),
  fill('goldMid', 'M-189 60L-182 50H-168L-172 65H-189Z'),
  fill('gold', 'M-168.6 58Q-172 44 -166 40Q-160 44 -163 58ZM-186 59L-181 52H-176L-181 60Z'),
  fill('blood', disc(-165.8, 47, 1.4)),
  line('woodDark', 2.4, 'M-184 76Q-177 72 -170 77M-161 77Q-154 72 -147 76'),
  fill('void', 'M-184 84L-177 80L-169 84L-176 87ZM-162 84L-154 80L-147 84L-155 87Z'),
  fill('skyMid', disc(-176.4, 83.8, 2) + disc(-154.6, 83.8, 2)),
  line('woodDark', 1.4, 'M-169 85L-164 89M-184 85L-189 88M-162 85L-164 87'),
  fill('woodMid', 'M-165 78L-160 101L-164 104L-171 102Z'),
  line('woodLight', 1.4, 'M-166.4 79L-170 100'),
  line('woodDark', 1.6, 'M-174 113Q-165 110 -156 113M-171 117Q-165 119 -159 117'),
  line('void', 1.1, 'M-150 56L-153 66L-148 72L-151 82M-151 90L-155 98L-152 106M-182 96L-178 104L-181 112M-204 104L-198 110'),
  fill('woodMid', 'M-210 143Q-206 124 -188 130Q-168 122 -148 130Q-128 124 -106 143L-116 146H-206Z'),
  fill('wood', 'M-207 142Q-204 127 -188 132Q-168 125 -148 132Q-140 129 -132 130Q-150 138 -180 137Q-196 137 -207 142Z'),
] as Shape[]).map((s) => ({ ...s, d: at(s.d, -18, 0, 0.85, 1) }));

/** Cactus in fiore, a destra */
export const CACTUS: readonly Shape[] = [
  { d: 'M150 142V96Q150 88 157 88Q164 88 164 96V108H170V96Q170 91 174.6 91Q179 91 179 96V112Q179 118 172 118H164V142ZM150 126H142Q134 126 134 119V108Q134 103 138.6 103Q143 103 143 108V116H150Z', fill: 'void', stroke: 'void', width: 3 },
  fill('leafDark', 'M150 142V96Q150 88 157 88Q164 88 164 96V108H170V96Q170 91 174.6 91Q179 91 179 96V112Q179 118 172 118H164V142ZM150 126H142Q134 126 134 119V108Q134 103 138.6 103Q143 103 143 108V116H150Z'),
  fill('leafMid', 'M150 142V96Q150 88 157 88L158 90V142ZM170 110V96Q170 91 174.6 91V116H166V110ZM150 125H142Q134.6 125 134.6 118V108Q134.6 103.4 138.6 103V119H150Z'),
  line('leaf', 1, 'M151.6 138V97Q151.6 91 156 89.6M171.4 109V97Q171.4 93 174 92.6M136 117V109Q136 105.6 138 104.6'),
  line('leafDark', 1, 'M155 94V140M174 95V115M139 107V121M160 92V140'),
  line('boneLight', 0.8, 'M153 100L151 98.6M153 110L151 108.6M153 120L151 118.6M157.6 105L159.6 103.6M157.6 116L159.6 114.6M157.6 128L159.6 126.6M176.6 101L178.6 99.6M176.6 108L178.6 106.6M137 112L135 110.6'),
  fill('blood', 'M157 88L151.6 86L154 83L153.6 79.6L157 81L160.4 79.6L160 83L162.4 86Z'),
  fill('goldLight', disc(157, 85, 1.5)),
];

/** Scorpione e anfora */
const LEFTOVERS: readonly Shape[] = [
  fill('void', 'M112 153L116 149L121 149L123 145L120 141L124 142L126 146L124 151L118 154L121 156L116 155L113 157L108 155L105 156L107 152Z'),
  line('bloodMid', 1.1, 'M111 153L117 151L122 150L124 146L122.6 143'),
  { d: 'M183 142Q175 130 184 120L183 114H196L195 120Q200 130 196 142Z', fill: 'void', stroke: 'void', width: 2.4 },
  fill('flameDark', 'M183 142Q175 130 184 120L183 114H196L195 120Q200 130 196 142Z'),
  fill('flame', 'M183 141Q177 130 185 120.6L184.6 115H187.6L187 121Q182 130 186 141Z', 0.8),
  line('void', 1, 'M179.4 128L183 131L186 128L189 131L192 128L195 131L199 128M180 134H198.6M192 116L189 121L191 125'),
];

const gusts = (seed: number, y0: number, y1: number, h: number) => {
  const one = spread(7, seed, (i, roll) => disc(roll(0, 30) + i * 54 + 20, roll(y0, y1), roll(14, 34), h));
  return [-800, -400, 0, 400, 800].map((x) => at(one, x, 0)).join('');
};

export const DESERT: Scene = {
  tile: TILE,
  center: [...SUNSET, ...COLOSSUS, ...CACTUS, ...LEFTOVERS],
  live: drifting([
    { move: 'rq-drift-sand', shapes: [
      { d: gusts(5, 118, 150, 0.7), fill: 'goldLight', opacity: 0.3 },
      { d: gusts(83, 128, 156, 1.2), fill: 'woodLight', opacity: 0.35 },
    ] },
  ]),
};
