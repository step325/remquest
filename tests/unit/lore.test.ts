import test from 'node:test';
import assert from 'node:assert/strict';
import { MONSTER_COUNT } from '../../src/lib/bestiary';
import { EN } from '../../src/lib/i18n/en';
import { EN_LORE } from '../../src/lib/i18n/en_lore';
import { IT } from '../../src/lib/i18n/it';
import { IT_LORE } from '../../src/lib/i18n/it_lore';
import { SEASONS } from '../../src/lib/seasons';

// Accanto a i18n.test.ts, non dentro: quello confronta i due dizionari fra loro
// e resterebbe verde con un mostro senza storia in tutte e due le lingue.

const PIECES = [1, 2, 3];
const counts: Record<string, number> = { ...MONSTER_COUNT, season: SEASONS.length };
const monsters = Object.entries(counts).flatMap(([tier, n]) =>
  Array.from({ length: n }, (_, i) => `${tier}:${i}`)
);
const expected = monsters.flatMap((id) => PIECES.map((x) => `lore.${id}.${x}`));

for (const [lang, lore, dict] of [['it', IT_LORE, IT], ['en', EN_LORE, EN]] as const) {
  test(`le storie dei mostri (${lang})`, async (t) => {
    await t.test('ogni mostro ha i suoi tre pezzi, e non ce ne sono di orfani', () => {
      assert.deepEqual(Object.keys(lore).sort(), [...expected].sort());
    });

    await t.test('ogni pezzo sta fra 90 e 150 caratteri', () => {
      const fuori = Object.entries(lore).filter(([, s]) => s.length < 90 || s.length > 150);
      assert.deepEqual(fuori, []);
    });

    await t.test('nessuna storia compare due volte', () => {
      assert.equal(new Set(Object.values(lore)).size, expected.length);
    });

    await t.test('ogni mostro con una storia ha anche un nome', () => {
      const senza = monsters.filter((id) => !(`monster.${id}` in dict));
      assert.deepEqual(senza, []);
    });
  });
}
