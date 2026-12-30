/**
 * L'incontro di oggi: il mostro del bestiario, la sua versione d'oro o un boss
 * di stagione — logica pura.
 *
 * Sta sopra `monsterForDay` invece che dentro: chi esce nelle giornate normali
 * non deve cambiare per colpa delle novita'.
 */

import { type Foe, monsterForDay, roll } from './bestiary';
import { seasonOn } from './seasons';

/** Una giornata d'oro ogni quaranta circa: otto o dieci in un anno di studio */
export const GOLDEN_CHANCE = 1 / 40;

/**
 * Quante giornate della sua finestra tocca al boss di stagione.
 *
 * Le finestre durano da tre a cinque settimane: con una su sei chi studia quasi
 * ogni giorno lo incontra tre o quattro volte, senza che sia mai garantito.
 */
export const SEASON_CHANCE = 1 / 6;

/*
 * I due semi non sono un caso. Le date sono uguali per tutti, e con un seme
 * qualunque capitavano anni da quattro giornate d'oro e stagioni da una sola
 * comparsa. Questi, fra quattromila provati, distribuiscono meglio i prossimi
 * dieci anni: da otto a undici dorati l'anno, almeno tre comparse a stagione.
 * Cambiarli sposta gli incontri di tutti.
 */
const GOLDEN_SEED = 'golden3169';
const SEASON_SEED = 'season3738';

export const isGoldenDay = (dayKey: string): boolean =>
  roll(`${dayKey}:${GOLDEN_SEED}`) < GOLDEN_CHANCE;

/**
 * Chi si affronta oggi, novita' comprese.
 *
 * L'oro vince sulla stagione: i boss di stagione non hanno una versione dorata,
 * e lasciarli passare davanti toglierebbe giornate d'oro a meta' dell'anno.
 */
export function encounterForDay(dayKey: string, cardsPlanned: number, average = 0): Foe {
  const monster = monsterForDay(dayKey, cardsPlanned, average);
  if (isGoldenDay(dayKey)) return { ...monster, golden: true };
  const season = seasonOn(dayKey);
  return season && roll(`${dayKey}:${SEASON_SEED}`) < SEASON_CHANCE ? season : monster;
}
