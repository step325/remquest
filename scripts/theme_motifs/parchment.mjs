import { Buf, rng } from './buf.mjs';
const Z = '#e8dfc8', Y = '#e2d7bb', X = '#dccfb0', Q = '#efe7d3', l = '#cbb98f', a = '#a89574', d = '#7a6a52', k = '#4a3b28', n = '#2e2519', R0 = '#6b1717', R1 = '#a32b2b', R2 = '#cf5a4e', R3 = '#eda394', o1 = '#875800', o2 = '#b98a2e', b1 = '#2b5c8a', b2 = '#8fb0c4';
const pal = { Z, Y, X, Q, l, a, d, k, n, 0: R0, 1: R1, 2: R2, 3: R3, o: o1, O: o2, b: b1, B: b2 };
function wall() { const o = new Buf(112, 112); o.r(0, 0, 112, 112, Z); const r = rng(21);
  // fibre e puntini
  for (let i = 0; i < 90; i++) { const x = r() * 112, y = r() * 112, L = 2 + r() * 6, c = r() < .5 ? Y : Q; for (let j = 0; j < L; j++) o.wrap(Math.floor(x + j), Math.floor(y + (j > L / 2 ? 1 : 0)), c); }
  const blot = (cx, cy, R, c, c2) => { for (let y = -R - 2; y <= R + 2; y++) for (let x = -R - 2; x <= R + 2; x++) { const an = Math.atan2(y, x), rr = R + Math.sin(an * 3 + cx) * 1.6 + Math.sin(an * 7 + cy) * .9; const q = Math.hypot(x, y); if (q <= rr) o.wrap(cx + x, cy + y, q > rr - 1.3 ? c2 : c); } };
  blot(22, 30, 9, Y, X); blot(29, 41, 4, Y, X); blot(84, 78, 13, Y, X); blot(95, 60, 3, X, X); blot(60, 100, 5, Y, X); blot(66, 92, 1, X, X);
  // il giro lasciato da un boccale
  for (let an = 0; an < 360; an += 2) { if (an > 200 && an < 236) continue; const t = (an * Math.PI) / 180; o.wrap(Math.round(74 + 14 * Math.cos(t)), Math.round(26 + 14 * Math.sin(t)), X); if (an % 90 < 60) o.wrap(Math.round(74 + 13 * Math.cos(t)), Math.round(26 + 13 * Math.sin(t)), Y); }
  // pieghe
  for (let i = 0; i < 112; i++) { if (i % 9 !== 4) { o.wrap(i, 56, X); o.wrap(i, 57, Q); } if (i % 11 !== 6) { o.wrap(47, i, X); o.wrap(48, i, Q); } }
  for (let i = 0; i < 16; i++) { const x = Math.floor(r() * 112), y = Math.floor(r() * 112); o.wrap(x, y, X); if (r() < .4) o.wrap(x + 1, y, X); } return o; }
function column(flip) { const o = new Buf(5, 96); const r = rng(9); let e = 2, e2 = 0; o.r(0, 0, 5, 96, l); 
  // orlo strappato: buio fuori, carta bruciata, poi il foglio
  for (let y = 0; y < 96; y++) { if (r() < .45) e = Math.max(1, Math.min(3, e + (r() < .5 ? -1 : 1))); if (y > 90) e = Math.max(2, Math.min(2 + (95 - y), e)); e2 = r() < .3 ? 1 : 0; o.r(0, y, 5, 1, null); o.r(0, y, e, 1, k); o.set(e, y, d); o.set(e + 1, y, a); o.set(e + 2, y, e2 ? a : l); if (e2) o.set(e + 3, y, l); if (y % 13 < 5 && e > 1) o.set(0, y, n); }
  for (const y of [20, 61]) { o.r(2, y, 3, 1, d).r(1, y - 1, 2, 1, k).r(3, y + 1, 1, 1, k); } return flip ? o.flip() : o; }
const MNT = `......k......
.....kak.....
....ka.kk....
...ka...dk...
..ka..k.ddk..
.ka..k.d.ddk.
ka..k...d.ddk
k..k....d..dk`;
const TREE = `..k..
.kak.
kalak
kaadk
.kdk.
..k..
..k..`;
const WAVE = `..kk....
.k..k..k
k....kk.`;
const SHIP = `......k.....
......k11...
...kkkk.....
..kQQQkkkk..
..kQQlkQQlk.
.kQQQlkQQlk.
.kQQllkQllk.
..kkkkkkkk..
......k....k
kkkkkkkkkkkk
kOooOooOook.
.kooooooook.
..kkkkkkkk..`;
const CASTLE = `1.......1....
k11.....k11..
k.......k....
kkk.....kkk..
kQk.k.k.kQk..
kkkkkkkkkkkk.
.kQkQQQQkQk..
.kakQkkQkak..
.kQkQkkQkQk..
.kQkakkakQk..
kkkkkkkkkkkkk`;
const SNAKE = `...kkk........................
..kk.kk.......................
.kQkkkkk......kkkk............
kkkkkaak.....kkaakk......kkk..
.11.kkak....kka..akk....kkakk.
....kaak...kka....akk..kka.akk
....kaakk.kka......akkkka...kk
....kkaakkka........kka......k
.....kkaaak...................`;
function rose(o, cx, cy, R) { o.ring(cx, cy, R - 2, a); o.ring(cx, cy, R - 4, l); for (let q = 0; q < 8; q++) { const t = (q * Math.PI) / 4, L = q % 2 ? R - 4 : R; for (let i = 0; i <= L; i++) { const wdt = Math.round((1 - i / L) * (q % 2 ? 1.4 : 2.4)); for (let j = -wdt; j <= wdt; j++) { const x = cx + Math.cos(t) * i - Math.sin(t) * j * .8, y = cy + Math.sin(t) * i + Math.cos(t) * j * .8; o.set(x, y, j >= 0 ? (q % 2 ? d : k) : (q % 2 ? l : (q === 6 ? R1 : o2))); } } } o.r(cx, cy, 1, 1, Q); o.r(cx - 1, cy - R - 2, 1, 1, R1).r(cx, cy - R - 3, 1, 3, R1).r(cx + 1, cy - R - 2, 1, 1, R1); }
function sheet(o) { const w = wall(); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) o.set(x, y, w.p[(y + 6) % 112][(x + 4) % 112]); }
const inkdim = { ...pal, k: d, d: a, a: l };
function scene(right) { const o = new Buf(64, 57); sheet(o);
  o.r(right ? 0 : 2, 2, 62, 1, a).r(right ? 0 : 2, 4, 62, 1, l); o.r(right ? 61 : 2, 2, 1, 55, a).r(right ? 59 : 4, 4, 1, 53, l); for (let x = 6; x < 60; x += 6) o.r(x, 3, 3, 1, d); for (let y = 6; y < 57; y += 6) o.r(right ? 60 : 3, y, 1, 3, d);
  if (!right) {
    rose(o, 16, 15, 9); o.st(MNT, pal, 34, 7); o.st(MNT, inkdim, 42, 10); o.st(MNT, inkdim, 27, 12); o.st(TREE, inkdim, 6, 28); o.st(TREE, pal, 9, 30); 
    o.pl([[6, 38], [13, 36], [18, 38], [27, 36], [31, 39], [40, 37], [48, 40], [63, 39]], k); o.pl([[6, 39], [13, 37], [18, 39], [27, 37], [31, 40], [40, 38], [48, 41], [63, 40]], l); for (let x = 7; x < 62; x += 3) o.set(x, 41 + (x % 2), a);
    o.st(SNAKE, pal, 7, 45); o.st(WAVE, inkdim, 41, 46); o.st(WAVE, inkdim, 50, 51); o.st(WAVE, inkdim, 30, 53);
    [[40, 30], [44, 28], [48, 27], [52, 28], [55, 31]].forEach(([x, y]) => o.r(x, y, 2, 1, R1)); o.st(TREE, inkdim, 34, 28); o.st(TREE, inkdim, 30, 25);
  } else {
    o.st(CASTLE, pal, 40, 8); o.st(TREE, inkdim, 54, 13); o.st(TREE, pal, 34, 14); o.st(TREE, inkdim, 29, 11); o.st(TREE, inkdim, 54, 22); 
    o.pl([[45, 20], [45, 24], [40, 27], [32, 26], [26, 30], [25, 31]], R1, 2); o.pl([[28, 32], [32, 36]], R0).pl([[29, 32], [33, 36]], R1).pl([[32, 32], [28, 36]], R0).pl([[33, 32], [29, 36]], R1);
    o.pl([[57, 24], [54, 30], [56, 36], [50, 41], [36, 40], [24, 42], [10, 40], [0, 42]], k); o.pl([[57, 25], [54, 31], [56, 37], [50, 42], [36, 41], [24, 43], [10, 41], [0, 43]], l);
    o.st(SHIP, pal, 46, 43); o.st(WAVE, inkdim, 22, 49); o.st(WAVE, inkdim, 33, 53); o.st(WAVE, pal, 35, 48); o.st(WAVE, inkdim, 12, 53);
  }
  return o; }
function post(right) { const o = new Buf(7, 21); // il bastone del rotolo, col pomello
  o.st(`..kk...
.kOok..
.kook..
..kk...
kkkkkk.
kQQZlak
kQZXlak
kQZXlak
kQZXlak
kQZXlak
kQZXaak
kQZXlak
kQYXlak
kQZXlak
kQZXlak
kQZXlak
kkkkkk.
..kk...
.kOok..
.kook..
..kk...`, pal, 0, 0); return right ? o.flip() : o; }
function rule() { const o = new Buf(28, 7); o.st(`......dd....................
.....d..d..........dd.......
..dd.dd.d.aa......d..d.aa...
dd..d...d.aada....dd.dadaa..
.........d...ddddd..d...d.dd
.......aad..........da......
......aa............aa......`, pal, 0, 0); return o; }
function grip() { const o = new Buf(12, 5); o.st(`...ddd......
..d...d.....
..d.d..d...d
d..d....d.d.
.d.......d..`, pal, 0, 0); return o; }
function frame() { const o = new Buf(16, 16); o.r(2, 2, 12, 1, a).r(2, 13, 12, 1, a).r(2, 2, 1, 12, a).r(13, 2, 1, 12, a); o.set(7, 2, l).set(8, 1, a).set(8, 13, l).set(7, 14, a).set(2, 8, l).set(1, 7, a).set(13, 7, l).set(14, 8, a);
  const c = `.kkkk.
kQlakd
kl.k.d
kak..d
.k...a
.ddda.`; for (const [x, y, flip, up] of [[0, 0, 0, 0], [10, 0, 1, 0], [0, 10, 0, 1], [10, 10, 1, 1]]) o.st(c, pal, x, y, { flip, up }); return o; }
const SEAL = `....11111....
..112222211..
.12233222211.
.12322222121.
1232000022011
1222022202011
1222022202011
1122000022011
1122020222011
.11220022201.
.10220202101.
..110111011..
....01000....`;
function tail() { const o = new Buf(90, 25); for (const f of [0, 1]) { const b = new Buf(45, 25); b.st(`..................................dd.....
...........dddd..................d..dd...
..........d....d......dddd......d.....d..
....ddd...d.dd..d...dd....dd...d..aa...d.
...d...d...d..d..ddd..aaa...d.d..a..a...d
...d.d..d.....d..d...a...a...dd..a...a...
....d...d....d..d....a.a..a..d.d..a.aa...
.......dd..dd..d......a...a.d...d........
.aa...d..dd..dd.........aa.d.....dddd....
a..aad..............aa....d..........dddd
.aa..........aaa...a..aad................`, pal, 2, 8); if (f) { b.flip(); } o.over(b, f ? 45 : 0, 0); }
  o.pl([[40, 15], [36, 24]], R0).pl([[41, 15], [37, 24]], R1).pl([[42, 15], [38, 24]], R1).pl([[43, 15], [40, 23]], R2); o.pl([[46, 15], [50, 23]], R0).pl([[47, 15], [51, 24]], R1).pl([[48, 15], [52, 24]], R1).pl([[49, 15], [53, 24]], R0); o.disc(44, 9, 8, R0); o.disc(44, 8.6, 7.6, R1); o.st(SEAL, pal, 38, 3); return o; }
function sky() { const o = new Buf(176, 24); const r = rng(4); let e = 3; for (let x = 0; x < 176; x++) { if (r() < .5) e = Math.max(1, Math.min(6, e + (r() < .5 ? -1 : 1))); if (x > 170) e = 3; o.r(x, 0, 1, e, k).r(x, e, 1, 1, d).r(x, e + 1, 1, 1, a).r(x, e + 2, 1, 1, l); }
  const soft = { ...pal, k: a, d: l, a: X, 1: '#c98f80', Q: Z, l: X, O: l, o: l }; o.st(MNT, soft, 14, 12); o.st(MNT, soft, 22, 14); o.st(SHIP, soft, 58, 10); o.st(WAVE, soft, 50, 21); o.st(WAVE, soft, 71, 20); o.st(CASTLE, soft, 112, 12); o.st(TREE, soft, 104, 15); o.st(TREE, soft, 128, 14); o.st(SNAKE, soft, 142, 13); [[32, 20], [36, 18], [40, 18], [44, 20], [84, 17], [88, 15], [92, 15], [96, 17]].forEach(([x, y]) => o.r(x, y, 2, 1, '#c98f80')); return o; }
function niche() { const o = new Buf(33, 32); sheet(o); rose(o, 26, 9, 5); o.st(MNT, { ...inkdim }, 0, 22); o.st(TREE, inkdim, 27, 24); o.pl([[13, 29], [18, 27], [25, 29]], R1, 2); return o; }
export default { wall, columnl: () => column(0), columnr: () => column(1), scenel: () => scene(0), scener: () => scene(1), postl: () => post(0), postr: () => post(1), rule, grip, frame, tail, sky, niche };
