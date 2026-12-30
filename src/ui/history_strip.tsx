/**
 * La striscia degli ultimi trenta giorni.
 *
 * Una colonnina per giornata, alta quanto le card fatte rispetto al giorno piu'
 * pieno. Quelle col boss abbattuto portano la stella in cima: il colore da solo
 * nei quattro verdi del Game Boy non basterebbe. I giorni di riposo sono un
 * punto e basta — si vede che ci sono stati, senza farne un rimprovero.
 */

import { dateOfKey } from '../lib/dates';
import { type History, busiestDay } from '../lib/history';
import type { Lang, Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { CARDS_ART, TROPHY_ART, XP_ART } from './art/ui_goals';
import { SWORD_ART } from './art/ui_arms';
import { TAB_ART } from './art/ui_tabs';
import { Empty } from './components';
import { type DaySlot, lastDays } from './history_days';

/** Altezza massima e minima di una colonnina, in pixel */
const MAX_HEIGHT = 64;
const MIN_HEIGHT = 8;

function Column({ slot, busiest, isToday, say, t }: {
  slot: DaySlot;
  busiest: number;
  isToday: boolean;
  say: (day: string) => string;
  t: Translate;
}) {
  const { record, state } = slot;
  const studied = state === 'done' || state === 'won';
  const height = Math.max(MIN_HEIGHT, Math.round(((record?.cards ?? 0) / busiest) * MAX_HEIGHT));
  const text =
    record && studied
      ? t('history.day', { a: say(slot.day), b: record.cards, n: record.xp }) +
        (record.won ? t('history.dayWon') : '')
      : undefined;

  return (
    // Trenta voci lette una a una sono troppe: si annunciano solo le giornate piene
    <li
      className={`rq-day is-${state}${isToday ? ' is-today' : ''}`}
      title={text ?? (state === 'rest' ? say(slot.day) : undefined)}
      aria-hidden={studied ? undefined : true}
    >
      {state === 'won' && <ArtSprite art={XP_ART} size={12} />}
      <span className="rq-day-bar" style={studied ? { height } : undefined} />
      {text && <span className="rq-sr">{text}</span>}
    </li>
  );
}

export function HistoryStrip({ history, today, lang, t }: {
  history: History;
  today: string;
  lang: Lang;
  t: Translate;
}) {
  const slots = lastDays(history, today);
  const shown = slots.flatMap((slot) => slot.record ?? []);
  const busiest = busiestDay(shown);
  if (busiest === 0) return <Empty art={TAB_ART.cronache}>{t('history.empty')}</Empty>;

  const say = (day: string) =>
    dateOfKey(day).toLocaleDateString(lang, { day: 'numeric', month: 'short' });
  const wins = slots.filter((slot) => slot.state === 'won').length;
  const studied = wins + slots.filter((slot) => slot.state === 'done').length;

  return (
    <div className="rq-history">
      <dl className="rq-history-sums">
        {[
          { art: CARDS_ART, value: studied, label: t('history.sumDays') },
          { art: SWORD_ART, value: wins, label: t('history.sumWins') },
          { art: TROPHY_ART, value: busiest, label: t('history.sumPeak') },
        ].map(({ art, value, label }) => (
          <div key={label}>
            <ArtSprite art={art} size={24} />
            <dd>{value}</dd>
            <dt>{label}</dt>
          </div>
        ))}
      </dl>
      <ul className="rq-days">
        {slots.map((slot) => (
          <Column key={slot.day} slot={slot} busiest={busiest} isToday={slot.day === today} say={say} t={t} />
        ))}
      </ul>
      <div className="rq-days-axis" aria-hidden="true">
        <span>{say(slots[0].day)}</span>
        <span>{t('history.today')}</span>
      </div>
      <div className="rq-days-key" aria-hidden="true">
        <span className="is-won">{t('history.wins')}</span>
        <span className="is-done">{t('history.studied')}</span>
        <span className="is-rest">{t('history.rest')}</span>
      </div>
    </div>
  );
}
