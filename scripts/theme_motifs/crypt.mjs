import { Buf, rng } from './buf.mjs';
const K = '#090512', B1 = '#120b1d', B2 = '#180e25', B3 = '#190e27', HI = '#1b1029', L = '#513179', P = '#2a1a3f', V = '#1b1029';
const b = '#d9cce6', s = '#a893bf', t = '#6f5c86', q = '#443257', g = '#d8b34a', G = '#86641a', F = '#fff0b8', O = '#e0863a', M = '#256e4a', m = '#5ecb90', W = '#75648f', w = '#3d2c55';
const pal = { b, s, t, q, k: K, g, G, F, O, M, m, L, P };
export const SKULL = `..sssss..
.sbbbbbt.
sbbbbbbst
sbbbbbbst
bkkkbkkkt
bkOkbkOkt
skkbkbkkt
.sbbkbst.
..bbbbt..
..bkbkt..
..tktkq..`;
const SK7 = `.sbbbs.
sbbbbst
sbbbbst
bkkbkkt
bkkbkkt
sbbkbst
.sbbst.
.bkbkt.`;
const VERT = `..sbt..
tsbbstq
q.st.q.`;
const FEM = `.bs.bs.
sbbsbst
.sbbst.
..sbt..
..sbt..
..sbt..
..sbt..
..sbt..
..sbt..
..sbt..
.sbbst.
sbssbst
.bt.st.`;
const FEMH = `.bs...........bs.
bbbs.........bbbt
.sbbbbbbbbbbbbbt.
.sssssssssssssst.
bbtt.........bstt
.st...........tt.`;
const CANDLE = `...F...
...F...
..OFO..
..OFO..
...O...
...k...
..bbs..
..bbs..
.bbbst.
..bbst.
..bbs..
..bbst.
..bbs..
..bbs..`;
function bricks(o, x0, y0, w, h, seed, pals = [B1, B2, B1, B3]) {
  const R = rng(seed); const bw = 16, bh = 8;
  for (let y = 0, r = 0; y < h; y += bh, r++) for (let x = (r % 2 ? -8 : 0); x < w; x += bw) {
    const key = ((x + w) % w); const c = pals[Math.floor(rng(seed + key * 31 + r * 977 + 5)() * pals.length)];
    for (let j = 0; j < bh - 1; j++) for (let i = 0; i < bw - 1; i++) { const X = x + i; const xx = ((X % w) + w) % w; if (y + j < h) o.set(x0 + xx, y0 + y + j, j === 0 || i === 0 ? (c === B3 ? HI : B3) : j === bh - 2 || i === bw - 2 ? V.replace(V, B1) : c); }
    if (R() < .45) { const cx = x + 3 + Math.floor(R() * 8); [[0, 1], [1, 2], [1, 3], [2, 4], [1, 5]].forEach(([i, j]) => o.set(x0 + (((cx + i) % w) + w) % w, y0 + y + j, K)); }
    if (R() < .4) { const cx = x + 2 + Math.floor(R() * 9); o.set(x0 + (((cx) % w) + w) % w, y0 + y + 3, HI); }
  }
}
// Ragnatela da un angolo: raggi e giri tesi, non archi
export function web(o, cx, cy, R, dx, dy, c, c2, n = 4) {
  const an = Array.from({ length: n }, (_, i) => 4 + (i * 82) / (n - 1)); const at = (a, r) => [cx + dx * r * Math.cos((a * Math.PI) / 180), cy + dy * r * Math.sin((a * Math.PI) / 180)];
  const rings = Math.max(2, Math.round(R / 7));
  for (let k = 1; k <= rings; k++) for (let i = 1; i < n; i++) { const r = R * (.12 + (.72 * k) / rings) * (k === rings && i === 2 ? .92 : 1); o.pl([at(an[i - 1], r), at((an[i - 1] + an[i]) / 2, r * .8), at(an[i], r)], c2); }
  an.forEach((a, i) => o.line(cx, cy, ...at(a, R * (i % 2 ? .92 : 1.08)), c));
}
const spider = (o, x, y, top) => { o.line(x + 3, top, x + 3, y, W); o.st(`q.....q
.q.q.q.
..qtq..
qqtOtqq
..ttt..
.q.t.q.
q.....q`, { ...pal, q: '#5a4676', t: '#35244a' }, x, y); };
function wall() { const o = new Buf(64, 48); o.r(0, 0, 64, 48, K); bricks(o, 0, 0, 64, 48, 77);
  // Un teschio murato e muffa nelle fughe: quasi del colore della pietra
  o.st(SK7, { b: HI, s: HI, t: B3, k: K }, 36, 24);
  [[5, 7], [6, 7], [7, 7], [6, 8], [40, 39], [41, 39], [42, 39], [41, 40], [43, 39], [20, 23], [21, 23]].forEach(([x, y]) => o.set(x, y, '#0a1811')); return o; }
const SK5 = `.sbs.
sbbbs
bkbkt
bkbkt
.sbt.
.kbk.`, VE5 = `..s..
tsbst
..t..`, FE5 = `sb.bs
sbbst
.sbt.
.sbt.
.sbt.
.sbt.
.sbt.
.sbt.
.sbt.
sbbst
st.st`;
function column(flip) { const o = new Buf(5, 80); o.r(0, 0, 5, 80, K); const dim = { ...pal, b: '#8d7aa3', s: '#6f5c86', t: '#443257' };
  let y = 1; const put = (m, h) => { o.st(m, dim, 0, y); y += h; }; put(SK5, 8); for (let i = 0; i < 4; i++) put(VE5, 4); y++; put(FE5, 13); for (let i = 0; i < 3; i++) put(VE5, 4); y++; put(FE5, 13); for (let i = 0; i < 3; i++) put(VE5, 4); 
  return flip ? o.flip() : o; }
function scene(right) { const o = new Buf(64, 57); bricks(o, 0, 0, 64, 57, right ? 913 : 41, [V, B3, V, B2]); // lumi a terra
  const glow = '#3a2433';
  if (!right) {
    [[33, 0, 46]].forEach(() => 0);
    web(o, 0, 0, 30, 1, 1, W, w, 5); spider(o, 27, 17, 0);
    // mensola murata con due teschi
    o.r(0, 50, 40, 7, B1); o.st(SKULL, pal, 1, 46); o.st(SKULL, { ...pal, b: s, s: t, t: q }, 11, 46); o.st(SKULL, pal, 6, 36);
    o.st(FEMH, pal, 21, 51); o.st(FEMH, { ...pal, b: s, s: t, t: q }, 19, 46);
    o.disc(44, 41, 5, glow); o.st(CANDLE, pal, 41, 38); o.r(39, 52, 11, 1, G); o.r(41, 53, 7, 4, '#5a4312'); o.r(40, 52, 4, 1, g); o.st(CANDLE, pal, 51, 43);
  } else {
    web(o, 63, 0, 22, -1, 1, W, w, 4);
    // loculo ad arco, con chi ci abita
    o.disc(20, 27, 0, K); for (const lay of [0, 1]) for (let y = 0; y < 22; y++) { const half = y < 8 ? Math.round(Math.sqrt(64 - (8 - y) ** 2)) : 8; if (!lay) o.r(44 - half - 2, 24 + y, half * 2 + 5, 1, L); else o.r(44 - half, 25 + y, half * 2 + 1, 1, y < 3 ? K : '#150a26'); }
    o.r(33, 47, 23, 2, t); o.r(33, 47, 23, 1, s); o.st(SKULL, pal, 27, 46);
    [[34, 30], [54, 30], [35, 38], [54, 40]].forEach(([x, y]) => o.set(x, y, K));
    // lapide storta e muffa
    o.st(`..tttttttt..
.tsssssssst.
tsssssssssqt
tsskskkssskq
tsskskskssqq
tsskskkssskq
tssssssssssq
tskkkkkkssqq
tsssssssssqq
tskkkksssmqq
tsssssssmmqq
tsssssmmMMqq`, { ...pal, s: '#5b4a70', t: '#7d6b94', q: '#3a2a50' }, 52, 45); o.st(CANDLE, pal, 57, 32);
    o.st(FEMH, pal, 35, 51);
  }
  for (let x = 0; x < 64; x++) if ((x * 7) % 11 < 3) o.set(x, 56, M);
  return o; }
function post(right) { const o = new Buf(7, 21); o.st(CANDLE, pal, 0, 0); o.st(SK7, pal, 0, 13); return right ? o.flip() : o; }
function rule() { const o = new Buf(24, 7); o.st(FEMH.split('\n').map((r) => r).join('\n'), { ...pal, b: s, s: t, t: q }, 0, 1); o.st(`.t.
tst
.t.`, { t: L, s: '#8f6fe0' }, 19, 2); return o; }
function grip() { const o = new Buf(8, 5); o.st(`.tt.....
tsst.tt.
tsstttst
tsst.tt.
.tt.....`, { s: '#8d7aa3', t: '#5a4676' }, 0, 0); return o; }
function frame() { const o = new Buf(16, 16); o.r(2, 2, 12, 1, L).r(2, 13, 12, 1, L).r(2, 2, 1, 12, L).r(13, 2, 1, 12, L);
  const c = `.bs...
bbbs..
sbbbs.
.sbbst
..sst.
...t..`; for (const [x, y, flip, up] of [[0, 0, 0, 0], [10, 0, 1, 0], [0, 10, 0, 1], [10, 10, 1, 1]]) o.st(c, pal, x, y, { flip, up }); return o; }
function tail() { const o = new Buf(90, 25); const c = 41; for (const f of [0, 1]) { const X = (x, wd) => (f ? 89 - x - wd + 1 : x);
    o.st(CANDLE, pal, X(20, 7), 10, { flip: f }); o.st(CANDLE, pal, X(12, 7), 13, { flip: f }); o.st(FEMH, { ...pal, b: s, s: t, t: q }, X(24, 17), 18, { flip: f }); }
  o.pl([[30, 5], [58, 19]], s).pl([[30, 6], [58, 20]], t).pl([[59, 5], [31, 19]], s).pl([[59, 6], [31, 20]], t); [[29, 4], [59, 4], [29, 20], [59, 20]].forEach(([x, y]) => { o.disc(x, y - 1, 1, b); o.disc(x, y + 1, 1, s); });
  o.disc(44, 11, 7, K); o.st(SKULL, pal, 40, 5); o.r(8, 24, 74, 1, L); o.r(0, 24, 5, 1, w).r(85, 24, 5, 1, w); return o; }
function sky() { const o = new Buf(176, 24); bricks(o, 0, 0, 176, 8, 9, [V, B3, B2]); o.r(0, 7, 176, 1, L);
  web(o, 0, 8, 15, 1, 1, W, w, 4); web(o, 175, 8, 14, -1, 1, W, w, 4); web(o, 96, 8, 10, 1, 1, w, w, 4); spider(o, 74, 15, 8); 
  const dim = { ...pal, b: s, s: t, t: q }; o.line(38, 8, 38, 12, L); o.st(SK7, dim, 35, 13); o.line(132, 8, 132, 10, L); o.st(FEM, dim, 129, 10); [[20, 3], [52, 4], [112, 3], [150, 5]].forEach(([x, h]) => { o.line(x, 8, x, 8 + h, M); o.set(x + 1, 8 + h - 1, M); }); return o; }
function niche() { const o = new Buf(33, 32); bricks(o, 0, 0, 33, 32, 5, [B1, B2, B3]); web(o, 0, 0, 13, 1, 1, W, w, 4); o.st(CANDLE, pal, 26, 18); o.st(SK7, { ...pal, b: s, s: t, t: q }, 0, 24); return o; }
export default { wall, columnl: () => column(0), columnr: () => column(1), scenel: () => scene(0), scener: () => scene(1), postl: () => post(0), postr: () => post(1), rule, grip, frame, tail, sky, niche };
