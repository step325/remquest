import { Buf } from './buf.mjs';
// Di serie: le lastre del pavimento dei mostri, un gradino sopra il fondo
function wall() { const K = '#0b0f1a', A = '#0f1524', H = '#141b2e', S = '#1a2340'; const o = new Buf(64, 64); o.r(0, 0, 64, 64, K);
  const slab = (x, y, w, h) => { for (let i = 0; i < w - 1; i++) { o.wrap(x + i, y, H); o.wrap(x + i, y + h - 2, A); } for (let j = 0; j < h - 1; j++) { o.wrap(x, y + j, H); o.wrap(x + w - 2, y + j, A); } };
  slab(0, 0, 40, 32); slab(40, 0, 24, 32); slab(-16, 32, 40, 32); slab(24, 32, 24, 32);
  for (const [x, y] of [[32, 48], [52, 16]]) for (const [i, j] of [[0, -2], [-1, -1], [1, -1], [-2, 0], [2, 0], [-1, 1], [1, 1], [0, 2]]) o.set(x + 3 + i, y + j, S);
  for (const [x, y] of [[9, 8], [10, 9], [10, 10], [11, 11], [12, 11], [58, 40], [57, 41], [57, 42], [28, 24], [29, 24]]) o.set(x, y, H); return o; }
function rule() { const o = new Buf(24, 7); o.r(8, 3, 14, 1, '#232f52'); o.st(`..l..
.lul.
luiul
.lul.
..l..`, { l: '#3d4d7a', u: '#232f52', i: '#8794b8' }, 0, 1); o.r(22, 3, 2, 1, '#232f52').r(5, 3, 3, 1, '#3d4d7a'); return o; }
export default { wall, rule };
