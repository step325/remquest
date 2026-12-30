/** Il Bestiario: la creatura scelta in vetrina, e sotto tutte le altre. */

import { useState } from 'react';
import type { Monster } from '../lib/bestiary';
import type { Translate } from '../lib/i18n/index';
import { BestiaryGrid } from './bestiary_grid';
import { BestiaryStage } from './bestiary_stage';
import { allMonsters, stateOf } from './bestiary_state';
import { Section } from './components';
import type { PanelState } from './use_panel_state';

export function BestiaryTab({ state, t }: { state: PanelState; t: Translate }) {
  const { collection, collected, boss } = state;
  const [picked, setPicked] = useState<Monster | null>(null);

  // Aprendo la scheda si trova l'avversario di oggi, o il primo gia' visto
  const known = (monster: Monster) => stateOf(monster, collection) !== 'unknown';
  const everyone = allMonsters();
  const current =
    picked ??
    (boss.remaining !== null && known(boss.monster) ? boss.monster : everyone.find(known)) ??
    everyone[0];

  return (
    <Section title={t('bestiary.section')}>
      <p className="rq-bestiary-count">
        {t('bestiary.count', { a: collected.defeated, b: collected.seen, n: collected.total })}
      </p>
      <BestiaryStage monster={current} state={stateOf(current, collection)} t={t} />
      <BestiaryGrid collection={collection} current={current} onPick={setPicked} t={t} />
    </Section>
  );
}
