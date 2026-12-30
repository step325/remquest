import { Buf } from './buf.mjs';
const a = '#0f380f', b = '#306230', c = '#8bac0f', d = '#9bbc0f'; const pal = { a, b, c, d };
const CLOUD = `.....bbbb.........
...bbddddbb.bbb...
..bddddddddbdddb..
.bdddddddddddddcb.
bdddcddddddcdddccb
bdccccddccccccccb.
.bbbbbbbbbbbbbbb..`;
const TREE = `....aaaa....
..aabbbbaa..
.abbcbbbbba.
.abcbbbcbba.
abbbbbcbbbba
abcbbbbbbbaa
abbbbcbbbaba
.abbbbbbaba.
..aaabaaaa..
....abca....
....abca....
...aabbaa...`;
const TOWER = `aa.aa.aa
adaadaad
adddcccb
abbbbbba
.adddcb.
.adaacb.
.adaacb.
.adddcb.
.adccbb.
.adddcb.
.adaacb.
.adddcb.
.adccbb.
.adddcb.
.adddcb.`;
const HERO = `..aaaaa..
.abbbbba.
.abaaaaa.
.adaddda.
..adddda.
.aabbaa..
adabbada.
.aabbba..
..abaaba.
..aa.aa..`;
const SLIME = `....aaa....
..aabbbaa..
.abcbbbbba.
.abcabbaba.
abbbabbabba
abbbbbbbbba
aaaaaaaaaaa`;
const COIN = `.aaa.
adcca
adaca
adcca
.aaa.`;
const HEART = `.aa.aa.
adbabba
abbbbba
.abbba.
..aba..
...a...`;
const SWORD = `....aaa
...adca
..adca.
a.aca..
aaaa...
.aaa...
a..a...`;
const CHEST = `.aaaaaaaa.
abbbbbbbba
abccccccba
aaaaddaaaa
abbbdabbba
abbbaabbba
aaaaaaaaaa`;
function wall() { const o = new Buf(64, 64); o.r(0, 0, 64, 64, c);
  // Il prato di un gioco di ruolo visto dall'alto, in due toni, con la griglia dell'LCD
  const tuft = `d...d
.d.d.
.ddd.`; const fl = `.d.
dcd
.d.`; for (const [x, y] of [[4, 5], [36, 11], [20, 27], [52, 32], [8, 44], [40, 52]]) o.st(tuft, pal, x, y); for (const [x, y] of [[24, 8], [52, 14], [6, 24], [38, 36], [24, 50], [56, 56]]) o.st(fl, pal, x, y);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const X = x >> 4, Y = y >> 4; if ((X * 3 + Y * 5) % 7 === 0 && (x + y) % 4 === 0 && y % 2 === 0) o.set(x, y, d); } return o; }
function column(flip) { const o = new Buf(5, 40); // il fianco della scocca, zigrinato
  o.r(0, 0, 5, 40, c).r(0, 0, 1, 40, d).r(3, 0, 1, 40, b).r(4, 0, 1, 40, a); for (let y = 2; y < 28; y += 3) o.r(1, y, 2, 1, a).r(1, y + 1, 2, 1, d); o.st(`ba
ac
ba`, pal, 1, 32); return flip ? o.flip() : o; }
function hills(o, base, w, seed) { for (let x = 0; x < w; x++) { const h = Math.round(6 + 4 * Math.sin((x + seed) / 7) + 2 * Math.sin((x + seed) / 3.1)); for (let y = 0; y < h; y++) o.set(x, base - y, y === h - 1 ? b : (x + y) % 2 && y > h - 5 ? d : c); } }
function ground(o, y, w) { for (let x = 0; x < w; x++) { o.r(x, y, 1, 1, a).r(x, y + 1, 1, 2, c).r(x, y + 3, 1, 4, b); if (x % 4 < 2) o.set(x, y + 3, c); if (x % 8 === 3) o.set(x, y + 5, a); if ((x * 5) % 13 < 2) o.set(x, y - 1, a); } }
function scene(right) { const o = new Buf(64, 57); o.r(0, 0, 64, 57, d); for (let y = 0; y < 26; y++) for (let x = 0; x < 64; x++) if (y < 8 ? (x + y) % 2 === 0 : y < 16 ? (x + y) % 4 === 0 && y % 2 === 0 : (x % 4 === 0 && y % 4 === 0)) o.set(x, y, c);
  hills(o, 50, 64, right ? 30 : 0);
  if (!right) { o.st(CLOUD, pal, 28, 9); for (let n = 0; n < 3; n++) o.st(HEART, pal, 2 + n * 8, 16); o.st(CLOUD, pal, -6, 27);
    o.st(TREE, pal, 0, 38); o.st(HERO, pal, 26, 40); o.st(SWORD, pal, 35, 40); o.st(CHEST, pal, 13, 43); for (let n = 0; n < 3; n++) o.st(COIN, pal, 47 + n * 6, 26 - (n === 1 ? 2 : 0)); ground(o, 50, 64); }
  else { o.disc(49, 10, 7, b); o.disc(49, 10, 6, d); o.disc(51, 8, 1, c); o.disc(46, 12, 1.2, c); o.r(49, 13, 2, 1, c); o.st(CLOUD, pal, 18, 13); o.st(TOWER, pal, 53, 35); o.r(61, 41, 3, 9, d).r(61, 40, 3, 1, a).set(62, 39, a); o.r(56, 32, 1, 3, a).r(57, 32, 3, 2, b); o.st(TREE, pal, 41, 38); o.st(SLIME, pal, 28, 43); for (let n = 0; n < 2; n++) o.st(COIN, pal, 28 + n * 6, 33); ground(o, 50, 64); }
  return o; }
function post(right) { const o = new Buf(7, 21); if (!right) o.st(`..aaa..
.abbba.
abdbbba
abbbbba
abbbbaa
.aaaaa.
..aaa..
.......
.a.a.a.
.a.a.a.
.a.a.a.
.a.a.a.
.a.a.a.
.......
..aaa..
.abbba.
abdbbba
abbbbba
abbbbaa
.aaaaa.
..aaa..`, pal, 0, 0); else o.st(`..aaa..
..aba..
aaabaaa
abbbbba
aaabaaa
..aba..
..aaa..
.......
.....aa
...aa..
.aa....
.....aa
...aa..
.aa....
.....aa
...aa..
.aa....
.......
.aaaaa.
.adaca.
.aaaaa.`, pal, 0, 0); return o; }
function rule() { const o = new Buf(24, 7); o.st(`...bb...................
..b..b........aa........
.b.dd.b......abba.......
b.dddd.b.bb.abddba.bb.bb
.b.dd.b......abba.......
..b..b........aa........
...bb...................`, pal, 0, 0); return o; }
function grip() { const o = new Buf(6, 5); o.st(`..aa..
..ab..
.aab..
.ab...
.ab...`, pal, 0, 0); return o; }
function frame() { const o = new Buf(16, 16); o.r(2, 1, 12, 2, a).r(2, 13, 12, 2, a).r(1, 2, 2, 12, a).r(13, 2, 2, 12, a); o.r(6, 0, 4, 1, b).r(6, 15, 4, 1, b).r(0, 6, 1, 4, b).r(15, 6, 1, 4, b);
  const k = `..aaaa
.abbba
abdcba
abcaaa
abbaa.
aaaa..`; for (const [x, y, flip, up] of [[0, 0, 0, 0], [10, 0, 1, 0], [0, 10, 0, 1], [10, 10, 1, 1]]) o.st(k, pal, x, y, { flip, up }); return o; }
function tail() { const o = new Buf(90, 25); // la meta' bassa della console
  o.st(`......aaaaaa......
......abbbba......
......abcbba......
......abaaba......
......abbbba......
......abbbba......
aaaaaaabbbbaaaaaaa
abbbbbbbbbbbbbbbba
abcbabbbaabbbabcba
abbbabbbaabbbabbba
abbbbbbbbbbbbbbbba
aaaaaaabbbbaaaaaaa
......abbbba......
......abbbba......
......abaaba......
......abcbba......
......abbbba......
......aaaaaa......`, pal, 6, 3);
  for (const x of [34, 44]) { o.pl([[x, 19], [x + 6, 16]], a).pl([[x, 20], [x + 6, 17]], b).pl([[x, 21], [x + 6, 18]], a); }
  const btn = `...aaaaa...
..abbbbba..
.abbcbbbba.
abbcbbbbbba
abcbbbbbbba
abbbbbbbbaa
abbbbbbbbaa
.abbbbbbaa.
..abbbbaa..
...aaaaa...`; o.st(btn, pal, 71, 2); o.st(btn, pal, 58, 9); for (let n = 0; n < 5; n++) o.pl([[72 + n * 4, 24], [75 + n * 4, 18]], a).pl([[73 + n * 4, 24], [76 + n * 4, 18]], b); return o; }
function sky() { const o = new Buf(176, 24); for (let y = 0; y < 14; y++) for (let x = 0; x < 176; x++) if (y < 4 ? (x + y) % 2 === 0 : y < 9 ? (x + y) % 4 === 0 && y % 2 === 0 : x % 4 === 0 && y % 4 === 0) o.set(x, y, c); 
  o.st(CLOUD, pal, 8, 5); o.st(CLOUD, pal, 60, 9); o.st(CLOUD, pal, 98, 4); o.st(CLOUD, pal, 148, 8); o.disc(44, 9, 5, b); o.disc(44, 9, 4, d); o.r(46, 7, 1, 2, c); for (const [x, y] of [[84, 6], [126, 12], [34, 17], [140, 5]]) o.set(x, y, b).set(x - 1, y - 1, b).set(x + 1, y - 1, b); return o; }
function niche() { const o = new Buf(33, 32); o.r(0, 0, 33, 32, d); for (let y = 0; y < 12; y++) for (let x = 0; x < 33; x++) if (y < 5 ? (x + y) % 2 === 0 : (x + y) % 4 === 0 && y % 2 === 0) o.set(x, y, c); o.st(CLOUD, pal, 17, 4); hills(o, 25, 33, 9); ground(o, 25, 33); return o; }
export default { wall, columnl: () => column(0), columnr: () => column(1), scenel: () => scene(0), scener: () => scene(1), postl: () => post(0), postr: () => post(1), rule, grip, frame, tail, sky, niche };
