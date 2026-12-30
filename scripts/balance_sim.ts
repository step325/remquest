/**
 * Simulatore del bilanciamento: un anno di gioco per sette profili.
 *
 * Uso: node --import ./tests/loader/register.mjs scripts/balance_sim.ts [cartella di src/lib]
 * L'argomento serve a misurare un'altra versione, per confrontare prima e dopo.
 */

import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { type Lib, type Life, type Source, live } from './balance/life';
import { PROFILES } from './balance/profiles';

const HORIZONS = [1, 7, 30, 90, 180, 365];
/** Oltre l'anno, per vedere quando finisce il catalogo */
const DAYS = 550;
const MODULES = [
  'gamification', 'levels', 'missions', 'wallet', 'shop', 'bestiary', 'collection', 'feats',
  'prestige', 'history', 'state', 'storage', 'fx', 'engine',
];

const root = resolve(process.argv[2] ?? 'src/lib');
const parts = await Promise.all(MODULES.map((name) => import(pathToFileURL(`${root}/${name}.ts`).href)));
// Arrivati dopo la 0.3.1: una cartella piu' vecchia si misura senza
const later = await import(pathToFileURL(`${root}/trophies.ts`).href).catch(() => ({}));
const lib: Lib = Object.assign({}, ...parts, later);
const wares = lib.CATALOG.filter((i) => i.kind !== 'token');

const row = (cells: (string | number)[]) => console.log(`| ${cells.join(' | ')} |`);
const table = (title: string, head: string[]) => {
  console.log(`\n${title}\n`);
  row(head);
  row(head.map(() => '---'));
};
const share = (by: Partial<Record<Source, number>>, days: number) =>
  Object.entries(by).filter(([, n]) => n > 0).map(([k, n]) => `${k} ${Math.round(n / days)}`).join(', ');

const lives = new Map<string, Life>();
for (const profile of PROFILES) {
  lives.set(profile.name, await live(lib, profile, DAYS, HORIZONS));
}

table('Progressione', ['profilo', 'giorno', 'livello', 'XP', 'monete', 'articoli', 'boss/giorni attivi',
  'mostri visti/sconfitti', 'imprese', 'prestigio', 'missioni']);
for (const [name, life] of lives) {
  for (const s of life.snapshots) {
    row([name, s.day, s.level, s.xp, s.coins, `${s.owned}/${s.catalog}`, `${s.bosses}/${s.active}`,
      `${s.seen}/${s.defeated}`, s.feats, s.prestige, `${Math.round(s.missions * 100)}%`]);
  }
}

table('Medie per giorno di studio, su un anno', ['profilo', 'XP', 'XP per fonte', 'monete', 'monete per fonte']);
for (const [name, life] of lives) {
  const s = life.snapshots[life.snapshots.length - 1];
  row([name, Math.round(s.xp / s.active), share(s.xpBy, s.active), (s.coins / s.active).toFixed(1), share(s.coinsBy, s.active)]);
}

table('Trofei: segni nel bestiario, storie complete, boss di stagione', ['profilo', 'giorno', 'giorni attivi',
  'dorati abbattuti', 'segni d\'oro', 'storie complete', 'stagionali visti/abbattuti']);
for (const [name, life] of lives) {
  for (const s of life.snapshots.filter((x) => x.day >= 90)) {
    row([name, s.day, s.active, s.goldenDown, `${s.goldenMarks}/46`, `${s.loreDone}/46`, `${s.seasonsMet}/${s.seasonsDown} su 6`]);
  }
}

const prices = [...new Set(wares.map((i) => i.price))].sort((a, b) => a - b);
table('Acquisti: giorno del primo, della fascia completa, del catalogo',
  ['profilo', 'primo', ...prices.map((p) => `tutti a ${p}`), 'catalogo']);
for (const [name, life] of lives) {
  const dayOf = (n: number) => life.purchases[n - 1]?.day ?? `oltre ${DAYS}`;
  row([name, dayOf(1), ...prices.map((p) => dayOf(wares.filter((i) => i.price <= p).length)), dayOf(wares.length)]);
}

table('Giorni di calendario per un livello', ['profilo', 'giorni 1-7', '8-30', '31-90', '91-180', '181-365']);
for (const [name, life] of lives) {
  const at = (d: number) => (d === 0 ? 1 : life.snapshots.find((s) => s.day === d)?.level ?? 1);
  row([name, ...[[0, 7], [7, 30], [30, 90], [90, 180], [180, 365]].map(([a, b]) =>
    ((b - a) / Math.max(1, at(b) - at(a))).toFixed(1))]);
}
process.exit(0); // gli avvisi lasciano un timer di chiusura aperto
