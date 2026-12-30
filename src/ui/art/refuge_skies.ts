/**
 * Il fuori delle finestre, che cambia con l'ora.
 *
 * Le figure in vendita sono di giorno. Qui si ridipinge solo quello che sta
 * dietro il vetro — cielo, terra, acqua — e si aggiungono luna e stelle: il
 * telaio resta quello comprato. Le zone sono intervalli di tracciati, percio'
 * chi tocca una finestra ricontrolli i numeri (refuge.test.ts li prova).
 */

import type { Phase } from '../../lib/refuge';
import type { Art, ColorName, Shape } from './art';
import { disc, fill, line } from './props_base';

type Paint = Partial<Record<ColorName, ColorName>>;
type Dark = 'evening' | 'night';
type Zone = 'sky' | 'land' | 'water' | 'glass' | 'sun';

const PAINT: Record<Dark, Record<Zone, Paint>> = {
  evening: {
    sky: { skyMid: 'bloodLight', sky: 'flame', skyLight: 'flameLight', white: 'manaLight', goldLight: 'flameLight', gold: 'flame', flameLight: 'flame', steelMid: 'manaDark', steelDark: 'manaDark' },
    land: { steelMid: 'manaDark', steel: 'manaMid', white: 'flameLight', leafMid: 'leafDark', leaf: 'leafMid', leafDark: 'night', skyLight: 'flameLight', steelDark: 'night' },
    water: { skyMid: 'manaMid', skyDark: 'manaDark', sky: 'flame', white: 'flameLight', skyLight: 'flameLight' },
    glass: { skyDark: 'bloodMid', skyMid: 'bloodLight', manaDark: 'manaMid', manaMid: 'flameLight' },
    sun: { goldMid: 'flameDark', gold: 'flame', goldLight: 'flameLight' },
  },
  night: {
    sky: { skyMid: 'night', sky: 'night', skyLight: 'night', white: 'steelDark', flameLight: 'steelDark', steelMid: 'night', steelDark: 'night' },
    land: { steelMid: 'steelDark', steel: 'steelMid', white: 'steelLight', leafMid: 'leafDark', leaf: 'leafDark', leafDark: 'void', skyLight: 'sky', steelDark: 'void' },
    water: { skyMid: 'skyDark', skyDark: 'night', night: 'void', sky: 'skyMid', white: 'steelLight', skyLight: 'skyMid' },
    glass: { skyDark: 'night', skyMid: 'skyDark', manaDark: 'night', manaMid: 'manaDark' },
    sun: { goldMid: 'steelMid', gold: 'steelLight', goldLight: 'white' },
  },
};

interface View {
  zones: readonly (readonly [Zone, from: number, to: number])[];
  /** Tracciati che di notte spariscono: il sole, una nuvola di troppo */
  gone: readonly number[];
  /** Prima di quale tracciato vanno luna e stelle */
  before: number;
  /** Centro e raggio della luna; assente dove c'e' gia' un disco da ridipingere */
  moon?: readonly [number, number, number];
  stars: readonly (readonly [number, number])[];
}

const VIEWS: Readonly<Record<string, View>> = {
  '': {
    zones: [['sky', 1, 5], ['land', 6, 9]], gone: [5], before: 6, moon: [23, 17, 4],
    stars: [[28.4, 11.6], [18.4, 24], [28, 23], [36.4, 23], [36.6, 13], [45.4, 21], [19, 30]],
  },
  'decor:roundwindow': {
    zones: [['sky', 8, 13], ['land', 14, 21]], gone: [11], before: 14, moon: [22.6, 20, 4],
    stars: [[27.6, 15.4], [17.4, 25], [27.4, 25], [36.4, 15.6], [44.4, 21.6], [41, 24], [47.6, 26]],
  },
  'decor:porthole': {
    zones: [['sky', 1, 6], ['water', 14, 19]], gone: [3, 4], before: 7, moon: [42.6, 22.6, 5],
    stars: [[17, 24], [21.6, 18.4], [35.6, 16], [37.6, 25], [48.6, 27], [31, 13.6], [15.6, 28.6]],
  },
  'decor:stained': {
    zones: [['glass', 1, 4], ['sun', 7, 9]], gone: [], before: 6,
    stars: [[27.6, 10.6], [36.4, 10.6], [20.6, 14.6], [43.4, 14.6], [14.8, 38.6], [49.2, 38.6]],
  },
};

const twinkle = ([x, y]: readonly [number, number]) =>
  `M${x} ${y - 1.3}L${x + 0.5} ${y}L${x} ${y + 1.3}L${x - 0.5} ${y}ZM${x - 1.3} ${y}L${x} ${y - 0.5}L${x + 1.3} ${y}L${x} ${y + 0.5}Z`
    .replace(/\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));

function nightLights({ moon, stars }: View): Shape[] {
  const lights = [
    fill(stars.filter((_, i) => i % 2 === 0).map(twinkle).join(''), 'white'),
    line(stars.filter((_, i) => i % 2).map(([x, y]) => `M${x} ${y}h.1`).join(''), 'goldLight', 1),
  ];
  if (!moon) return lights;
  const [x, y, r] = moon;
  return [
    fill(disc(x, y, r + 1.8), 'steelMid', 0.5),
    ...lights,
    fill(disc(x, y, r), 'boneLight'),
    fill(disc(x + 1.4, y + 0.8, 1), 'bone'),
    fill(disc(x - 1.6, y + 1.4, 0.7), 'bone'),
    fill(disc(x - 0.6, y - 1.6, 0.6), 'bone'),
  ];
}

/** La finestra a quell'ora; di mattina e di giorno e' quella comprata, intatta */
export function windowAt(figure: Art, id: string, phase: Phase): Art {
  const view = VIEWS[id];
  if (!view || phase === 'morning' || phase === 'day') return figure;
  const night = phase === 'night';
  const shapes = figure.shapes.flatMap((shape, i) => {
    const zone = view.zones.find(([, from, to]) => i >= from && i <= to)?.[0];
    const paint: Paint = zone ? PAINT[phase][zone] : {};
    const own = night && view.gone.includes(i) ? [] : [{
      ...shape,
      ...(shape.fill && { fill: paint[shape.fill] ?? shape.fill }),
      ...(shape.stroke && { stroke: paint[shape.stroke] ?? shape.stroke }),
    }];
    return night && i === view.before ? [...nightLights(view), ...own] : own;
  });
  return { ...figure, shapes };
}
