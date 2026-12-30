
import type { StringKey } from './i18n/index';

/**
 * Imprese: i traguardi che restano.
 *
 * Tutto il resto si azzera a mezzanotte — XP del giorno, missioni, boss — e
 * dopo un mese non c'e' niente che dica cosa hai fatto finora. Le imprese
 * invece si accumulano e non si perdono piu'.
 *
 * Si calcolano da uno stato cumulativo, non da una lista di flag: cosi' una
 * versione futura puo' aggiungere traguardi e quelli gia' meritati compaiono
 * subito, senza migrazioni.
 */

export interface Totals {
  /** Card completate da sempre */
  cards: number;
  /** Boss abbattuti da sempre */
  bosses: number;
  /** Serie di colpi piu' lunga di sempre */
  bestCombo: number;
  /** Giorni di fila, record storico */
  bestStreak: number;
  /** Mostri diversi abbattuti */
  monstersDefeated: number;
  /** Giorni in cui si e' ripassato, anche non di fila */
  days: number;
}

export const freshTotals = (): Totals => ({
  cards: 0,
  bosses: 0,
  bestCombo: 0,
  bestStreak: 0,
  monstersDefeated: 0,
  days: 0,
});

export interface Feat {
  id: string;
  /** La frase da mostrare, nel dizionario delle lingue; `{n}` diventa `target` */
  key: StringKey;
  /** Quanto serve per meritarla */
  target: number;
  /** Dove si legge il progresso */
  of: (t: Totals) => number;
}

/**
 * Tutte le imprese, dalla piu' vicina alla piu' lontana dentro ogni gruppo.
 *
 * Un traguardo pubblicato non si sposta: le imprese si ricalcolano dai totali,
 * quindi alzarne uno le toglierebbe a chi le ha gia' prese. Per questo il
 * bestiario va a volumi: con mostri nuovi si aggiunge un volume in fondo.
 */
export const FEATS: readonly Feat[] = [
  { id: 'cards_100', key: 'feat.cards', target: 100, of: (t) => t.cards },
  { id: 'cards_500', key: 'feat.cards', target: 500, of: (t) => t.cards },
  { id: 'cards_1000', key: 'feat.cards', target: 1000, of: (t) => t.cards },
  { id: 'cards_2500', key: 'feat.cards', target: 2500, of: (t) => t.cards },
  { id: 'cards_5000', key: 'feat.cards', target: 5000, of: (t) => t.cards },
  { id: 'cards_10000', key: 'feat.cards', target: 10000, of: (t) => t.cards },
  // I giorni di ripasso contano anche se non sono di fila: sono i traguardi di
  // chi studia tre volte a settimana, che una serie lunga non l'avra' mai.
  { id: 'days_10', key: 'feat.days', target: 10, of: (t) => t.days },
  { id: 'days_50', key: 'feat.days', target: 50, of: (t) => t.days },
  { id: 'days_150', key: 'feat.days', target: 150, of: (t) => t.days },
  { id: 'days_300', key: 'feat.days', target: 300, of: (t) => t.days },
  { id: 'streak_7', key: 'feat.streak', target: 7, of: (t) => t.bestStreak },
  { id: 'streak_14', key: 'feat.streak', target: 14, of: (t) => t.bestStreak },
  { id: 'streak_30', key: 'feat.streak', target: 30, of: (t) => t.bestStreak },
  { id: 'streak_60', key: 'feat.streak', target: 60, of: (t) => t.bestStreak },
  { id: 'streak_100', key: 'feat.streak', target: 100, of: (t) => t.bestStreak },
  { id: 'combo_25', key: 'feat.combo', target: 25, of: (t) => t.bestCombo },
  { id: 'combo_50', key: 'feat.combo', target: 50, of: (t) => t.bestCombo },
  { id: 'combo_100', key: 'feat.combo', target: 100, of: (t) => t.bestCombo },
  { id: 'boss_1', key: 'feat.bossFirst', target: 1, of: (t) => t.bosses },
  { id: 'boss_10', key: 'feat.boss', target: 10, of: (t) => t.bosses },
  { id: 'boss_50', key: 'feat.boss', target: 50, of: (t) => t.bosses },
  { id: 'boss_100', key: 'feat.boss', target: 100, of: (t) => t.bosses },
  { id: 'boss_250', key: 'feat.boss', target: 250, of: (t) => t.bosses },
  { id: 'bestiary_10', key: 'feat.bestiaryPart', target: 10, of: (t) => t.monstersDefeated },
  { id: 'bestiary_all', key: 'feat.bestiaryFirst', target: 26, of: (t) => t.monstersDefeated },
  { id: 'bestiary_36', key: 'feat.bestiaryPart', target: 36, of: (t) => t.monstersDefeated },
  { id: 'bestiary_46', key: 'feat.bestiary', target: 46, of: (t) => t.monstersDefeated },
];

/** Le imprese gia' meritate con questi totali */
export function earnedFeats(totals: Totals): Feat[] {
  return FEATS.filter((f) => f.of(totals) >= f.target);
}

/** Quelle appena cadute passando da un totale all'altro */
export function newlyEarned(before: Totals, after: Totals): Feat[] {
  return FEATS.filter((f) => f.of(before) < f.target && f.of(after) >= f.target);
}

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

export function normalizeTotals(value: unknown): Totals {
  if (!value || typeof value !== 'object') return freshTotals();
  const p = value as Record<string, unknown>;
  const bosses = count(p.bosses);
  const bestStreak = count(p.bestStreak);
  return {
    cards: count(p.cards),
    bosses,
    bestCombo: count(p.bestCombo),
    bestStreak,
    monstersDefeated: count(p.monstersDefeated),
    // Chi aggiorna non ha questo conteggio, ma un boss vale un giorno e la serie
    // migliore pure: si parte dal minimo certo invece che da zero.
    days: Math.max(count(p.days), bosses, bestStreak),
  };
}
