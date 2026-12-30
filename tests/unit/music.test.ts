import test from 'node:test';
import assert from 'node:assert/strict';
import { MUSIC } from '../../src/lib/goods/music';
import { AIRS } from '../../src/lib/music/air';
import { RATE, filter, loudness, room, run } from '../../src/lib/music/dsp';
import { TRACKS } from '../../src/lib/music/index';
import { clashes } from '../../src/lib/music/melody';
import { TARGET_LUFS, render } from '../../src/lib/music/render';
import { BARS, chordsOf, score, stepsOf } from '../../src/lib/music/score';
import { dice, hertz, parseChord, scaleOf, voicing } from '../../src/lib/music/theory';
import type { AirId } from '../../src/lib/music/types';
import { STRINGS, VOICES } from '../../src/lib/music/voices';

const brani = Object.entries(TRACKS);

test('gli accordi e le voci', async (t) => {
  await t.test('un accordo sconosciuto si vede subito, non suona sbagliato', () => {
    assert.throws(() => parseChord('Cboh'));
    assert.throws(() => scaleOf('Hm'));
  });

  await t.test('fra due accordi la mano si muove poco', () => {
    const prima = voicing(parseChord('Dm9'));
    const dopo = voicing(parseChord('G13'), prima);
    for (const nota of dopo) assert.ok(Math.min(...prima.map((p) => Math.abs(p - nota))) <= 4);
  });

  await t.test('il la e\' dove deve stare, anche a 432', () => {
    assert.equal(hertz(69), 440);
    assert.equal(hertz(69, 432), 432);
  });
});

test('i brani', async (t) => {
  await t.test('sono almeno venti, e ognuno e\' in vendita', () => {
    assert.ok(brani.length >= 20);
    assert.deepEqual(Object.keys(TRACKS).sort(), Object.keys(MUSIC).sort());
  });

  await t.test('durano fra ottanta secondi e due minuti e mezzo', () => {
    // Piu' corti si riconosce il giro, piu' lunghi pesano troppo in memoria
    for (const [id, track] of brani) {
      const secondi = (BARS * stepsOf(track) * 60) / track.bpm / 4;
      assert.ok(secondi >= 80 && secondi <= 150, `${id}: ${secondi}`);
    }
  });

  await t.test('la melodia non stride mai con l\'accordo che ha sotto', () => {
    for (const [id, track] of brani) {
      const accordi = chordsOf(track);
      for (const hit of score(id, track).filter((h) => h.part === 'lead')) {
        const battuta = Math.floor(Math.round(hit.at - 0.3) / stepsOf(track)) % BARS;
        assert.ok(!clashes(hit.midi, accordi[Math.max(0, battuta)]), `${id}: nota ${hit.midi} alla battuta ${battuta}`);
      }
    }
  });

  await t.test('sulle corde nessun accordo ha due note a un semitono', () => {
    // Su un pianoforte elettrico fa atmosfera, su una chitarra sembra un errore
    for (const [id, track] of brani) {
      if (!track.hand || !STRINGS.has(track.hand)) continue;
      let mano: readonly number[] = [];
      for (const accordo of chordsOf(track)) {
        mano = voicing(accordo, mano);
        for (const a of mano) for (const b of mano) assert.ok(![1, 13].includes(b - a), `${id}: ${mano.join(' ')}`);
      }
    }
  });

  await t.test('una chitarra suona accordi interi, una corda per volta', () => {
    // Senza la nota di base l'accordo ne sembra un altro: dal portatile il basso
    // che dovrebbe farla non si sente, e la chitarra pare sbagliare
    for (const [id, track] of brani) {
      if (track.hand !== 'guitar' && track.hand !== 'jazz') continue;
      for (const accordo of chordsOf(track)) {
        assert.ok(accordo.tones.length <= 3 || id === 'music:shepherd', `${id}: accordo senza fondamentale`);
      }
    }
  });

  await t.test('due brani non hanno lo stesso giro di accordi, nemmeno trasportato', () => {
    const giri = brani.filter(([, t]) => t.hand).map(([, t]) => {
      const radici = chordsOf(t).slice(0, 4).map((c) => c.root);
      return `${t.hand} ${t.comp} ${radici.map((r) => (r - radici[0] + 12) % 12).join(' ')}`;
    });
    assert.equal(new Set(giri).size, giri.length, giri.sort().join(', '));
  });

  await t.test('lo spartito e\' sempre lo stesso', () => {
    const [id, track] = brani[0];
    assert.deepEqual(score(id, track), score(id, track));
  });
});

/** Quanto salta il segnale nel punto in cui il giro ricomincia, rispetto al solito */
function salto(data: Float32Array): number {
  let solito = 0;
  for (let i = 1; i < data.length; i++) solito = Math.max(solito, Math.abs(data[i] - data[i - 1]));
  return Math.abs(data[0] - data[data.length - 1]) / solito;
}

test('l\'anello', async (t) => {
  const lento = Float32Array.from({ length: RATE * 3 }, (_, i) => Math.sin((2 * Math.PI * 7 * i) / (RATE * 3)));

  await t.test('un filtro non lascia lo stacco dove il giro ricomincia', () => {
    assert.ok(salto(run(Float32Array.from(lento), filter('low', 300))) <= 1.01);
  });

  await t.test('l\'eco della fine rientra dall\'inizio', () => {
    const colpo = new Float32Array(RATE * 3);
    colpo[colpo.length - 100] = 1;
    const [sinistra] = room(colpo, 1.5);
    assert.ok(sinistra.slice(0, RATE / 2).some((x) => Math.abs(x) > 0.01));
  });

  await t.test('nessun rumore d\'ambiente ha uno scalino', () => {
    for (const id of Object.keys(AIRS) as AirId[]) {
      const [sinistra] = AIRS[id](RATE * 40, dice(id));
      assert.ok(sinistra.some((x) => x !== 0), `${id} muto`);
      assert.ok(salto(sinistra) <= 1, `${id}: ${salto(sinistra)}`);
    }
  });
});

test('gli strumenti sono vivi e finiti', () => {
  for (const [id, voce] of Object.entries(VOICES)) {
    for (const midi of [48, 84]) {
      const nota = voce(hertz(midi));
      assert.ok(nota.every(Number.isFinite), id);
      assert.ok(nota.some((x) => Math.abs(x) > 0.05), `${id} muto a ${midi}`);
    }
  }
});

/** Quanto e' forte una frequenza precisa dentro un suono */
function forza(data: Float32Array, hz: number): number {
  let [re, im] = [0, 0];
  const n = RATE * 0.4;
  for (let i = 0; i < n; i++) {
    const w = data[i + 1600] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n));
    re += w * Math.cos((2 * Math.PI * hz * i) / RATE);
    im += w * Math.sin((2 * Math.PI * hz * i) / RATE);
  }
  return Math.hypot(re, im);
}

test('la nota vera e\' sempre la piu\' forte', () => {
  // Con l'ottava piu' forte della fondamentale uno strumento intonato sembra
  // scordato: e' successo con chitarra, liuto e arpa
  for (const [id, voce] of Object.entries(VOICES)) {
    for (const midi of [48, 55, 62, 67, 74, 79]) {
      const nota = voce(hertz(midi));
      const vera = forza(nota, hertz(midi));
      for (const n of [2, 3, 4, 5]) assert.ok(forza(nota, hertz(midi) * n) < vera * 0.8, `${id} ${midi}: armonica ${n}`);
    }
  }
});

test('ogni brano ha una base sua', () => {
  // Stesso strumento con lo stesso giro di dita: all'orecchio e' lo stesso brano
  const basi = brani.filter(([, t]) => t.hand).map(([, t]) => `${t.hand} ${t.comp} ${t.drums}`);
  assert.equal(new Set(basi).size, basi.length, basi.sort().join(', '));
});

test('un brano finito ha il volume giusto e non distorce', async () => {
  const [id, track] = brani[0];
  const anello = await render(id, track);
  assert.ok(Math.abs(loudness(anello) - TARGET_LUFS) < 1);
  for (const lato of anello) assert.ok(lato.every((x) => Math.abs(x) < 0.95));
});
