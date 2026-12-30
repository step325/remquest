import type { ColorName, Shape } from './art';
import type { Scene } from './scene_kit';
import { LIBRARY_CENTER } from './scenes_a_library_hall';
import { at, dice, disc, fill, line, many, rect, spread } from './scenes_a_kit';
import { drifting } from './scenes_a_live';

const SHELVES = [31, 62, 93, 124] as const;
const BAYS = [6, 106, 206, 306] as const;
const BINDINGS: readonly ColorName[] = ['bloodMid', 'leafDark', 'skyDark', 'goldDark', 'manaDark', 'woodMid', 'steelMid'];

interface Book { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly hue: number; readonly lean: boolean }

/** Riempie ogni ripiano: libri dritti, qualcuno appoggiato di sbieco, qualche vuoto */
function stock(): readonly Book[] {
  const roll = dice(97);
  // Misure intere: dorsi nitidi, e il disegno pesa la meta'
  const books: Book[] = [];
  for (const bay of BAYS) {
    for (const y of SHELVES) {
      let x = bay + 1;
      while (x < bay + 81) {
        const w = Math.round(roll(3.2, 7.6));
        const gap = roll(0, 1) > 0.94;
        if (!gap) books.push({ x, y, w, h: Math.round(roll(15, 23)), hue: Math.floor(roll(0, 6.99)), lean: roll(0, 1) > 0.95 });
        x += w + (gap ? 3 : 0);
      }
    }
  }
  return books;
}
const BOOKS = stock();
const spine = ({ x, y, w, h, lean }: Book): string =>
  lean
    ? `M${x + 1}.6 ${y}L${x - 1}.4 ${y - h}H${x + w - 1}L${x + w} ${y}Z`
    : `M${x} ${y}V${y - h}H${x + w}V${y}Z`;
/** Le bande dorate sul dorso, su un libro ogni quattro */
const bands = BOOKS.filter((_, i) => i % 4 === 0)
  .map(({ x, y, w, h }) => `M${x}.7 ${y - h + 4}H${x + w - 1}.3M${x}.7 ${y - h + 12}H${x + w - 1}.3`)
  .join('');

const POSTS = rect(0, 0, 6, 138) + rect(94, 0, 12, 138) + rect(194, 0, 12, 138) + rect(294, 0, 12, 138) + rect(394, 0, 6, 138);
const CANDLE = 'M-2 0V-9H2V0Z';
const FLAME = 'M0 -10Q-2.6 -13 0 -17Q2.6 -13 0 -10Z';

const TILE: readonly Shape[] = [
  // Scaffali: il fondo, i libri, poi i ripiani davanti
  fill('void', rect(0, 0, 400, 160)),
  fill('woodDark', rect(0, 0, 400, 138), 0.55),
  ...BINDINGS.map((hue, i) => fill(hue, BOOKS.filter((b) => b.hue === i).map(spine).join(''))),
  { d: BOOKS.filter((b, i) => !b.lean && i % 3).map((b) => `M${b.x}.6 ${b.y}V${b.y - b.h}`).join(''), stroke: 'ink', width: 1.2, opacity: 0.16 },
  line('goldMid', 0.8, bands),
  // L'ombra che ogni ripiano getta sui libri sotto
  fill('void', SHELVES.map((y) => rect(0, y - 27, 400, 6)).join(''), 0.45),
  fill('night', rect(0, 0, 400, 138), 0.28),
  fill('woodMid', SHELVES.map((y) => rect(0, y, 400, 4)).join('')),
  line('wood', 0.9, SHELVES.map((y) => `M0 ${y + 0.5}H400`).join('')),
  line('void', 1, SHELVES.map((y) => `M0 ${y + 4.4}H400`).join('')),
  // Montanti intagliati
  fill('woodDark', POSTS),
  fill('woodMid', rect(0, 0, 4, 138) + rect(95, 0, 6, 138) + rect(195, 0, 6, 138) + rect(295, 0, 6, 138) + rect(394.8, 0, 5.2, 138)),
  line('wood', 0.9, 'M95.4 0V138M195.4 0V138M295.4 0V138M395 0V138'),
  line('void', 1, 'M94 0V138M106 0V138M194 0V138M206 0V138M294 0V138M306 0V138M394 0V138M6 0V138'),
  line('goldDark', 1, many('M-3 0L0 -4L3 0L0 4ZM0 8V22M-2 25H2', [[100, 12], [200, 12], [300, 12], [100, 72], [200, 72], [300, 72]])),
  fill('goldMid', many(rect(-5, -4, 10, 7), [[56, 128], [156, 128], [256, 128], [356, 128]])),
  line('goldDark', 0.8, many('M-3 -2H3M-3 0H2', [[56, 128], [156, 128], [256, 128], [356, 128]])),
  fill('woodDark', rect(0, 129, 400, 9)),
  line('woodMid', 1, 'M10 131.6H90V136H10ZM110 131.6H190V136H110ZM210 131.6H290V136H210ZM310 131.6H390V136H310Z'),
  // Tavolo di lettura con lampada verde
  fill('gold', disc(230, 102, 26, 22), 0.1),
  { d: 'M210 114H268V119H264L266 141H260L258 121H220L218 141H212L214 119H210Z', fill: 'void', stroke: 'void', width: 3 },
  fill('woodMid', 'M210 114H268V119H264L266 141H260L258 121H220L218 141H212L214 119H210Z'),
  fill('wood', 'M210 114H268V116H210ZM214 119H216L214.6 141H212Z'),
  line('woodLight', 0.9, 'M210.6 114.4H267'),
  line('woodDark', 1, 'M222 119H256M236 119V121'),
  line('void', 4, 'M230 113V96M224 113H236'),
  line('goldMid', 2, 'M230 113V96M224.6 112.6H235.4'),
  { d: 'M220 97Q221 88 230 88Q239 88 240 97Z', fill: 'leafMid', stroke: 'void', width: 1.6 },
  fill('leafLight', 'M221.4 96Q222.4 89.6 228 89L225 96Z', 0.8),
  fill('goldLight', rect(223, 97, 14, 1.6)),
  fill('bloodMid', 'M240 114V110H262V114Z'),
  fill('bone', 'M241 113V111H262V113Z'),
  fill('skyDark', 'M242 110V106H260V110Z'),
  fill('boneLight', 'M243 109V107H260V109Z'),
  // Mappamondo
  { d: 'M282 141L290 134V128Q276 124 277 111Q279 98 292 98Q306 99 306 112Q305 125 294 128V134L302 141Z', fill: 'void', stroke: 'void', width: 3 },
  line('goldMid', 2, 'M290 98Q306 98 305.6 112Q305 126 291 126.6M291 127V135M283 140.6L291 135L301 140.6'),
  fill('skyMid', disc(290.6, 111.6, 12)),
  fill('sky', 'M279 109Q280 100 290 99.8Q284 104 283 112Q283 118 286 122Q279 118 279 109Z', 0.7),
  fill('leafMid', 'M284 104L290 101.6L294 105L291 109L293 113L289 119L286 113L282 110ZM296 108L301 106L302 113L298 118L296 113Z'),
  line('skyDark', 0.8, 'M279 111.6H302.6M282 104Q291 107 299.4 104M282 119Q291 116 299 119'),
  // Poltrona, gatto addormentato, pile di libri
  { d: 'M322 141V120Q316 119 316 113Q317 107 324 108V92Q326 82 339 82Q352 82 354 92V108Q361 107 362 113Q362 119 356 120V141Z', fill: 'void', stroke: 'void', width: 3 },
  fill('bloodDark', 'M322 139V120Q316 119 316 113Q317 107 324 108V92Q326 82 339 82Q352 82 354 92V108Q361 107 362 113Q362 119 356 120V139Z'),
  fill('bloodMid', 'M322 139V120Q316 119 316 113Q317 107 324 108V92Q326 83 338 83Q328 90 329 108V122H349V134H328V139ZM351 120V110Q358 107 361 112Q361 118 355 119.6Z'),
  line('blood', 1.2, 'M325.4 107V93Q327 84 337 83.6M317.4 112Q319 108.6 323 109.4M329 122.6H349'),
  fill('goldMid', disc(334, 94, 1) + disc(344, 94, 1) + disc(339, 101, 1) + disc(334, 108, 1) + disc(344, 108, 1)),
  fill('void', 'M328 121Q327 112 336 112Q338 108 340 111L344 111Q347 107 348 113Q352 117 350 122Z'),
  fill('steelMid', 'M330 120.6Q329 113.6 337 113.4L343 112.6Q350 114 349 120.6Z'),
  line('steelLight', 0.8, 'M331 118Q332 114.6 337 114.6M343 117.4L345 118M347 117.4L348 117'),
  fill('woodDark', rect(326, 139, 4, 3) + rect(348, 139, 4, 3)),
  { d: 'M368 141V136H371V131H369V126H372V121H391V126H393V131H390V136H394V141Z', fill: 'void', stroke: 'void', width: 2.6 },
  fill('leafDark', rect(368, 136, 26, 5)),
  fill('goldDark', rect(371, 131, 20, 5)),
  fill('bloodMid', rect(369, 126, 24, 5)),
  fill('skyMid', rect(372, 121, 19, 5)),
  fill('bone', rect(370, 137.2, 24, 2.6) + rect(373, 132.2, 18, 2.6) + rect(371, 127.2, 22, 2.6) + rect(374, 122.2, 17, 2.6)),
  line('boneDark', 0.6, 'M371 138.4H394M374 133.4H391M372 128.4H393M375 123.4H391'),
  // Candele, posate sul tavolo e sulla mensola
  fill('boneLight', many(CANDLE, [[256, 106, 0.8], [380, 121, 0.9]])),
  fill('flame', many(FLAME, [[256, 106, 0.8], [380, 121, 0.9]])),
  fill('goldLight', many('M0 -10.6Q-1.2 -12.4 0 -14.6Q1.2 -12.4 0 -10.6Z', [[256, 106, 0.8], [380, 121, 0.9]])),
  fill('gold', disc(256, 95, 9) + disc(380, 109, 10), 0.12),
  // Pavimento a spina di pesce e passatoia
  fill('woodDark', rect(0, 138, 400, 22)),
  fill('woodMid', spread(27, 1, (i) => `M${i * 15} 138H${Math.min(400, i * 15 + 7)}L${Math.min(400, i * 15 + 12)} 145H${Math.min(400, i * 15 + 5)}Z`), 0.75),
  line('wood', 0.8, 'M0 138.6H400'),
  line('void', 1, 'M0 145.4H400'),
  fill('bloodDark', rect(0, 146, 400, 14)),
  fill('bloodMid', rect(0, 148.4, 400, 11.6)),
  line('goldMid', 1.2, 'M0 147.4H400'),
  line('goldDark', 1, 'M0 150H400'),
  fill('goldDark', spread(20, 1, (i) => at('M-5 0L0 -3L5 0L0 3Z', 10 + i * 20, 155))),
  fill('bloodDark', spread(20, 1, (i) => at('M-2.4 0L0 -1.4L2.4 0L0 1.4Z', 10 + i * 20, 155))),
  line('bloodDark', 1.4, spread(19, 1, (i) => `M${20 + i * 20} 153V157`)),
];

const motes = (seed: number) =>
  spread(30, seed, (i, roll) => rect(-700 + i * 48 + roll(-20, 20), roll(16, 134), 1.2, 1.2));

const TOME = 'M0 2Q-6 -3 -14 -1V-9Q-6 -11 0 -6Q6 -11 14 -9V-1Q6 -3 0 2Z';
const PAGES = 'M-0.6 -0.4Q-6 -5 -12.6 -3.4V-10.6Q-6 -11.4 -0.6 -7ZM0.6 -0.4Q6 -5 12.6 -3.4V-10.6Q6 -11.4 0.6 -7Z';
const LINES = 'M-10.6 -8.4L-3 -6.4L-3 -5.6L-10.6 -7.6ZM-10.6 -6L-3 -4L-3 -3.2L-10.6 -5.2ZM10.6 -8.4L3 -6.4L3 -5.6L10.6 -7.6ZM10.6 -6L3 -4L3 -3.2L10.6 -5.2Z';
const FLYING = [[-104, 40, 0.8], [104, 32, 0.9], [-570, 44, 1.1], [610, 36, 0.9]] as const;

export const LIBRARY: Scene = {
  tile: TILE,
  center: LIBRARY_CENTER,
  live: drifting([
    { move: 'rq-drift-dust', shapes: [{ d: motes(37), fill: 'goldLight', opacity: 0.45 }] },
    { move: 'rq-drift-books', shapes: [
      { d: many(at(TOME, 0, 0.6, 1.14, 1.2), FLYING), fill: 'void' },
      { d: many(TOME, FLYING), fill: 'bloodMid' },
      { d: many(PAGES, FLYING), fill: 'bone' },
      { d: many(LINES, FLYING), fill: 'boneDark' },
    ] },
  ]),
};
