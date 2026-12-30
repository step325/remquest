/** Sala giochi: tutto su una griglia di quattro unita', senza una curva. */

import { type Art, type ColorName, type Shape, art } from './art';
import { type StrikeArt, crossed, rim } from './strikes_kit';

const KEY: Readonly<Record<string, ColorName>> = {
  o: 'void', m: 'manaDark', M: 'mana', s: 'skyMid', S: 'skyLight', y: 'gold', Y: 'goldLight',
  f: 'flame', b: 'blood', B: 'bloodLight', g: 'leaf', G: 'leafLight', w: 'ink', d: 'goldDark',
};

/** Da righe di lettere a quadretti; le file vicine diventano un tratto solo */
function grid(rows: readonly string[], cell = 4): Shape[] {
  const paths = new Map<ColorName, string>();
  rows.forEach((row, y) => {
    for (const { 0: run, index } of row.matchAll(/([a-zA-Z])\1*/g)) {
      const [x0, y0] = [index * cell, y * cell];
      const [x1, y1] = [x0 + run.length * cell, y0 + cell];
      const color = KEY[run[0]];
      paths.set(color, `${paths.get(color) ?? ''}M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}L${x0} ${y1}Z`);
    }
  });
  const cells = [...paths].map(([fill, d]): Shape => ({ d, fill }));
  return [rim('void', cells.map((s) => s.d).join(''), 2.4), ...cells];
}

const pixels = (rows: readonly string[], cell?: number): Art => art(grid(rows, cell));

const FIRST_CUT = [
  'yy', 'Yyf', ' Yyf', '  YYf', '   YYyf', '    YYyf', '     YYyf', '      YYyf',
  '       YYyf', '        YYyf', '         YYyf', '          YYyf', '           YYf', '            Yyf', '             Yyf', '              yy',
];

export const PIXEL: StrikeArt = {
  slash: [
    pixels(['            S', '            Ss', '            SSs', '            SwSs', '            SwSs', '           SSwSs', '           SwSs', '          SSSs', '         SSs', '        s']),
    pixels([
      '            S', '      M     Ss', '     mM     SSs', '     mM     SwSs', '    mM     SSwSs', '    mM     SSwSs', '   mM     SSwwSs', '   m      SSwSs',
      '  mM     SSwwSs', '  m     SSwwSs y', '       SSwwSs yYy', '     SSSwwSs   y', '   SSSwwSSs', ' SSSwSSSss  f', 'SSSSsss    fYf', 'sss    y    f',
    ]),
    pixels([
      '', '             S', '              s', '       M     S', '              s', '', '      M      S  y', '            s', '    M      S', '              y',
      '         S  yYy', '              y', '     S s', '  S', '    s     y', 'S',
    ]),
  ],
  cross: [
    pixels(FIRST_CUT),
    art([
      ...crossed(grid(FIRST_CUT)),
      ...grid(['', '', '       ff', '       yy', '      fYYf', '     fyYYyf', '    fyYwwYyf', '  fyYYwwwwYYyf', '  fyYYwwwwYYyf', '    fyYwwYyf', '     fyYYyf', '      fYYf', '       yy', '       ff']),
    ]),
    pixels([
      'yy            yy', ' f            f', '       b', '   y  bBb  y', '       b', '', '  g          M', ' gGg        MSM', '  g          M', '',
      '       S', '   y  SsS  y', '       S', '', ' f            f', 'yy            yy',
    ]),
  ],
  contact: pixels([
    '       f', '  f   fyf   f', '  fyffyyyffyf', '   fyyYYYyyf', '   fyYYwYYyf', ' ffyYYwwwYYyff', 'fyyYYwwwwwYYyyf', ' ffyYYwwwYYyff', '   fyYYwYYyf', '   fyyYYYyyf', '  fyffyyyffyf', '  f   fyf   f', '       f',
  ]),
  shards: [
    // L'invasore, il cuore della vita in piu', la moneta
    pixels(['', '  gg    gg', '   gg  gg', '  GGGGGGgg', ' GGoGGgoggg', 'GGGGGGgggggg', 'G GGGGgggg g', 'G G      g g', '   gg  gg'], 5),
    pixels(['', ' bbb   bbb', 'bBBbb bbbbb', 'bBbbbbbbbbb', 'bBbbbbbbbbb', ' bbbbbbbbb', '  bbbbbbb', '   bbbbb', '    bbb', '     b'], 5.6),
    pixels(['   yyyyyy', '  yYYYYYyd', ' yYYyyyyyyd', ' yYyyddyyyd', ' yYyyYdyyyd', ' yYyyYdyyyd', ' yYyyYdyyyd', ' yYyyYYyyyd', ' yyyyyyyydd', '  yyyyyydd', '   dddddd'], 5.4),
  ],
  detail: [
    // Il punteggio che sale: tre gradini, uno per tempo
    pixels(['', '', '', '  y        S', ' yYy      SsS', '  y        S', '', '      g       M', '     gGg     MSM', '      g       M', '', '   b', '  bBb     y', '   b     yYy', '          y']),
  ],
};
