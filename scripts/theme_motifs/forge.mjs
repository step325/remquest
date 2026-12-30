import { Buf, rng } from './buf.mjs';
const K = '#0a0605', A = '#120c0a', B = '#181110', C = '#1e1613', D = '#2b201b', E = '#3b2d26', R = '#6b4128', r = '#8a5533', I = '#5f524b', i = '#8d7d72', J = '#c4b4a6';
const h0 = '#7d1c08', h1 = '#e0431f', h2 = '#ff7a1a', h3 = '#ffb020', h4 = '#fff1c4', S = '#6f9fd8', P = '#2f6b45', w0 = '#3b2415', w1 = '#6e4425', w2 = '#a06a3a';
const pal = { k: K, A, B, C, D, E, R, r, I, i, J, 0: h0, 1: h1, 2: h2, 3: h3, 4: h4, S, P, u: w0, v: w1, w: w2 };
const RIV = `.iI.
iJIE
IIEE
.EE.`;
const LINK = `.iIIE.
iI..EE
i....E
I....E
iI..EE
.IIEE.`;
const LINKS = `.iI.
.iE.
.iE.
.iE.`;
const HAMMER = `.iiiiiii..
iJJJJJJiI.
iJiiiiiiIE
iiIIIIIIEE
.EEuwvEEE.
...uwv....
...uwv....
...uwv....
...uwv....
...uwv....
...uwv....
...uwv....
...uwv....
...ruR....
...uwv....
...uvv....`;
const ANVIL = `......JJJJJJJJJJJJJJJJJJ
iiiiiiiiiiiiiiiiiiiiiiii
.IiiiiiiiiiiiiiiiiiiiiiE
..EIIIIIIIIIIIIIIIIIIEE.
....EEEIIIIIIIIIIIIEE...
........EIiiiIIIEE......
.........IiiIIIEE.......
.........IiiIIEE........
........IiiIIIIEE.......
......IiiiIIIIIIIEE.....
.....iiiIIIIIIIIIIEEE...
.....IIIIEEEEEEEEEEEE...`;
const TONGS = `.i.....I.
iI.....IE
iI.....IE
.iI...IE.
..iI.IE..
...iJE...
...IiE...
..iE.IE..
..iE.IE..
..iE.IE..
..iE.IE..
..iE.IE..
..iE.IE..
..iE.IE..
..iE..E..
..E...E..`;
const SHOE = `.iI.....IE.
iJ.......IE
ik.......kE
iI.......IE
ik.......kE
iI.......IE
.iI.....IE.
.iik...kIE.
..iIIkIIE..
...IIIEE...`;
const FLAME = `......1......
......1......
..1..12......
..1..121..1..
.121.1221.1..
.12112231121.
.12212332221.
1223223432221
1233233443321
1234334443321
.12344444321.
.01234443210.
..001222100..`;
function rivet(o, x, y, big) { if (big) o.st(RIV, pal, x, y); else { o.r(x, y, 2, 2, E); o.set(x, y, '#55443b'); } }
function wall() { const o = new Buf(96, 80); o.r(0, 0, 96, 80, A); const R0 = rng(31);
  const plate = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) o.wrap(x + k, y + j, j === 0 || k === 0 ? D : j >= h - 1 || k >= w - 1 ? K : c);
    for (const [a, b] of [[3, 3], [w - 5, 3], [3, h - 5], [w - 5, h - 5]]) { for (const [p, q, cc] of [[0, 0, '#392b25'], [1, 0, E], [0, 1, E], [1, 1, D], [2, 1, K], [1, 2, K], [2, 2, K]]) o.wrap(x + a + p, y + b + q, cc); }
    for (let n = 0; n < (w * h) / 170; n++) { const X = x + 7 + Math.floor(R0() * (w - 16)), Y = y + 4 + Math.floor(R0() * (h - 9)), L = 2 + Math.floor(R0() * 5); const d = R0() < .5; for (let k = 0; k < L; k++) o.wrap(X + k, Y - (d ? Math.floor(k / 2) : 0), c === B ? C : B); }
    // martellature
    for (let n = 0; n < w / 20; n++) { const X = x + 7 + Math.floor(R0() * (w - 16)), Y = y + 5 + Math.floor(R0() * (h - 12)); [[1, 0], [2, 0], [0, 1], [0, 2]].forEach(([p, q]) => o.wrap(X + p, Y + q, A)); [[3, 1], [3, 2], [1, 3], [2, 3]].forEach(([p, q]) => o.wrap(X + p, Y + q, D)); } };
  plate(0, 0, 56, 40, B); plate(56, 0, 40, 40, C); plate(-20, 40, 40, 40, C); plate(20, 40, 56, 40, B);
  // toppa saldata
  o.r(30, 12, 13, 1, D).r(30, 22, 13, 1, K).r(30, 12, 1, 10, D).r(42, 12, 1, 11, K).r(31, 13, 11, 9, C); [[32, 14], [40, 14], [32, 20], [40, 20]].forEach(([x, y]) => o.set(x, y, E)); return o; }
function column(flip) { const o = new Buf(5, 48); o.r(0, 0, 5, 48, C); const R0 = rng(5);
  o.r(0, 0, 1, 48, E).r(2, 0, 1, 48, K); for (let y = 0; y < 48; y++) { const k = Math.sin((y / 48) * Math.PI * 2) + Math.sin((y / 48) * Math.PI * 6) * .5; o.set(3, y, k > .7 ? h4 : k > 0 ? h3 : h2); o.set(4, y, k > .3 ? h2 : k > -.8 ? h1 : h0); if (k > .9) o.set(2, y, h2); else if (k > .2) o.set(2, y, h0); }
  for (const y of [3, 15, 27, 39]) o.set(0, y, J).set(1, y, i).set(0, y + 1, I).set(1, y + 1, E).set(1, y + 2, K); for (const y of [10, 34]) { o.r(0, y, 2, 1, K).r(0, y + 1, 2, 1, D); } o.set(1, 22, R).set(0, 23, R).set(1, 46, r); return flip ? o.flip() : o; }
const chain = (o, x, y0, y1, dim) => { const p = dim ? { ...pal, i: E, I: D, E: '#231a16' } : pal; let y = y0; let n = 0; while (y < y1) { if (n++ % 2) { o.st(LINKS, p, x + 1, y - 1); y += 2; } else { o.st(LINK, p, x, y); y += 6; } } return y; };
function embers(o, x0, x1, base, seed) { const R0 = rng(seed); for (let x = x0; x < x1; x++) { const t = (x - x0) / (x1 - x0); const hh = Math.round(Math.sin(t * Math.PI) * 6 + R0() * 2); for (let y = 0; y < hh; y++) { const v = R0(); const d = y / hh; o.set(x, base - y, d > .75 ? (v < .6 ? K : E) : v < .28 ? K : v < .5 ? h0 : v < .74 ? h1 : v < .92 ? h2 : h3); } } }
function scene(right) { const o = new Buf(64, 57); const w = wall(); for (let y = 0; y < 57; y++) for (let x = 0; x < 64; x++) o.set(x, y, w.p[(y + 2) % 80][(x + (right ? 30 : 0)) % 96]);
  if (!right) {
    o.r(0, 0, 64, 3, D).r(0, 0, 64, 1, E).r(0, 3, 64, 1, K); for (let x = 4; x < 64; x += 10) o.r(x, 1, 2, 1, i);
    chain(o, 4, 4, 14); chain(o, 14, 4, 25); o.st(`..iI.
..iE.
..iI.
...iE
i...I
iI..I
.iIIE`, pal, 14, 26); o.st(SHOE, pal, 2, 14);
    // rastrelliera
    o.r(24, 8, 26, 2, w1).r(24, 8, 26, 1, w2).r(24, 10, 26, 1, K); o.st(HAMMER, pal, 24, 10); o.st(TONGS, pal, 36, 10); 
    // braciere
    o.r(2, 45, 27, 1, i).r(2, 46, 27, 3, I).r(3, 49, 25, 1, E).r(5, 50, 3, 7, E).r(23, 50, 3, 7, E).r(5, 50, 1, 7, I).r(23, 50, 1, 7, I); for (let x = 5; x < 27; x += 5) o.set(x, 47, J); embers(o, 3, 28, 45, 12); o.st(FLAME, pal, 9, 30); o.r(27, 42, 14, 1, i).r(27, 43, 14, 1, E).r(20, 42, 7, 1, h4).r(20, 43, 7, 1, h2);
  } else {
    // forno: mattoni ad arco e fuoco dentro
    const cx = 47; for (let y = 0; y < 39; y++) { const half = y < 14 ? Math.round(Math.sqrt(196 - (14 - y) ** 2)) + 2 : 17; for (let x = cx - half; x <= cx + half; x++) o.set(x, 18 + y, (y % 5 === 4 || (x + (Math.floor(y / 5) % 2) * 4) % 8 === 0) ? K : (x < cx - half + 3 ? '#7a4430' : (x + y) % 5 === 0 ? '#5a2f20' : '#4a2619')); }
    for (const lay of [0, 1]) for (let y = 0; y < 24; y++) { const half = y < 11 ? Math.round(Math.sqrt(121 - (11 - y) ** 2)) : 11; if (!lay) o.r(cx - half - 1, 27 + y, half * 2 + 3, 1, y < 11 ? I : E); else o.r(cx - half, 28 + y, half * 2 + 1, 1, y < 6 ? K : y < 12 ? '#2a0b05' : '#4a1208'); }
    embers(o, cx - 11, cx + 12, 51, 44); o.st(FLAME, pal, cx - 9, 35); o.st(FLAME, pal, cx - 3, 37, { flip: 1 }); o.st(FLAME, pal, cx - 6, 33);
    o.r(28, 52, 36, 2, I).r(28, 52, 36, 1, i).r(28, 54, 36, 3, '#3a1f15'); o.r(cx - 5, 2, 11, 16, C).r(cx - 5, 2, 1, 16, E).r(cx + 5, 2, 1, 16, K).r(cx - 6, 8, 13, 2, D).r(cx - 6, 14, 13, 2, E);
    o.st(ANVIL, pal, 4, 45); [[14, 39], [18, 36], [10, 37], [22, 40], [6, 41], [16, 33]].forEach(([x, y], n) => { o.set(x, y, n % 2 ? h3 : h4); o.set(x + (x > 14 ? -1 : 1), y + 1, h1); }); o.r(9, 44, 12, 1, h3).r(11, 44, 6, 1, h4);
  }
  return o; }
function post(right) { const o = new Buf(7, 21); o.st(`...4...
...3...
..343..
..243..
.12321.
.12321.
..121..
.iIIIE.
iJiiIIE
.IIIEE.
..iIE..
..iIE..
..uwv..
..uwv..
..iIE..
..iIE..
.iIIEE.
iJiIIEE
iIIIIEE
IIEEEEE`, pal, 0, 1); return right ? o.flip() : o; }
function rule() { const o = new Buf(20, 7); o.st(LINK, pal, 0, 0); o.r(5, 2, 6, 1, i).r(5, 3, 6, 1, E); o.st(LINK, pal, 10, 0); o.r(15, 2, 5, 1, i).r(15, 3, 5, 1, E).set(0, 2, i).set(0, 3, E); return o; }
function grip() { const o = new Buf(8, 5); o.st(`.iI.....
.IE..EE.
......Ii
..EE....
.EI.....`, { i: '#a8836a', I: '#7a5c49', E: '#543d30' }, 0, 0); return o; }
function frame() { const o = new Buf(16, 16); const hot = (n) => [h1, h2, h3, h2][n % 4]; for (let n = 2; n < 14; n++) { o.set(n, 2, hot(n + 2)); o.set(n, 13, hot(n)); o.set(2, n, hot(n)); o.set(13, n, hot(n + 2)); } o.r(5, 1, 6, 1, h0).r(5, 14, 6, 1, h0);
  const c = `iiiiI.
iJIIEk
iIDDDk
iDJIk.
IEIEk.
.kkk..`; for (const [x, y, flip, up] of [[0, 0, 0, 0], [10, 0, 1, 0], [0, 10, 0, 1], [10, 10, 1, 1]]) o.st(c, pal, x, y, { flip, up }); return o; }
function tail() { const o = new Buf(90, 25); o.st(ANVIL, pal, 33, 12); o.r(36, 11, 16, 1, h3).r(39, 11, 9, 1, h4).r(34, 11, 2, 1, h1); 
  o.r(20, 24, 50, 1, R); chain(o, 0, 16, 17); for (let n = 0; n < 3; n++) for (const f of [0, 1]) { const x = 4 + n * 9; const X = f ? 89 - x - 5 : x; o.st(LINK, pal, X, 17); o.r(f ? X - 4 : X + 5, 19, 5, 1, i).r(f ? X - 4 : X + 5, 20, 5, 1, E); }
  [[30, 6], [34, 2], [40, 5], [45, 1], [50, 6], [55, 3], [59, 7], [37, 8], [53, 8]].forEach(([x, y], n) => { const l = x < 44 ? 1 : -1; o.set(x, y, n % 3 ? h3 : h4).set(x + l, y + 1, h2).set(x + 2 * l, y + 2, h0); }); return o; }
function sky() { const o = new Buf(176, 24); o.r(0, 0, 176, 1, E).r(0, 1, 176, 4, D).r(0, 5, 176, 1, C).r(0, 6, 176, 1, K); for (let x = 4; x < 176; x += 11) { o.r(x, 2, 2, 2, I).set(x, 2, J).set(x + 2, 4, K); } for (const x of [30, 118]) { o.r(x, 1, 1, 5, K).r(x + 1, 1, 1, 4, E); }
  chain(o, 8, 7, 17, 1); chain(o, 60, 7, 14, 1); o.st(`..iI.
..iE.
...iE
i...I
iI..I
.iIIE`, { ...pal, i: I, I: E, E: D }, 60, 16); chain(o, 82, 7, 12, 1); chain(o, 108, 7, 20, 1); chain(o, 160, 7, 15, 1); o.st(SHOE, { ...pal, i: I, I: E, E: D, J: i }, 157, 14); o.st(HAMMER, { ...pal, i: I, I: E, E: D, J: i, w: w1, v: w0 }, 128, 7, { up: 1 });
  [[24, 12], [46, 16], [74, 11], [98, 17], [146, 13], [92, 21], [38, 21]].forEach(([x, y], n) => { o.set(x, y, n % 2 ? h2 : h1); if (n % 3 === 0) o.set(x, y + 1, h0); }); return o; }
function niche() { const o = new Buf(33, 32); const w = wall(); for (let y = 0; y < 32; y++) for (let x = 0; x < 33; x++) o.set(x, y, w.p[y][x]); chain(o, 1, 0, 11, 0); embers(o, 0, 33, 31, 8); [[4, 20], [28, 18], [26, 10], [30, 5]].forEach(([x, y]) => o.set(x, y, h2)); return o; }
export default { wall, columnl: () => column(0), columnr: () => column(1), scenel: () => scene(0), scener: () => scene(1), postl: () => post(0), postr: () => post(1), rule, grip, frame, tail, sky, niche };
