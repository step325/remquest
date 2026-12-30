/** Gli esami in arrivo, col conto alla rovescia su un foglietto di calendario. */

import { type Exam, countdownLabel } from '../lib/exams';
import type { Translate } from '../lib/i18n/index';
import type { ExamsState } from '../lib/storage';
import { NOTES_ART } from './art/ui_arms';
import { Empty } from './components';

/** Quanti se ne mostrano: oltre, sono troppo lontani per servire oggi */
const SHOWN = 5;

/** Giorni sotto i quali un esame si fa notare */
const NEAR = 7;

/** Perche' la lista e' vuota: "non ne hai" e "non sono riuscito a leggerli" sono cose diverse */
function emptyMessage(t: Translate, state: ExamsState): string {
  if (state.error) return t('exams.error', { n: state.error });
  const detail = state.detail ? ` [${state.detail}]` : '';
  if (state.decksScanned === 0) return t('exams.noDecks', { n: detail });
  return t('exams.noDates', { a: state.decksScanned, b: detail });
}

function ExamRow({ exam, t }: { exam: Exam; t: Translate }) {
  const near = exam.daysLeft !== null && exam.daysLeft <= NEAR;
  return (
    <li className={`rq-exam${near ? ' is-urgent' : ''}`}>
      <span className="rq-exam-leaf" aria-hidden="true">
        {exam.daysLeft ?? '?'}
      </span>
      <div className="rq-exam-body">
        <span className="rq-exam-name" title={exam.name}>
          {exam.name}
        </span>
        <span className="rq-exam-date">
          <strong>{countdownLabel(t, exam.daysLeft)}</strong> · {exam.dateText}
        </span>
      </div>
    </li>
  );
}

export function ExamList({ state, t }: { state: ExamsState; t: Translate }) {
  if (state.exams.length === 0) return <Empty art={NOTES_ART}>{emptyMessage(t, state)}</Empty>;
  return (
    <ul className="rq-exams">
      {state.exams.slice(0, SHOWN).map((exam, i) => (
        <ExamRow key={`${exam.name}-${i}`} exam={exam} t={t} />
      ))}
    </ul>
  );
}
