/*
 * I pacchetti di suoni. Il test piu' vicino e' fx.test.ts, che pero' prova il
 * canale degli eventi e non chi li ascolta: qui non c'e' nessun evento.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { FX_KINDS } from '../../src/lib/fx';
import { SOUNDS as GOODS } from '../../src/lib/goods/sounds';
import { PREVIEW_KINDS, SOUND_PACKS, soundNotes } from '../../src/lib/sounds/index';
import { type Note, levelAt } from '../../src/lib/sounds/note';

const tutti = ['', ...Object.keys(GOODS)];

/** Il volume piu' alto di una melodia, sommando le note che si accavallano */
function peak(notes: readonly Note[]): number {
  const end = Math.max(...notes.map((n) => n.at + n.len));
  let max = 0;
  for (let t = 0; t <= end; t += 0.001) max = Math.max(max, notes.reduce((sum, n) => sum + levelAt(n, t), 0));
  return max;
}

test('ogni pacchetto in vendita esiste, e nessuno resta fuori dalla vetrina', () => {
  assert.equal(tutti.length, 5);
  assert.deepEqual(Object.keys(SOUND_PACKS).sort(), Object.keys(GOODS).sort());
});

test('ogni pacchetto suona tutti i tipi di evento, quello di serie compreso', () => {
  for (const pack of tutti) {
    for (const kind of FX_KINDS) assert.ok(soundNotes(kind, pack)?.length, `${pack || 'di serie'}: ${kind}`);
  }
});

test('due pacchetti non danno mai lo stesso suono', () => {
  for (const kind of FX_KINDS) {
    const suoni = tutti.map((pack) => JSON.stringify(soundNotes(kind, pack)));
    assert.equal(new Set(suoni).size, suoni.length, kind);
  }
});

test('nessun suono supera il volume di quello di serie', () => {
  for (const pack of tutti) {
    for (const kind of FX_KINDS) {
      const p = peak(soundNotes(kind, pack)!);
      assert.ok(p <= 1.001, `${pack} ${kind}: ${p.toFixed(2)}`);
      assert.ok(p > 0.4, `${pack} ${kind} non si sente: ${p.toFixed(2)}`);
    }
  }
});

test('i suoni di ogni card sono brevi, gli annunci non durano piu\' di due secondi', () => {
  // Un colpo che dura piu' della pausa fra due card si accavalla col successivo
  const durata = (kind: string, pack: string) => Math.max(...soundNotes(kind, pack)!.map((n) => n.at + n.len));
  for (const pack of tutti) {
    for (const kind of FX_KINDS) {
      const limite = ['hit', 'crit', 'miss'].includes(kind) ? 0.7 : 2;
      assert.ok(durata(kind, pack) <= limite, `${pack} ${kind}: ${durata(kind, pack)} s`);
    }
  }
});

test('le note stanno dove un altoparlante piccolo le fa sentire', () => {
  for (const pack of tutti) {
    for (const kind of FX_KINDS) {
      for (const n of soundNotes(kind, pack)!) {
        for (const hz of [n.hz, n.to ?? n.hz]) assert.ok(hz >= 60 && hz <= 9000, `${pack} ${kind}: ${hz}`);
        assert.ok(n.at >= 0 && n.len > 0);
      }
    }
  }
});

test('un pacchetto sconosciuto suona come quello di serie, un evento sconosciuto tace', () => {
  assert.deepEqual(soundNotes('hit', 'sound:boh'), soundNotes('hit', ''));
  assert.equal(soundNotes('toString', ''), undefined);
  assert.ok(PREVIEW_KINDS.every((k) => (FX_KINDS as readonly string[]).includes(k)));
});
