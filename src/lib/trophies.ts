/**
 * I trofei: quante volte e' caduto ciascuno, chi d'oro, quali di stagione —
 * logica pura.
 *
 * Vivono fuori da `rq_collection` apposta: un dispositivo fermo alla 0.3.1
 * riscrive quella chiave coi soli campi che conosce, e i trofei sparirebbero.
 * Fuori restano anche i boss di stagione, che nei 46 non contano.
 */

import { type Foe, type Monster, type SeasonFoe, TIERS, TIER_BOSS, isGolden, isSeasonal, monstersOf } from './bestiary';
import { type Collection, monsterId } from './collection';
import { allSeasons } from './seasons';

export interface Trophies {
  /** Id -> sconfitte contate da quando esistono i trofei */
  defeats: Readonly<Record<string, number>>;
  /** Id -> giorno della prima vittoria, se e' stata vista cadere */
  days: Readonly<Record<string, string>>;
  /** Id -> giorno in cui e' caduta per la prima volta la versione d'oro */
  golden: Readonly<Record<string, string>>;
  /** Id dei boss di stagione incontrati; gli altri stanno nel bestiario */
  met: readonly string[];
}

export const freshTrophies = (): Trophies => ({ defeats: {}, days: {}, golden: {}, met: [] });

const including = (list: readonly string[], id: string): readonly string[] =>
  list.includes(id) ? list : [...list, id];

/**
 * Quante volte e' caduto.
 *
 * Chi e' gia' fra gli abbattuti del bestiario vale almeno uno: cosi' chi
 * aggiorna non riparte da zero, e si contano anche le vittorie di un dispositivo
 * rimasto indietro, senza nessuna migrazione da scrivere.
 */
export function defeatsOf(trophies: Trophies, collection: Collection, foe: Foe): number {
  const id = monsterId(foe);
  return Math.max(trophies.defeats[id] ?? 0, collection.defeated.includes(id) ? 1 : 0);
}

export const hasGolden = (trophies: Trophies, foe: Foe): boolean =>
  monsterId(foe) in trophies.golden;

/** Segna un boss di stagione come incontrato; senza novita' torna lo stesso oggetto */
export function withMet(trophies: Trophies, foe: SeasonFoe): Trophies {
  const met = including(trophies.met, monsterId(foe));
  return met === trophies.met ? trophies : { ...trophies, met };
}

/** Aggiunge la data solo se manca: conta la prima volta */
const dated = (days: Readonly<Record<string, string>>, id: string, day: string) =>
  id in days ? days : { ...days, [id]: day };

/**
 * Una sconfitta in piu'. `before` e' il bestiario com'era prima di questa caduta.
 *
 * La data si segna solo alla prima vittoria vera: di quelle gia' nel bestiario
 * non si sa quando sono state, e scriverci oggi sarebbe falso.
 */
export function withDefeat(trophies: Trophies, before: Collection, foe: Foe, day: string): Trophies {
  const id = monsterId(foe);
  const already = defeatsOf(trophies, before, foe);
  return {
    defeats: { ...trophies.defeats, [id]: already + 1 },
    days: already === 0 ? dated(trophies.days, id, day) : trophies.days,
    golden: isGolden(foe) ? dated(trophies.golden, id, day) : trophies.golden,
    met: isSeasonal(foe) ? including(trophies.met, id) : trophies.met,
  };
}

export interface Trophy<F extends Foe = Foe> {
  id: string;
  foe: F;
  /** Giorno della prima vittoria, YYYY-MM-DD, se si sa */
  day?: string;
}

/** I trofei conquistati, l'ultimo per primo */
export interface TrophiesWon {
  bosses: Trophy<Monster>[];
  /** Con `golden: true`: la figura d'oro esce da sola da `monsterArt` */
  golden: Trophy<Monster>[];
  seasons: Trophy<SeasonFoe>[];
}

/** Quelli che si possono appendere: per il Rifugio, ma vale per chiunque li mostri */
export function trophiesWon(trophies: Trophies, collection: Collection): TrophiesWon {
  /** Nell'ordine in cui sono stati segnati, scartando gli id di altre versioni */
  const pick = <F extends Foe>(ids: string[], known: F[], days: Trophies['days']): Trophy<F>[] =>
    ids
      .flatMap((id) => {
        const foe = known.find((k) => monsterId(k) === id);
        return foe ? [{ id, foe, day: days[id] }] : [];
      })
      .reverse();

  return {
    bosses: pick(collection.defeated, monstersOf(TIER_BOSS), trophies.days),
    golden: pick(Object.keys(trophies.golden), TIERS.flatMap(monstersOf), trophies.golden).map(
      (won) => ({ ...won, foe: { ...won.foe, golden: true } })
    ),
    seasons: pick(Object.keys(trophies.defeats), allSeasons(), trophies.days),
  };
}

const ids = (value: unknown): string[] =>
  Array.isArray(value) ? [...new Set(value.filter((v): v is string => typeof v === 'string'))] : [];

/** Le voci di un dizionario che passano l'esame */
function entries<T>(value: unknown, valid: (v: unknown) => v is T): Record<string, T> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((e): e is [string, T] => valid(e[1])));
}

const isCount = (v: unknown): v is number => Number.isInteger(v) && (v as number) > 0;
const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** Gli id sconosciuti restano: li ha scritti una versione piu' nuova di questa */
export function normalizeTrophies(value: unknown): Trophies {
  if (!value || typeof value !== 'object') return freshTrophies();
  const p = value as Record<string, unknown>;
  return {
    defeats: entries(p.defeats, isCount),
    days: entries(p.days, isDay),
    golden: entries(p.golden, isDay),
    met: ids(p.met),
  };
}
