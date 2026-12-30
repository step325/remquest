/**
 * I boss di stagione: sei, e tornano tutti gli anni.
 *
 * Non c'e' mai un'ultima occasione: chi ne manca uno sa quando ripassa. Per
 * questo le finestre sono date fisse e scritte in chiaro, senza conti alla
 * rovescia.
 */

import type { SeasonFoe } from './bestiary';

export interface SeasonWindow {
  /** Primo e ultimo giorno, compresi: MM-GG */
  from: string;
  to: string;
}

/**
 * Le finestre, nell'ordine di SEASON_ART (src/ui/art/monsters_season.ts).
 *
 * La posizione e' l'identificativo salvato fra i trofei: si aggiunge in fondo.
 */
export const SEASONS: readonly SeasonWindow[] = [
  { from: '10-15', to: '11-05' }, // Re Zucca
  { from: '12-10', to: '01-06' }, // Gigante del gelo
  { from: '02-01', to: '02-28' }, // Arlecchino di carnevale
  { from: '03-20', to: '04-20' }, // Lepre di primavera
  { from: '07-15', to: '08-20' }, // Scarabeo del solleone
  { from: '09-10', to: '10-05' }, // Spaventapasseri della vendemmia
];

/** La finestra comprende quel giorno (MM-GG)? Quella del gelo scavalca l'anno. */
function covers({ from, to }: SeasonWindow, date: string): boolean {
  return from <= to ? date >= from && date <= to : date >= from || date <= to;
}

/** Il boss che puo' uscire in quel giorno, o null fuori stagione */
export function seasonOn(dayKey: string): SeasonFoe | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) return null;
  const index = SEASONS.findIndex((window) => covers(window, dayKey.slice(5)));
  return index < 0 ? null : { tier: 'season', index };
}

export const allSeasons = (): SeasonFoe[] =>
  SEASONS.map((_, index) => ({ tier: 'season', index }));
