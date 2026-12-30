/**
 * Chi studia nella simulazione: sette persone inventate, abitudini verosimili.
 *
 * Le quote dei pulsanti stanno attorno a una ritenzione dell'88-90%, quella a
 * cui punta uno scheduler di ripetizione spaziata.
 */

export type Button = 'forgot' | 'partial' | 'effort' | 'easy';

export interface Profile {
  name: string;
  /** Card dovute in una giornata tipo */
  cards: number;
  /** Probabilita' di studiare in un giorno qualunque */
  presence: number;
  /** Probabilita' di chiudere la coda prima di averla finita */
  quits: number;
  /** Blocchi da cinque minuti passati a scrivere appunti */
  noteBlocks: number;
  /** Quota di ciascun pulsante; la somma fa uno */
  buttons: Record<Button, number>;
}

const NORMALE = { forgot: 0.12, partial: 0.18, effort: 0.45, easy: 0.25 };

export const PROFILES: readonly Profile[] = [
  { name: 'principiante', cards: 10, presence: 0.85, quits: 0.08, noteBlocks: 1, buttons: { forgot: 0.18, partial: 0.24, effort: 0.4, easy: 0.18 } },
  { name: 'regolare', cards: 30, presence: 0.93, quits: 0.08, noteBlocks: 1, buttons: NORMALE },
  { name: 'intenso', cards: 80, presence: 0.96, quits: 0.1, noteBlocks: 1, buttons: { forgot: 0.1, partial: 0.15, effort: 0.45, easy: 0.3 } },
  { name: 'pre-esame', cards: 200, presence: 0.98, quits: 0.2, noteBlocks: 2, buttons: { forgot: 0.15, partial: 0.22, effort: 0.43, easy: 0.2 } },
  { name: 'saltuario', cards: 30, presence: 3 / 7, quits: 0.2, noteBlocks: 0, buttons: NORMALE },
  { name: 'notturno', cards: 25, presence: 0.88, quits: 0.15, noteBlocks: 10, buttons: NORMALE },
  // Non e' un tipo di studente: controlla che chi non si fida mai di se' non resti indietro
  { name: 'solo Partially', cards: 30, presence: 0.93, quits: 0.08, noteBlocks: 1, buttons: { forgot: 0.12, partial: 0.88, effort: 0, easy: 0 } },
];

/** Generatore con seme (mulberry32): la simulazione deve dare sempre gli stessi numeri */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Le card dovute oggi: dalla meta' al 150% della giornata tipo */
export function dueToday(profile: Profile, random: () => number): number {
  return Math.max(1, Math.round(profile.cards * (0.5 + random())));
}

const SCORE: Record<Button, number> = { forgot: 0, partial: 0.5, effort: 1, easy: 1.5 };

/** Quante card restano in coda quando ci si alza: zero se la giornata e' finita */
export function leftBehind(profile: Profile, due: number, random: () => number): number {
  const quits = random() < profile.quits;
  const share = random();
  return quits ? Math.floor(due * share) : 0;
}

/** Il punteggio che RemNote manderebbe per il pulsante premuto */
export function pressButton(profile: Profile, random: () => number): number {
  let dado = random();
  for (const button of ['forgot', 'partial', 'effort', 'easy'] as const) {
    if (dado < profile.buttons[button]) return SCORE[button];
    dado -= profile.buttons[button];
  }
  return SCORE.effort;
}
