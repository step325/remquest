/**
 * Il premio delle imprese — logica pura.
 *
 * Di norma un'impresa paga nel momento in cui cade. Ma quando se ne aggiungono
 * di nuove, chi le aveva gia' superate se le trova fatte senza averle mai viste
 * cadere: quelle sono arretrati, e si pagano una volta sola.
 */

import { type Feat, type Totals, earnedFeats, newlyEarned } from './feats';

/**
 * Le tredici imprese che esistevano prima che si tenesse il conto dei premi.
 * Hanno sempre pagato cadendo, quindi non possono essere arretrate.
 */
const ALWAYS_PAID: ReadonlySet<string> = new Set([
  'cards_100', 'cards_1000', 'cards_5000',
  'streak_7', 'streak_30', 'streak_100',
  'combo_50', 'combo_100',
  'boss_1', 'boss_10', 'boss_50',
  'bestiary_10', 'bestiary_all',
]);

export interface FeatSettlement {
  /** Cadute adesso: si annunciano una per una */
  fresh: Feat[];
  /** Gia' superate ma mai pagate: un annuncio solo per tutte */
  backlog: Feat[];
  /** L'elenco da riscrivere; lo stesso di prima se non c'e' niente da aggiungere */
  paid: readonly string[];
}

export function settleFeats(before: Totals, after: Totals, paid: readonly string[]): FeatSettlement {
  const saldata = (f: Feat) => ALWAYS_PAID.has(f.id) || paid.includes(f.id);
  const fresh = newlyEarned(before, after);
  const backlog = earnedFeats(before).filter((f) => !saldata(f));
  const nuove = [...backlog, ...fresh.filter((f) => !saldata(f))].map((f) => f.id);
  return { fresh, backlog, paid: nuove.length > 0 ? [...paid, ...nuove] : paid };
}

export function normalizePaidFeats(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((v): v is string => typeof v === 'string'))];
}
