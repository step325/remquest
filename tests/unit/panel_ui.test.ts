/*
 * Le parti del pannello che non hanno bisogno di React.
 *
 * Vicini a history.test.ts e art.test.ts, ma quelli provano le regole di gioco
 * e le figure in vendita: qui c'e' solo come il pannello le mette in mostra.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATS } from '../../src/lib/feats';
import { HISTORY_DAYS } from '../../src/lib/history';
import { LANGS, translator } from '../../src/lib/i18n/index';
import { MISSION_POOL } from '../../src/lib/missions';
import { artSvg } from '../../src/ui/art/art';
import * as arms from '../../src/ui/art/ui_arms';
import { CREST_ART } from '../../src/ui/art/ui_crest';
import * as goals from '../../src/ui/art/ui_goals';
import * as home from '../../src/ui/art/ui_home';
import { MEDAL_ART } from '../../src/ui/art/ui_medals';
import * as records from '../../src/ui/art/ui_records';
import * as scene from '../../src/ui/art/ui_scene';
import { TAB_ART } from '../../src/ui/art/ui_tabs';
import { allMonsters, stateOf } from '../../src/ui/bestiary_state';
import { featFamilies, metalAt } from '../../src/ui/feat_families';
import { GOAL_ART } from '../../src/ui/goal_icons';
import { lastDays } from '../../src/ui/history_days';
import { monsterName, tierName } from '../../src/ui/monster_name';

const riga = (day: string, cards: number, won = false) => ({ day, cards, xp: 0, won });

test('lastDays', async (t) => {
  await t.test('sono trenta giorni di calendario, oggi in fondo', () => {
    const giorni = lastDays([], '2027-03-01');
    assert.equal(giorni.length, HISTORY_DAYS);
    assert.equal(giorni.at(-1)!.day, '2027-03-01');
    assert.equal(giorni.at(-2)!.day, '2027-02-28');
  });

  await t.test('un giorno assente dallo storico e\' riposo, prima di cominciare niente', () => {
    const giorni = lastDays([riga('2027-03-01', 5), riga('2027-03-03', 9, true)], '2027-03-04');
    assert.deepEqual(giorni.slice(-5).map((g) => g.state), ['before', 'done', 'rest', 'won', 'rest']);
  });

  await t.test('chi apre il pannello la prima volta non trova trenta assenze', () => {
    const giorni = lastDays([], '2027-03-01');
    assert.ok(giorni.slice(0, -1).every((g) => g.state === 'before'));
  });
});

test('le famiglie di imprese', async (t) => {
  await t.test('le contengono tutte, una volta sola, e hanno un titolo', () => {
    const famiglie = featFamilies();
    const ids = famiglie.flatMap((f) => f.feats.map((x) => x.id));
    assert.deepEqual([...ids].sort(), FEATS.map((f) => f.id).sort());
    for (const f of famiglie) assert.ok(f.title, `${f.id} senza titolo`);
  });

  await t.test('l\'ultima medaglia e\' d\'oro e la prima di bronzo', () => {
    for (const n of [2, 3, 4, 5, 6]) {
      assert.equal(metalAt(n - 1, n), 'gold');
      assert.equal(metalAt(0, n), 'bronze');
    }
  });
});

test('ogni mostro ha un nome in tutte le lingue', () => {
  // Aggiungendo un mostro senza nome il bestiario mostrerebbe solo la rarita'
  for (const lang of LANGS) {
    const t = translator(lang);
    const nomi = allMonsters().map((m) => {
      const nome = monsterName(t, m);
      assert.notEqual(nome, tierName(t, m.tier), `${lang}: ${m.tier}:${m.index}`);
      return nome;
    });
    assert.equal(new Set(nomi).size, nomi.length, `${lang}: due mostri con lo stesso nome`);
  }
});

test('abbattuto vince su incontrato', () => {
  const m = { tier: 'common', index: 0 } as const;
  assert.equal(stateOf(m, { seen: [], defeated: [] }), 'unknown');
  assert.equal(stateOf(m, { seen: ['common:0'], defeated: [] }), 'seen');
  assert.equal(stateOf(m, { seen: ['common:0'], defeated: ['common:0'] }), 'defeated');
});

test('ogni tipo di missione e di impresa ha la sua icona', () => {
  // Senza, prenderebbe la bandiera di riserva e nessuno se ne accorgerebbe
  for (const { id, key } of [...MISSION_POOL, ...FEATS]) assert.ok(GOAL_ART[key], `${id}: ${key}`);
});

test('le figure del pannello hanno tracciati validi e stanno sotto i 5 KB', () => {
  const gruppi = [TAB_ART, CREST_ART, MEDAL_ART, goals, arms, home, records, scene];
  for (const f of gruppi.flatMap((g) => Object.values(g))) {
    for (const s of f.shapes) assert.match(s.d, /^[Mm][\d\s.,\-a-zA-Z]+$/);
    assert.ok(artSvg(f).length < 5 * 1024);
  }
});
