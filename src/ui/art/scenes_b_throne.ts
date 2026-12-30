/** Sala del trono in rovina: vetrate rotte, stendardi strappati, nessuno sul trono. */

import type { ColorName, Shape } from './art';
import type { Scene } from './scene_kit';
import { type Area, box, courses, disc, everywhere, fill, line, moving, specks, stamp } from './scenes_b_kit';

/** Vano ad arco acuto, centrato in x, alto da `top` a `foot`, largo 2*w */
const arch = (x: number, top: number, w: number, foot: number): string =>
  `M${x - w} ${foot}V${top + w * 1.5}Q${x - w} ${top + w * 0.5} ${x} ${top}Q${x + w} ${top + w * 0.5} ${x + w} ${top + w * 1.5}V${foot}Z`;

/** Una vetrata: cielo dietro, piombi, e i vetri colorati rimasti attaccati */
function stainedGlass(x: number): Shape[] {
  const piece = (color: ColorName, d: string) => fill(color, stamp(d, [x, 62]), 0.9);
  return [
    fill('void', arch(x, 12, 24, 114)),
    fill('steelDark', arch(x, 15, 21.6, 112)),
    fill('steelMid', `M${x - 21.6} 112V47Q${x - 21.6} 26 ${x} 15L${x} 19Q${x - 18.4} 28 ${x - 18.4} 47V112Z`),
    fill('skyDark', arch(x, 20, 18, 110)),
    fill('skyMid', `M${x - 18} 58L${x - 4} 54L${x + 18} 62V84L${x + 2} 78L${x - 18} 86Z`, 0.35),
    fill('ink', specks(x, 7, [x - 14, 34, x + 14, 80], 0.8, 1.6), 0.8),
    // Rosone in alto, quasi intero
    piece('manaMid', 'm0 -38l6 5l-2 6l-8 0l-2 -6z'), piece('blood', 'm-6 -33l-6 6l1 7l7 -7z'), piece('skyMid', 'm6 -33l6 6l-1 7l-7 -7z'),
    piece('goldMid', 'm-4 -27h8l3 7l-7 6l-7 -6z'), piece('leafMid', 'm-11 -20l4 0l5 6l-3 4l-9 -2z'), piece('bloodMid', 'm11 -20l-4 0l-5 6l3 4l9 -2z'),
    // In basso restano i cocci, a denti di sega
    piece('bloodMid', 'm-18 48v-22l5 6l1 9l4 7z'), piece('manaMid', 'm-18 24v-20l4 7l-1 8z'), piece('skyMid', 'm18 48v-28l-6 10l2 6l-5 12z'),
    piece('goldMid', 'm-7 48l3 -11l3 5l1 6z'), piece('leafMid', 'm18 14v-20l-5 8l2 5z'), piece('blood', 'm1 48l2 -9l5 4l1 5z'),
    fill('goldLight', stamp('m-3 -26h4l-5 5l-1 -1z', [x, 62]), 0.8),
    line('void', 1.6, `M${x} 20V44M${x} 98V110M${x - 18} 48H${x - 8}M${x + 8} 48H${x + 18}M${x - 18} 70H${x - 12}M${x + 13} 70H${x + 18}M${x - 18} 90H${x - 9}M${x + 9} 92H${x + 18}M${x - 8} 98V110M${x + 8} 100V110`),
    line('void', 1, stamp('m0 -38l6 5l6 6l-1 7l3 6m-14 -24l-6 5l-6 6l1 7l-3 6m6 -13h8l3 7l-7 6l-7 -6z', [x, 62])),
    fill('void', box(x - 27, 111, 54, 6)), fill('steelMid', box(x - 25.6, 112, 51.2, 3.8)), line('steel', 0.9, `M${x - 25.6} 112.4h51`),
  ];
}

/** Colonna scanalata; `top` e' dove si e' spezzata, 0 se regge ancora */
function pillar(x: number, top: number): Shape[] {
  const crown = top === 0
    ? [fill('void', `M${x - 15} 10H${x + 15}V18L${x + 10} 27H${x - 10}L${x - 15} 18Z`), fill('steelMid', `M${x - 13.6} 11.4H${x + 13.6}V17.4L${x + 9} 25.6H${x - 9}L${x - 13.6} 17.4Z`),
      line('steel', 1, `M${x - 13} 12H${x + 13}M${x - 12} 18.6H${x + 6}`), line('goldDark', 1.4, `M${x - 9} 24.6H${x + 9}`)]
    : [];
  const cut = top === 0 ? `M${x - 9} 26H${x + 9}` : `M${x - 9} ${top + 9}L${x - 5} ${top + 3}L${x - 2} ${top + 6}L${x + 2} ${top}L${x + 5} ${top + 8}L${x + 9} ${top + 12}`;
  const y = top === 0 ? 28 : top + 14;
  return [
    fill('void', `${cut}V130H${x - 9}Z`), line('void', 3, `${cut}V130H${x - 9}Z`),
    fill('steelMid', `${cut}V130H${x - 9}Z`),
    fill('steelDark', `M${x + 2} ${y}H${x + 9}V130H${x + 2}Z`),
    fill('steel', `M${x - 8} ${y + 1}H${x - 5.6}V129H${x - 8}Z`, 0.8),
    line('steelDark', 1.1, `M${x - 4} ${y}V130M${x} ${y}V130M${x + 4} ${y}V130`), line('night', 1, `M${x + 7} ${y}V130`),
    line('void', 0.9, `M${x - 9} 78l5 3l-1 6l5 4M${x + 9} 100l-5 2l-2 6M${x - 6} 118l4 -3`),
    fill('void', `M${x - 15} 139V131H${x - 12}V127H${x + 12}V131H${x + 15}V139Z`),
    fill('steelMid', `M${x - 13.6} 138V132.4H${x + 13.6}V138ZM${x - 10.6} 131V128.4H${x + 10.6}V131Z`),
    line('steel', 0.9, `M${x - 13} 133H${x + 13}M${x - 10} 129H${x + 9}`),
    ...crown,
  ];
}

const IVY = 'm0 0q4 14 -1 26q-4 12 2 24q3 9 -1 18';
const LEAF = 'm0 0l-4 -1l-1 -3l3 -1l2 -2l2 3l-1 3z';
const ivy = (x: number, y: number, s = 1): Shape[] => {
  const at = [[1, 6], [-3, 12], [3, 18], [-4, 26], [1, 30], [-5, 38], [0, 44], [3, 52], [-2, 60], [2, 66]] as const;
  return [
    line('leafDark', 1.6, stamp(IVY, [x, y, s])),
    fill('leafDark', stamp(LEAF, ...at.map(([a, b]) => [x + a * s + 1, y + b * s + 1.4, s * 1.3] as const))),
    fill('leafMid', stamp(LEAF, ...at.map(([a, b]) => [x + a * s, y + b * s, s] as const))),
  ];
};

const candelabra: Shape[] = [
  line('void', 4.4, 'M172 140V94M160 104Q160 112 172 112Q184 112 184 104M164 141L172 134L180 141'),
  line('goldMid', 2, 'M172 139V95M160 104Q160 112 172 112Q184 112 184 104M164 140.6L172 134L180 140.6'),
  line('gold', 0.8, 'M171.4 138V96M159.4 104Q160 111.4 171 111.4'),
  fill('goldDark', 'M157 103h6v2h-6zM169 94h6v2h-6zM181 103h6v2h-6zM170 120h4v3h-4z'),
  fill('bone', 'M158.4 96h3.2v7h-3.2zM170.4 86h3.2v8h-3.2zM182.4 98h3.2v5h-3.2z'), fill('boneLight', 'M158.4 96h1.2v7h-1.2zM170.4 86h1.2v8h-1.2zM182.4 98h1.2v5h-1.2z'),
];
const FLAMES: Shape[] = [
  fill('flame', stamp('m0 0q-3.4 -3 0 -9q3.4 6 0 9z', [160, 96], [172, 86])),
  fill('goldLight', stamp('m0 0q-1.6 -1.6 0 -5q1.6 3.4 0 5z', [160, 96], [172, 86])),
];

/** Il lampadario caduto: un cerchio storto, le catene, e qualche cero */
const chandelier: Shape[] = [
  line('void', 2.6, 'M306 0V26l3 5'), line('goldDark', 1.2, 'M306 0V26l3 5'),
  line('void', 5, 'M284 146Q286 134 312 132Q338 131 342 140Q340 150 314 152Q288 153 284 146M300 134L318 118L336 134'),
  line('goldMid', 2.6, 'M284 146Q286 134 312 132Q338 131 342 140Q340 150 314 152Q288 153 284 146'), line('goldDark', 1.4, 'M300 134L318 118L336 134M318 118l-3 -7l4 -5'),
  line('gold', 0.9, 'M284.4 144Q288 134.6 312 132.6'),
  fill('bone', stamp('m0 0h3v-7h-3z', [289, 139], [305, 133], [327, 133], [337, 139])), fill('goldDark', stamp('m-1.4 0h6v2h-6z', [289, 139], [305, 133], [327, 133], [337, 139])),
];

const RUBBLE = 'm0 0l1 -6l5 -4l7 1l4 5l-1 4z';
const RUBBLE_LIT = 'm2 -5l4 -4l6 1l-4 2l-4 3z';
const STONES = [[134, 143, 0.7], [206, 152, 0.9], [220, 155, 1.3], [240, 146, 0.8], [262, 157, 1.2], [276, 149, 0.6], [350, 156, 1.1], [368, 159, 0.8], [118, 157, 0.5]] as const;

const floor: Shape[] = [
  fill('night', 'M0 138H400V160H0Z'),
  fill('steelDark', 'M46 138H72L82 145H52ZM98 138H126L142 145H112ZM156 138H186L206 145H174ZM218 138H248L272 145H240ZM282 138H314L342 145H306ZM348 138H380L400 143V145H378ZM52 145H20L22 152H58ZM82 145H112L126 152H90ZM142 145H174L194 152H158ZM206 145H240L264 152H228ZM272 145H306L336 152H300ZM342 145H378L400 150V152H374ZM58 152H90L102 160H66ZM126 152H158L178 160H142ZM194 152H228L254 160H218ZM264 152H300L332 160H294ZM336 152H374L400 158V160H370Z'),
  line('void', 1, 'M0 145H400M0 152H400', 0.8),
  line('steelMid', 0.8, 'M47 138.6H72M99 138.6H126M157 138.6H186M219 138.6H248M283 138.6H314M349 138.6H380M83 145.6H112M143 145.6H174M207 145.6H240M273 145.6H306M343 145.6H378M127 152.6H158M195 152.6H228M265 152.6H300M337 152.6H374', 0.7),
  line('void', 1.1, 'M88 142l8 3l-2 6l7 3M150 141l10 4l3 7l12 3M254 140l-6 6l8 5l-3 7M322 147l12 4l-2 8M190 143l-8 3'),
  // La luce delle vetrate, stesa a terra a colori
  fill('manaMid', 'M168 140L190 140L176 147L152 147Z', 0.4), fill('bloodMid', 'M192 140L214 140L204 147L180 147Z', 0.5), fill('skyMid', 'M150 149L176 149L160 157L132 157Z', 0.35), fill('goldMid', 'M180 149L200 149L188 157L166 157Z', 0.3),
];

const relics: Shape[] = [
  fill('void', stamp(RUBBLE, ...STONES.map(([x, y, s]) => [x - 1, y + 1, s * 1.16] as const))), fill('steelMid', stamp(RUBBLE, ...STONES)), fill('steel', stamp(RUBBLE_LIT, ...STONES)),
  // La corona, rotolata fin li'
  fill('void', 'M186 156L183 145L188 148L190.4 142.6L194.6 147L199 143L200.4 148.6L205 146L203 156.6Z'),
  fill('goldMid', 'M187 155L185 147.6L188.6 150L190.8 145.4L194.6 149.4L198.2 145.6L199.6 151L203 149L201.8 155.4Z'), fill('goldLight', 'M187 155L185 147.6L188.6 150L189 155Z'),
  fill('blood', box(190, 151.6, 2.2, 2.2)), fill('sky', box(195.6, 151.6, 2.2, 2.2)),
  // Spada e scudo dell'ultima guardia
  line('void', 3.8, 'M246 148L256 118M249 120L262 124.6'), line('steelLight', 2, 'M246.8 146.6L253.6 125'), line('steel', 0.8, 'M247.8 146.6L254.6 125'), line('goldMid', 1.9, 'M250 120.8L261 124.4'), line('bloodMid', 1.8, 'M255.6 121.8L257.6 116'),
  fill('void', 'M352 130L364 126L376 131L375 143L364 152L353 143Z'), fill('bloodMid', 'M354 131.6L364 128V149.6L354.8 142Z'), fill('bloodDark', 'M364 128L374 132.4L373.4 142L364 149.6Z'),
  line('goldMid', 1.3, 'M354 131.6L364 128L374 132.4L373.4 142L364 149.6L354.8 142ZM364 128V149M354 137.6H374'), line('void', 1, 'M368 129l-3 6l3 4l-4 6'),
  // Un corvo, unico suddito rimasto
  fill('void', 'M252 66L256 60L262 58L265 53.6L270 53L275 55.6L270.4 57.6L269 63L263 69L254 72L246 76Z'), line('steelDark', 1, 'M254 68L262 63.6L267 60M256 70L263 67'), fill('gold', box(269, 54.4, 1.2, 1.2)), line('void', 1, 'M262 69v4M265 67v5'),
];

/** Le aste restano ferme; i drappi stanno in `live` */
const poles = line('goldDark', 2.4, 'M212 26H240M364 26H392');
const drape = (x: number): Shape[] => [
  fill('void', `M${x - 13} 26H${x + 13}V84L${x + 8} 79L${x + 5} 92L${x + 1} 84L${x - 4} 98L${x - 7} 88L${x - 13} 94Z`),
  fill('bloodMid', `M${x - 11.6} 27H${x + 11.6}V80L${x + 7.4} 75.6L${x + 4.6} 87L${x + 1} 80L${x - 4} 93L${x - 6.6} 84L${x - 11.6} 90Z`),
  fill('blood', `M${x - 11.6} 27H${x - 5}L${x - 6} 82L${x - 11.6} 90ZM${x + 2} 27H${x + 5}L${x + 4} 78L${x + 1} 80Z`, 0.85),
  line('goldMid', 1, `M${x - 9.4} 28V84M${x + 9.4} 28V76`),
  fill('goldMid', stamp('m0 0l-6 -5l2.4 -1l-1.4 -6l3.4 2.6l1.6 -4l1.6 4l3.4 -2.6l-1.4 6l2.4 1zm-4 2h8v2h-8z', [x, 56])),
  fill('void', `M${x + 4} 66l4 3l-2 5l-4 -3zM${x - 9} 38l3 2l-2 4z`),
];

const tile: Shape[] = [
  fill('night', 'M0 0H400V160H0Z'),
  line('void', 1.2, courses([0, 10, 400, 138], 12, 30), 0.7),
  fill('steelDark', stamp('m0 0h28v10h-28z', [16, 23], [106, 35], [226, 47], [346, 11], [136, 107], [286, 119], [61, 59], [346, 83], [226, 95]), 0.4),
  fill('void', 'M0 0H400V10L372 12L356 8L330 13L306 9L280 14L262 9L236 12L210 9L190 14L160 9L120 12L80 8L40 11L0 8Z'),
  ...stainedGlass(188), ...stainedGlass(316),
  // Fasci di luna
  fill('steelLight', 'M170 40L206 40L176 146L122 146ZM298 40L334 40L300 146L240 146Z', 0.09), fill('steelLight', 'M180 40H192L158 146H140ZM310 40H322L284 146H266Z', 0.08),
  poles,
  ...pillar(144, 0), ...pillar(258, 62), ...pillar(352, 0),
  ...ivy(136, 24, 0.9), ...ivy(266, 80, 0.7), ...ivy(390, 8, 1.2),
  ...floor, ...candelabra, ...chandelier, ...relics,
];

/** Il trono, vuoto: la sagoma piu' alta della sala, scura quanto basta */
const center: Shape[] = [
  fill('void', arch(0, 8, 62, 138), 0.75), line('steelDark', 2.4, arch(0, 10, 59, 137)), line('steelMid', 0.8, arch(0, 13, 56, 136), 0.5),
  fill('bloodDark', 'M-54 138V72Q-50 40 -8 22L0 26L8 22Q50 40 54 72V138H40Q44 84 0 36Q-44 84 -40 138Z', 0.75),
  line('void', 1.2, 'M-48 134Q-50 80 -14 32M48 134Q50 80 14 32M-44 134Q-44 90 -20 52M44 134Q44 90 20 52', 0.6),
  line('goldDark', 1.2, 'M-40 137Q-44 84 0 36Q44 84 40 137', 0.7),
  fill('night', 'M-78 138V133H-66V128H-54V123H54V128H66V133H78V138Z'), line('steelMid', 0.9, 'M-78 133.4H-66M-66 128.4H-54M-54 123.4H54M54 128.4H66M66 133.4H78M-66 133.4H66', 0.6),
  fill('void', 'M-24 124V66L-30 46L-20 54L-14 36L-6 48L0 26L6 48L14 36L20 54L30 46L24 66V124ZM-34 124V92H-22V124ZM34 124V92H22V124Z'),
  fill('steelDark', 'M-21 123V66L-24 54L-18 60L-13 44L-6 55L0 36L6 55L13 44L18 60L24 54L21 66V123ZM-32 123V95H-23V123ZM32 123V95H23V123Z'),
  fill('bloodDark', 'M-14 104V68Q0 56 14 68V104Z'), fill('bloodMid', 'M-20 104H20V111H-20Z', 0.8), line('goldDark', 1, 'M-14 104V68Q0 56 14 68V104M-20 111H20M-32 96H-23M32 96H23'),
  fill('goldDark', disc(0, 49, 2.4) + disc(-13, 51, 1.4) + disc(13, 51, 1.4)), line('void', 0.9, 'M6 70l-4 8l5 6l-4 9M-10 74l3 5'),
  fill('bloodDark', 'M-22 123H22L30 138L46 160H-46L-30 138Z'), line('goldDark', 1.2, 'M-19 124L-27 138L-42 160M19 124L27 138L42 160', 0.8),
  fill('void', 'M14 146l8 2l-3 5l-9 -2zM-26 155l5 -4l4 5z', 0.6),
];

const dust = (seed: number, n: number): Shape[] => {
  const area = (top: number): Area => [-800, top, 800, top + 160];
  return [fill('bone', specks(seed, n, area(0), 0.8, 1.5) + specks(seed, n, area(160), 0.8, 1.5), 0.5)];
};

const live = () => [
  everywhere(() => [
    createCloth(226), createCloth(378),
    moving('rq-sb-flame', FLAMES, 'flame'),
  ]),
  moving('rq-sb-dust', dust(13, 70), 'dust'),
];

const createCloth = (x: number) => moving('rq-sb-cloth', drape(x), x);

export const THRONE: Scene = { tile, center, live };
