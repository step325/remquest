import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

/**
 * Il contrasto dei temi, misurato.
 *
 * themes.test.ts controlla che una tinta ci sia; qui si controlla che si legga.
 * Per coprire un tema nuovo basta aggiungerlo all'elenco.
 */
const TEMI = [
  'ocean', 'forest', 'desert', 'snow', 'autumn',
  'sakura', 'swamp', 'library', 'tavern', 'observatory',
  'gameboy', 'crypt', 'forge', 'parchment',
];

const TESTO = ['ink', 'soft'];
/** Etichette, prezzi, numeri: corpo piccolo ma parole brevi */
const ACCENTI = ['dim', 'gold', 'mana', 'blood', 'flame'];
const FONDI = ['void', 'panel', 'panel-up'];
const BARRE = ['blood', 'leaf', 'gold', 'mana', 'sky', 'flame'];
/** Sotto questa distanza in OKLab due fasce accanto sembrano la stessa */
const DISTANZA_BARRE = 0.075;

/**
 * Le coppie che i quattro temi del primo negozio hanno sotto soglia dalla
 * nascita. Le tinte di chi li ha comprati non si ritoccano: qui sta scritto il
 * valore di oggi, e da li' si puo' solo salire. Ogni altra coppia vale come per
 * gli altri temi, e sul muro disegnato nessuna eccezione tocca il testo.
 */
const EREDITATE: Record<string, Record<string, number>> = {
  gameboy: {
    'soft su void': 4.32, 'flame su void': 2.95, 'leaf su void': 2.62, 'sky su void': 2.29,
    'blood e gold': 0.065, 'blood e mana': 0.065, 'blood e flame': 0.055, 'leaf e sky': 0.039,
    'leaf e flame': 0.03, 'gold e mana': 0.0, 'sky e flame': 0.06,
  },
  crypt: { 'blood su panel': 2.77, 'blood su panel-up': 2.42, 'mana e sky': 0.062 },
  forge: { 'gold e mana': 0.072 },
};

const css = readdirSync('src/styles')
  .filter((f) => /^themes.*\.css$/.test(f) && f !== 'themes_art.css')
  .map((f) => readFileSync(`src/styles/${f}`, 'utf8'))
  .join('\n');

/** Le tinte esadecimali di un tema, senza il prefisso della variabile */
function tinte(id: string): Record<string, string> {
  const start = css.indexOf(`.px.theme-${id} {`);
  assert.ok(start >= 0, `manca il blocco di ${id}`);
  const block = css.slice(start, css.indexOf('}', start));
  const vars = block.matchAll(/--(?:px|rq)-([\w-]+):\s*(#[0-9a-f]{6});/gi);
  return Object.fromEntries([...vars].map(([, name, value]) => [name, value]));
}

const lineare = (hex: string): number[] =>
  [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });

const luce = (hex: string): number => {
  const [r, g, b] = lineare(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function contrasto(a: string, b: string): number {
  const [chiaro, scuro] = [luce(a), luce(b)].sort((x, y) => y - x);
  return (chiaro + 0.05) / (scuro + 0.05);
}

function oklab(hex: string): number[] {
  const [r, g, b] = lineare(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const distanza = (a: string, b: string): number => {
  const [x, y] = [oklab(a), oklab(b)];
  return Math.hypot(...x.map((v, i) => v - y[i]));
};

/** I colori disegnati nel muro che passa sotto ai titoli (themes_c_*.css) */
function muro(id: string): string[] {
  const start = css.indexOf(`.px.theme-${id}.rq {`);
  const block = start < 0 ? '' : css.slice(start, css.indexOf('}', start));
  const wall = /--tx-wall: (.*);/.exec(block)?.[1] ?? '';
  return [...new Set([...wall.matchAll(/%23([0-9a-f]{6})/g)].map(([, hex]) => `#${hex}`))];
}

for (const id of TEMI) {
  test(`contrasto: ${id}`, async (t) => {
    const c = tinte(id);
    const almeno = (sopra: string, sotto: string, minimo: number) => {
      const r = contrasto(c[sopra], c[sotto]);
      const soglia = EREDITATE[id]?.[`${sopra} su ${sotto}`] ?? minimo;
      assert.ok(r >= soglia, `${sopra} su ${sotto}: ${r.toFixed(2)}, serve ${soglia}`);
    };

    await t.test('il testo si legge su ogni fondo, trama compresa', () => {
      const fondi = c.weave ? [...FONDI, 'weave'] : FONDI;
      for (const fondo of fondi) {
        for (const nome of TESTO) almeno(nome, fondo, 4.5);
        for (const nome of ACCENTI) almeno(nome, fondo, 3);
      }
    });

    await t.test('i pulsanti pieni si leggono', () => {
      almeno('void', 'gold', 4.5);
      almeno('light', 'blood-dark', 4.5);
    });

    await t.test('le barre non si confondono', () => {
      for (const [i, a] of BARRE.entries()) {
        almeno(a, 'void', 3);
        for (const b of BARRE.slice(i + 1)) {
          const d = distanza(c[a], c[b]);
          const soglia = EREDITATE[id]?.[`${a} e ${b}`] ?? DISTANZA_BARRE;
          assert.ok(d >= soglia, `${a} e ${b} distano solo ${d.toFixed(3)}`);
        }
      }
    });

    const disegnati = muro(id);
    if (disegnati.length === 0) return;
    await t.test('ogni colore del muro lascia leggere quello che ci passa sopra', () => {
      for (const hex of disegnati) {
        for (const nome of [...TESTO, ...ACCENTI]) {
          // Un accento gia' debole sui riquadri non deve peggiorare sul muro
          const base = TESTO.includes(nome) ? 4.5 : 3;
          const soglia = Math.min(base, TESTO.includes(nome) ? base : contrasto(c[nome], c.panel));
          const r = contrasto(c[nome], hex);
          assert.ok(r >= soglia, `${nome} su ${hex}: ${r.toFixed(2)}, serve ${soglia.toFixed(2)}`);
        }
      }
    });
  });
}

test('i temi del primo negozio hanno gli stessi motivi, tutti e quattro', () => {
  const nomi = (id: string) =>
    [...readFileSync(`src/styles/themes_c_${id}.css`, 'utf8').matchAll(/--tx-[\w-]+(?=:)/g)].map(String).sort();
  const usati = readFileSync('src/styles/themes_c_motifs.css', 'utf8').matchAll(/var\((--tx-[\w-]+)\)/g);
  const attesi = [...new Set([...usati].map(([, nome]) => nome))].sort();
  assert.ok(attesi.length > 0);
  for (const id of ['gameboy', 'crypt', 'forge', 'parchment']) assert.deepEqual(nomi(id), attesi, id);
});

test('il Game Boy disegna solo con i suoi quattro verdi', () => {
  const foglio = readFileSync('src/styles/themes_c_gameboy.css', 'utf8');
  const colori = new Set([...foglio.matchAll(/%23([0-9a-f]{6})/g)].map(([, hex]) => hex));
  assert.deepEqual([...colori].sort(), ['0f380f', '306230', '8bac0f', '9bbc0f']);
});
