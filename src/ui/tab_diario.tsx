/** Il Diario: com'e' messa la giornata, dal boss in giu'. */

import { usualCardsFor } from '../lib/history';
import type { Translate } from '../lib/i18n/index';
import { missionsForDay } from '../lib/missions';
import { BossCard } from './boss_card';
import { Section } from './components';
import { ExamList } from './exam_list';
import { gearOf } from './gear';
import { MissionList } from './mission_list';
import { NextUnlock } from './shop_panel';
import { StatStrip, Tokens } from './stat_strip';
import type { PanelState } from './use_panel_state';

export function JournalTab({ state, t }: { state: PanelState; t: Translate }) {
  const { day, today, streak, boss, exams, wallet, history, lang } = state;
  const { chest } = gearOf(wallet);
  const missions = missionsForDay(today, usualCardsFor(day, history));
  const done = missions.filter((m) => m.progress(day) >= m.target).length;

  return (
    <>
      <Section title={t('boss.section')}>
        <BossCard boss={boss} chest={chest} lang={lang} t={t} />
      </Section>

      <StatStrip day={day} streak={streak} lang={lang} t={t} />

      <Section
        title={t('missions.section')}
        aside={t('missions.count', { a: done, b: missions.length })}
      >
        <MissionList missions={missions} day={day} chest={chest} t={t} />
      </Section>

      <Section title={t('exams.section')}>
        <ExamList state={exams} t={t} />
      </Section>

      {streak.tokens > 0 && <Tokens count={streak.tokens} t={t} />}
      <NextUnlock wallet={wallet} t={t} />
    </>
  );
}
