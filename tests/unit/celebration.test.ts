import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

/**
 * La festa allo scrigno e' fatta di CSS e di una prop: non c'e' logica pura da
 * provare, ma ci sono due modi di romperla in silenzio — togliere le regole
 * dal foglio, o rimettere il compagno a sparire quando il boss cade. Questi
 * test guardano proprio quelle due cose.
 */

// Gli stili della striscia sono divisi in piu' file: conta l'insieme
const css = readdirSync('src/styles')
  .filter((f) => /^hud.*\.css$/.test(f))
  .map((f) => readFileSync(`src/styles/${f}`, 'utf8'))
  .join('\n');
const hud = readFileSync('src/ui/hud.tsx', 'utf8');
const queue = readFileSync('src/ui/hud_view.tsx', 'utf8');

test('la festa allo scrigno', async (t) => {
  await t.test('ha le sue regole nel foglio', () => {
    // Senza, `atChest` mette una classe che non fa niente: il compagno resta
    // fermo accanto allo scrigno e la festa non si vede.
    assert.ok(css.includes('.rq-pet-wrap.is-at-chest'), 'manca la classe');
    assert.ok(css.includes('@keyframes px-to-chest'), 'manca il tragitto');
  });

  await t.test('il tragitto finisce e resta li\'', () => {
    // Senza `forwards` il compagno torna di scatto al punto di partenza appena
    // l'animazione finisce, che e' peggio del non muoversi affatto.
    const blocco = css.slice(css.indexOf('.rq-pet-wrap.is-at-chest'));
    assert.ok(/px-to-chest[^;]*forwards/.test(blocco), 'il tragitto non si ferma allo scrigno');
  });

  await t.test('il compagno accetta di essere allo scrigno', () => {
    assert.ok(/atChest/.test(hud), 'il componente non sa cos\'e\' lo scrigno');
  });

  await t.test('non sparisce piu\' quando il boss cade', () => {
    // Prima il compagno si nascondeva a boss abbattuto: se quella condizione
    // tornasse, la festa non avrebbe nessuno a farla.
    assert.ok(/atChest=\{defeated\}/.test(queue), 'il compagno non sa che il boss e\' caduto');
    assert.ok(
      !/!defeated && \(\s*<Companion/.test(queue),
      'il compagno viene ancora nascosto a boss abbattuto'
    );
  });
});

// A scatti restano solo gli scambi di disegno (fiamma, lampi del colpo), gli
// oggetti che scattano davvero (lancette, lampada) e gli sfondi lentissimi.
const A_SCATTI = new Set([
  'rq-flicker', 'rq-crackle', 'rq-blink', 'rq-torch', 'rq-dmg-still', 'rq-turn',
  'rq-sb-flow', 'rq-sb-turn', 'rq-prestige-spark',
  'rq-hoard-glint', 'rq-cosmos-drift', 'rq-aurora-sway', 'rq-royal-sun',
]);

test('le figure si muovono fluide, non a scatti', () => {
  // Con steps(2) respiravano a tre pose al secondo: accanto agli sfondi, che
  // vanno a 60, sembrava che il gioco rallentasse.
  const fogli = readdirSync('src/styles').map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('\n');
  const aScatti = [...fogli.matchAll(/animation:([^;]*);/g)]
    .flatMap((m) => m[1].split(/,(?![^(]*\))/))
    .filter((una) => una.includes('steps('))
    .map((una) => una.trim().split(/\s/)[0]);
  assert.deepEqual([...new Set(aScatti)].filter((nome) => !A_SCATTI.has(nome)), []);
});

test('chi ha chiesto meno animazioni', async (t) => {
  await t.test('non si perde il compagno allo scrigno', () => {
    // Con `prefers-reduced-motion` le animazioni si spengono: se il tragitto
    // sparisce del tutto, il compagno resta al suo posto — che va bene — ma
    // deve restare *visibile*, non a meta' strada.
    const ridotto = css.slice(css.indexOf('@media (prefers-reduced-motion'));
    assert.ok(ridotto.includes('px-to-chest') || ridotto.includes('is-at-chest'));
  });
});

test('il lampo sul mostro non sfarfalla', () => {
  const css = readdirSync('src/styles').filter((f) => f.startsWith('hud'))
    .map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('\n');
  const usati = [...css.matchAll(/\.rq-flash \{[^}]*animation: ([\w-]+)/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(usati)], ['rq-flash'], 'un lampo solo, uguale per tutti');
  const passi = /@keyframes rq-flash \{([\s\S]*?)\n\}/.exec(css)![1];
  const opacita = [...passi.matchAll(/opacity: ([\d.]+)/g)].map((m) => Number(m[1]));
  assert.equal(opacita.length, 2, 'si accende una volta e sfuma');
  assert.ok(opacita[0] <= 0.6 && opacita[1] === 0);
});

test('ogni schermata veste il tema comprato', () => {
  // Gli avvisi restavano coi colori di serie: comprare un tema sembrava averlo
  // applicato a meta'.
  for (const widget of ['panel', 'queue_hud', 'toast']) {
    assert.match(readFileSync(`src/widgets/${widget}.tsx`, 'utf8'), /themeClass\(wallet\)/, widget);
  }
});
