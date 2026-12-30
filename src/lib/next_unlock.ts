/**
 * Quale articolo proporre come prossimo traguardo — logica pura.
 *
 * Senza, il negozio dice quanto hai ma mai quanto ti manca, e le monete restano
 * un numero che sale invece di un obiettivo.
 */

import type { Item, ItemKind } from './shop';
import type { Wallet } from './wallet';

export interface NextUnlock {
  item: Item;
  /** Monete che mancano; zero se ci si puo' gia' permettere l'articolo */
  missing: number;
  /** Quanto si e' vicini, da 0 a 100 */
  percent: number;
}

/** A pari diritto, prima quello che si vede di piu' mentre si studia */
const BY_IMPACT: readonly ItemKind[] = [
  'companion', 'theme', 'scene', 'strike', 'frame', 'chest', 'decor', 'music', 'hat', 'sound',
];

/** Cambiano tutto quello che si vede, e costano di conseguenza */
const isBig = ({ kind }: Item) => kind === 'theme' || kind === 'companion';

/** Quante cose piccole si prendono prima che tocchi a una grande */
const SMALL_PER_BIG = 3;

/**
 * Fra cosa si sceglie.
 *
 * Il piu' economico in assoluto sarebbe sempre un ninnolo: finiti i primi, il
 * traguardo diventa un tema o un compagno. Dipende solo da cio' che si
 * possiede, cosi' non cambia idea mentre si mettono da parte le monete.
 */
function candidates(catalog: readonly Item[], owned: ReadonlySet<string>): readonly Item[] {
  const mine = catalog.filter((i) => owned.has(i.id));
  const hasPet = mine.some((i) => i.kind === 'companion');
  // Un cappello senza nessuno a cui metterlo non e' un traguardo
  const left = catalog.filter(
    (i) => i.kind !== 'token' && !owned.has(i.id) && (i.kind !== 'hat' || hasPet)
  );
  const big = mine.filter(isBig).length;
  const bigTurn = mine.length - big >= SMALL_PER_BIG * (big + 1);
  const bigLeft = left.filter(isBig);
  return bigTurn && bigLeft.length > 0 ? bigLeft : left;
}

/**
 * Il prezzo e' il primo che ancora non ci si puo' permettere, o il piu' alto se
 * ci si puo' permettere tutto. Fra gli articoli a quel prezzo vince il reparto
 * di cui si ha meno: cosi' in poche settimane si passa davanti a tutti.
 */
function choose(catalog: readonly Item[], wallet: Wallet): Item | undefined {
  const owned = new Set(wallet.owned);
  const pool = candidates(catalog, owned);
  if (pool.length === 0) return catalog.find((i) => i.kind === 'token');

  const ahead = pool.map((i) => i.price).filter((p) => p > wallet.coins);
  const price = ahead.length > 0 ? Math.min(...ahead) : Math.max(...pool.map((i) => i.price));
  const have = (kind: ItemKind) => catalog.filter((i) => i.kind === kind && owned.has(i.id)).length;
  return pool
    .filter((i) => i.price === price)
    .sort(
      (a, b) =>
        have(a.kind) - have(b.kind) || BY_IMPACT.indexOf(a.kind) - BY_IMPACT.indexOf(b.kind)
    )[0];
}

/** Il prossimo sblocco; niente solo se il catalogo e' vuoto */
export function nextGoal(catalog: readonly Item[], wallet: Wallet): NextUnlock | null {
  const item = choose(catalog, wallet);
  if (!item) return null;
  return {
    item,
    missing: Math.max(0, item.price - wallet.coins),
    percent: Math.min(100, Math.round((wallet.coins / item.price) * 100)),
  };
}
