/** Lettura degli esami: i deck con una data d'esame impostata. */

import { BuiltInPowerupCodes, type RNPlugin } from '@remnote/plugin-sdk';
import type { RemObject } from '@remnote/plugin-sdk/dist/name_spaces/rem';
import { type Exam, parseExamDate, daysUntil, upcomingExams } from './exams';
import { findDecks } from './decks';
import { dateOfKey } from './dates';
import { liveDay } from './state';
import { mapLimit, singleFlight } from './async';
import { type Lang, translator } from './i18n/index';
import { KEY_EXAMS, type ExamsState, readDay, readDayStart, readLang } from './storage';

const EXAM_DATE_SLOT = 'ExamSchedulerDate';

/** Chiamate a RemNote in corso nello stesso momento */
const PARALLEL_CALLS = 8;

/** Legge la data d'esame di un deck, se ce l'ha */
async function examOf(plugin: RNPlugin, rem: RemObject, now: Date, lang: Lang): Promise<Exam | null> {
  let dateText = '';
  try {
    const raw = await rem.getPowerupProperty(BuiltInPowerupCodes.Deck, EXAM_DATE_SLOT);
    dateText = typeof raw === 'string' ? raw.trim() : '';
  } catch {
    return null;
  }
  if (!dateText) return null;

  const parsed = parseExamDate(dateText);
  const name = rem.text ? await plugin.richText.toString(rem.text) : '';

  return {
    name: name.trim() || translator(lang)('exams.unnamed'),
    // RemNote salva un timestamp UTC: all'utente si mostra la data locale
    dateText: parsed ? parsed.toLocaleDateString(lang) : dateText,
    daysLeft: parsed ? daysUntil(parsed, now) : null,
  };
}

export async function readExams(plugin: RNPlugin): Promise<ExamsState> {
  const { decks, remsSearched } = await findDecks(plugin);

  // Il conto alla rovescia segue la giornata di studio, come fa RemNote
  const today = liveDay(await readDay(plugin), await readDayStart(plugin)).dayKey;
  const now = dateOfKey(today);
  const lang = await readLang(plugin);
  const letti = await mapLimit(decks, PARALLEL_CALLS, (deck) => examOf(plugin, deck, now, lang));
  const exams = letti.filter((exam): exam is Exam => exam !== null);

  return {
    exams: upcomingExams(exams),
    decksScanned: decks.length,
    detail: translator(lang)('exams.searched', { n: remsSearched }),
  };
}

/**
 * Rilegge gli esami e li mette dove il pannello puo' vederli.
 *
 * Uscita dalla coda, intervallo e comando a mano possono coincidere: chi arriva
 * a scansione in corso aspetta quella invece di lanciarne un'altra.
 */
export const refreshExams = singleFlight(async (plugin: RNPlugin): Promise<ExamsState> => {
  let state: ExamsState;
  try {
    state = await readExams(plugin);
  } catch (err) {
    // Senza questo il pannello mostrerebbe "nessun esame" anche quando la
    // lettura e' fallita, che sono due cose molto diverse da capire.
    state = {
      exams: [],
      decksScanned: 0,
      error: err instanceof Error ? err.message : String(err),
    };
  }
  await plugin.storage.setLocal(KEY_EXAMS, state);
  return state;
});
