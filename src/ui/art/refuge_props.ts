/** Le cose piccole della stanza: mensola dei trofei, targhe, ceppo, festone, luce. */

import type { Phase } from '../../lib/refuge';
import type { ColorName, Shape } from './art';
import { disc, fill, line, outline } from './props_base';

/** La mensola dei trofei, coi pioli dove si appendono le targhe */
export const TROPHY_SHELF: readonly Shape[] = [
  fill('M78 50H298V62H292L288 68H282V62H94V68H88L84 62H78Z', 'void'),
  fill('M79.6 51.6H296.4V56H79.6Z', 'wood'),
  fill('M79.6 51.6H296.4V53H79.6Z', 'woodLight'),
  fill('M79.6 56H296.4V60.4H79.6Z', 'woodMid'),
  line('M86 58.4H122M132 58H168M180 58.6H214M226 58H258M268 58.4H290', 'woodDark', 0.9),
  fill('M89 60.4H92.6V66.4H89ZM283.6 60.4H287.2V66.4H283.6Z', 'steel'),
  line('M81 54H81.2M295 54H295.2M81 58H81.2M295 58H295.2', 'goldLight', 1.5),
];

/** Quello che resta sul camino: tazza, teschietto, mozzicone, clessidra */
export const MANTEL_THINGS: readonly Shape[] = [
  outline('M152 64H158V72H152ZM215 63.6H222V72H215ZM201 66L204 63.6H208L210 66V69L208 72H203L201 69Z', 2),
  fill('M152 64H158V72H152Z', 'skyMid'),
  fill('M152 64H154V72H152Z', 'sky'),
  line('M159 66H160.6V69.6H159', 'skyMid', 1.1),
  fill('M201 66L204 63.6H208L210 66V69L208 72H203L201 69Z', 'bone'),
  line('M203.6 67.4V67.6M207 67.4V67.6', 'void', 1.7),
  fill('M215 63.6H222V65H215ZM215 70.6H222V72H215Z', 'gold'),
  fill('M216 65H221L219 67.8L221 70.6H216L218 67.8Z', 'skyLight'),
  fill('M216.4 70.6L218.5 68.6L220.6 70.6Z', 'goldMid'),
];

/** Erbe e agli appesi alla trave, sopra il letto */
export const HERBS: readonly Shape[] = [
  line('M64 14V24M44 14V26', 'void', 2.6),
  line('M64 14V24M44 14V26', 'bone', 1.1),
  outline('M62 23H66L70 36L66 42L62 44L58 39L57.6 34Z', 2),
  fill('M62 23H66L70 36L66 42L62 44L58 39L57.6 34Z', 'leafDark'),
  line('M63.6 25L60 38M64.4 25L63.4 41M65 25L67.4 37', 'leaf', 1.5),
  line('M59 34V34.2M62 39V39.2M66.4 33V33.2M65 38V38.2', 'manaLight', 2),
  fill('M61 25H67V27H61Z', 'blood'),
  fill(disc(41.4, 28, 3.6) + disc(46.6, 30.6, 3.6) + disc(41.6, 34, 3.6) + disc(46, 37, 3.4), 'void'),
  fill(disc(41.4, 28, 2.4) + disc(46.6, 30.6, 2.4) + disc(41.6, 34, 2.4) + disc(46, 37, 2.2), 'boneLight'),
  line('M42.6 29.6L42 26.6M47.8 32L47.2 29M42.8 35.6L42.2 32.6', 'boneDark', 0.8),
];

/** Il ceppo su cui poggia la luce */
export const STUMP: readonly Shape[] = [
  outline('M259 199L263 195H301L305 199L303 215H261Z', 2.6),
  fill('M259 199H305L303 215H261Z', 'woodMid'),
  fill('M259 199H269L269 215H261Z', 'wood'),
  fill('M263 195H301L305 199L301 203H263L259 199Z', 'woodLight'),
  line('M267 199Q282 195.6 297 199Q282 202.6 267 199ZM275 199H289', 'wood', 0.9),
  line('M265 205V213M274 206V214M283 205V210M291 206V214M298 205V212', 'woodDark', 1.1),
  fill('M295 209L302 207L303 215H294Z', 'leafMid'),
];

/** Il festone delle giornate vinte */
const FLAG_COLORS: readonly ColorName[] = ['blood', 'gold', 'sky', 'leaf', 'mana'];
const flagY = (x: number) => 17 + 13 * Math.sin((((x - 12) % 119) / 119) * Math.PI);
const FLAGS = Array.from({ length: 24 }, (_, i) => 18 + i * 15);
const flag = (x: number, grow: number): string => {
  const y = Math.round(flagY(x) * 10) / 10;
  return `M${x - 4 - grow} ${y - grow}H${x + 4 + grow}L${x} ${y + 9 + grow * 1.6}Z`;
};

export const GARLAND: readonly Shape[] = [
  line(`M12 17${FLAGS.map((x) => `L${x} ${Math.round(flagY(x) * 10) / 10}`).join('')}`, 'bone', 1.2),
  fill(FLAGS.map((x) => flag(x, 1.3)).join(''), 'void'),
  ...FLAG_COLORS.map((color, c) =>
    fill(FLAGS.filter((_, i) => i % FLAG_COLORS.length === c).map((x) => flag(x, 0)).join(''), color)
  ),
  // Coriandoli per terra
  ...FLAG_COLORS.map((color, c) =>
    fill(
      Array.from({ length: 6 }, (_, i) => {
        const x = 108 + ((i * 61 + c * 37) % 168);
        const y = 158 + ((i * 29 + c * 17) % 68);
        return `M${x} ${y}h2.6l-.6 2h-2.6Z`;
      }).join(''),
      color
    )
  ),
];

/** Giro contrario ai cerchi: dove si sovrappongono resta un buco, cioe' la luce */
const DARK = 'M0 0V232H380V0Z';
const SHAFT = 'M238 66H292L262 232H142Z';
const SHAFT_CORE = 'M248 66H266L212 232H170Z';

export interface Light {
  /** Moltiplicata sulla scena: scurisce senza velare i neri */
  shade: readonly Shape[];
  /** Posata sopra: raggi e aloni */
  glow: readonly Shape[];
}

/** Solo tinte sopra la scena: la stanza resta la stessa, cambia l'ora */
export const LIGHT: Readonly<Record<Phase, Light>> = {
  morning: {
    shade: [fill(DARK, 'goldLight', 0.4)],
    glow: [fill(SHAFT, 'goldLight', 0.2), fill(SHAFT_CORE, 'white', 0.1)],
  },
  day: { shade: [], glow: [fill(SHAFT, 'white', 0.1), fill(SHAFT_CORE, 'white', 0.07)] },
  evening: {
    shade: [fill(DARK, 'flameLight', 0.55), fill(DARK + disc(188, 128, 70), 'mana', 0.3)],
    glow: [fill(SHAFT, 'flame', 0.18), fill(disc(188, 130, 44), 'flame', 0.08)],
  },
  night: {
    shade: [
      fill(DARK + disc(188, 130, 70) + disc(282, 164, 46), 'steel', 0.6),
      fill(DARK + disc(188, 130, 56) + disc(282, 164, 34), 'steel', 0.6),
      fill(DARK, 'skyLight', 0.4),
    ],
    glow: [
      fill(disc(188, 130, 56) + disc(282, 164, 34), 'flame', 0.07),
      fill(disc(188, 130, 36) + disc(282, 162, 20), 'flame', 0.1),
    ],
  },
};

const SHIELD = 'M8 5H56L59 9V42L50 52L32 60L14 52L5 42V9Z';
type Metal = readonly [dark: ColorName, mid: ColorName, base: ColorName, light: ColorName];

/** La targa: legno, oro per i dorati, brina per gli stagionali */
const plaque = ([dark, mid, base, light]: Metal): readonly Shape[] => [
  outline(SHIELD, 4),
  fill(SHIELD, base),
  fill('M56 5L59 9V42L50 52L32 60V54L46 48L53 40V11Z', mid),
  fill('M8 5H56L53 11H11V40L18 48L32 54V60L14 52L5 42V9Z', base),
  fill('M8 5H56L53.6 8.4H9.6L8 11V41L5 42V9Z', light),
  fill('M10 10H54V47H10Z', 'void'),
  fill('M12 12H52V45H12Z', dark),
  fill('M12 12H52L12 30Z', mid, 0.5),
  line('M7.4 20L9 22M7 30L8.6 31M56 18L57.4 20M55.6 32L57.2 34', dark, 1),
  fill(disc(8.6, 8, 1.5) + disc(55.4, 8, 1.5), 'steelLight'),
  fill('M20 48.6H44L42 54H22Z', 'void'),
  fill('M21.6 49.8H42.4L41 52.8H23Z', 'gold'),
  line('M25 51.3H33M36 51.3H39', 'goldDark', 1),
];

export const PLAQUE: Readonly<Record<'plain' | 'gold' | 'season', readonly Shape[]>> = {
  plain: plaque(['woodDark', 'woodMid', 'wood', 'woodLight']),
  gold: plaque(['goldDark', 'goldMid', 'gold', 'goldLight']),
  season: plaque(['skyDark', 'skyMid', 'sky', 'skyLight']),
};

/** Il posto vuoto: un piolo e il segno sul muro */
export const EMPTY_PLAQUE: readonly Shape[] = [
  { d: SHIELD, fill: 'void', opacity: 0.35 },
  { d: SHIELD, stroke: 'steel', width: 2, opacity: 0.8 },
  fill(disc(32, 14, 4), 'void'),
  fill(disc(32, 14, 2.6), 'steel'),
  fill(disc(31.2, 13.2, 1), 'steelLight'),
];
