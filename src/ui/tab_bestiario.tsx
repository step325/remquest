/** Il Bestiario: la creatura scelta in vetrina, e sotto tutte le altre. */

import { useState } from 'react';
import type { Foe } from '../lib/bestiary';
import type { Translate } from '../lib/i18n/index';
import { BestiaryGrid } from './bestiary_grid';
import { BestiaryStage } from './bestiary_stage';
import { allMonsters, cardOf } from './bestiary_state';
import { Section } from './components';
import type { PanelState } from './use_panel_state';

export function BestiaryTab({ state, t }: { state: PanelState; t: Translate }) {
  const { collection, trophies, collected, boss, lang } = state;
  const [picked, setPicked] = useState<Foe | null>(null);

  // Aprendo la scheda si trova l'avversario di oggi, o il primo gia' visto
  const cardFor = (foe: Foe) => cardOf(foe, collection, trophies);
  const known = (foe: Foe) => cardFor(foe).state !== 'unknown';
  const everyone = allMonsters();
  const current =
    picked ??
    (boss.remaining !== null && known(boss.monster) ? boss.monster : everyone.find(known)) ??
    everyone[0];
  const golden = Object.keys(trophies.golden).length;

  return (
    <Section title={t('bestiary.section')}>
      <p className="rq-bestiary-count">
        {t('bestiary.count', { a: collected.defeated, b: collected.seen, n: collected.total })}
        {golden > 0 && ` · ${t('bestiary.goldenCount', { n: golden })}`}
      </p>
      <BestiaryStage card={cardFor(current)} lang={lang} t={t} />
      <BestiaryGrid cardFor={cardFor} current={current} onPick={setPicked} t={t} />
    </Section>
  );
}
