/** Le Cronache: l'ultimo mese e i traguardi che restano. */

import { FEATS, earnedFeats } from '../lib/feats';
import type { Translate } from '../lib/i18n/index';
import { Section } from './components';
import { featFamilies } from './feat_families';
import { HistoryStrip } from './history_strip';
import { FeatShelf } from './medal';
import type { PanelState } from './use_panel_state';

export function ChronicleTab({ state, t }: { state: PanelState; t: Translate }) {
  const { history, today, totals, lang } = state;
  return (
    <>
      <Section title={t('history.section')}>
        <HistoryStrip history={history} today={today} lang={lang} t={t} />
      </Section>
      <Section
        title={t('feats.section')}
        aside={t('feats.count', { a: earnedFeats(totals).length, b: FEATS.length })}
      >
        {featFamilies().map((family) => (
          <FeatShelf key={family.id} family={family} totals={totals} lang={lang} t={t} />
        ))}
      </Section>
    </>
  );
}
