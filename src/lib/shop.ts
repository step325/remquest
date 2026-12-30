/**
 * Il negozio — catalogo e regole d'acquisto, logica pura.
 *
 * Sta nel pannello e non nella coda: davanti alle flashcard si sta studiando, e
 * mettere li' una vetrina significa dare un motivo per smettere.
 *
 * Niente potenziamenti: vedi la nota in src/lib/wallet.ts. Si vendono cose che
 * cambiano l'aspetto o che tolgono un fastidio, non che gonfiano i numeri.
 */

import { MAX_STREAK_TOKENS } from './gamification';
import type { StringKey } from './i18n/index';
import { DECOR, GEAR, GEAR_KINDS, type GearKind, PETS, type Slot, type Spot } from './goods/index';
import { type NextUnlock, nextGoal } from './next_unlock';
import { type Rarity, THEME_RARITY } from './theme_catalog';
import { themeClassById } from './themes';
import { type Wallet, freshWallet } from './wallet';

/**
 * Cosa fa un articolo quando lo compri.
 * `token` si consuma subito e si puo' ricomprare; tutto il resto si possiede e
 * poi si indossa, o si mette nel Rifugio (`decor`).
 */
export type ItemKind = 'theme' | 'companion' | 'token' | 'decor' | GearKind;

export interface Item {
  id: string;
  kind: ItemKind;
  price: number;
  /** Solo per gli arredi: in che punto della stanza va */
  spot?: Spot;
}

/** Il posto che l'articolo occupa; niente per quello che si consuma */
export function slotOf({ kind, spot }: Pick<Item, 'kind' | 'spot'>): Slot | null {
  if (kind === 'token') return null;
  if (kind === 'decor') return spot ? `decor:${spot}` : null;
  return kind;
}

/**
 * Le frasi di un articolo stanno nel dizionario, non qui: `item.<id>` per il
 * nome e `item.<id>.desc` per la riga sotto. Il catalogo tiene solo quello che
 * non cambia da una lingua all'altra — che cos'e' e quanto costa.
 */
export const itemNameKey = (id: string) => `item.${id}` as StringKey;
export const itemDescKey = (id: string) => `item.${id}.desc` as StringKey;

/**
 * Quanto costa ogni rarita': l'unico posto dove si decidono i prezzi.
 *
 * Il regolare mette insieme circa ventisette monete per giorno di studio, quindi
 * si va da sei giorni a due settimane. Un prezzo pubblicato puo' solo scendere:
 * c'e' chi sta mettendo da parte le monete.
 */
export const PRICE_BY_RARITY: Record<Rarity, number> = {
  common: 150,
  rare: 200,
  epic: 250,
  legendary: 350,
};

/** I compagni stanno accanto a te nell'HUD e non fanno nient'altro */
const COMPANION_RARITY: Record<string, Rarity> = {
  'pet:tome': 'common',
  'pet:ghostling': 'common',
  'pet:slime': 'common',
  'pet:cat': 'rare',
  'pet:owl': 'rare',
  'pet:golem': 'rare',
  'pet:fire': 'rare',
  'pet:dragonling': 'epic',
  ...PETS,
};

/**
 * Il gettone e' l'unica merce con un'utilita' vera, e resta caro: uno ogni sette
 * giorni arriva gratis, comprarlo e' per chi ne ha bisogno adesso.
 */
const TOKEN_PRICE = 350;

/**
 * Le cose piccole costano meno di qualunque tema: un tema cambia tutto quello
 * che si vede, un cappello no. Pero' nemmeno la piu' economica si compra il
 * primo giorno: una giornata perfetta paga trentacinque monete.
 */
export const SMALL_PRICE: Record<Rarity, number> = { common: 50, rare: 70, epic: 100, legendary: 140 };
const FULL_PRICE: ReadonlySet<ItemKind> = new Set<ItemKind>(['theme', 'companion']);

const priceOf = (kind: ItemKind, rarity: Rarity): number =>
  (FULL_PRICE.has(kind) ? PRICE_BY_RARITY : SMALL_PRICE)[rarity];

/** Gli articoli di uno scaffale, dal piu' comune al piu' raro */
function shelf(kind: ItemKind, rarities: Record<string, Rarity>): Item[] {
  return Object.entries(rarities)
    .map(([id, rarity]) => ({ id, kind, price: priceOf(kind, rarity) }))
    .sort((a, b) => a.price - b.price);
}

export const CATALOG: readonly Item[] = [
  ...shelf('theme', THEME_RARITY),
  ...shelf('companion', COMPANION_RARITY),
  ...GEAR_KINDS.flatMap((kind) => shelf(kind, GEAR[kind])),
  ...Object.entries(DECOR)
    .map(([id, { rarity, spot }]): Item => ({ id, kind: 'decor', spot, price: priceOf('decor', rarity) }))
    .sort((a, b) => a.price - b.price),
  { id: 'token', kind: 'token', price: TOKEN_PRICE },
];

/** Quanto e' raro un articolo; niente per il gettone, che si consuma e basta */
const RARITY_OF: Readonly<Record<string, Rarity>> = {
  ...THEME_RARITY,
  ...COMPANION_RARITY,
  ...Object.assign({}, ...Object.values(GEAR)),
  ...Object.fromEntries(Object.entries(DECOR).map(([id, { rarity }]) => [id, rarity])),
};

export const itemRarity = (id: string): Rarity | null => RARITY_OF[id] ?? null;

export const itemById = (id: string): Item | undefined => CATALOG.find((i) => i.id === id);

/** Perche' un articolo non si puo' comprare adesso */
export type Refusal = 'sconosciuto' | 'monete' | 'gia-posseduto' | 'gettoni-al-massimo';

export interface Purchase {
  wallet: Wallet;
  /** Gettoni da aggiungere alla serie: solo l'articolo consumabile ne produce */
  tokens: number;
}

/**
 * Compra un articolo.
 *
 * Restituisce il motivo del rifiuto invece di un semplice `null`: chi chiama
 * deve poter dire *perche'* non si puo', altrimenti il pulsante che non fa
 * niente sembra rotto.
 */
export function buy(
  wallet: Wallet,
  itemId: string,
  currentTokens: number
): Purchase | { refused: Refusal } {
  const item = itemById(itemId);
  if (!item) return { refused: 'sconosciuto' };

  const consumabile = item.kind === 'token';
  if (!consumabile && wallet.owned.includes(item.id)) return { refused: 'gia-posseduto' };
  if (consumabile && currentTokens >= MAX_STREAK_TOKENS) {
    return { refused: 'gettoni-al-massimo' };
  }
  if (wallet.coins < item.price) return { refused: 'monete' };

  const speso = { ...wallet, coins: wallet.coins - item.price };
  if (consumabile) return { wallet: speso, tokens: 1 };

  // Comprato e gia' indossato: costringere a un secondo clic per metterselo
  // sarebbe un passaggio in piu' senza nessuna decisione dentro.
  const owned = [...speso.owned, item.id];
  return { wallet: wear({ ...speso, owned }, item), tokens: 0 };
}

/** Indossa qualcosa che si possiede gia'; l'identificativo vuoto torna al normale */
export function wear(wallet: Wallet, item: Pick<Item, 'id' | 'kind' | 'spot'>): Wallet {
  const slot = slotOf(item);
  if (slot === null || (item.id !== '' && !wallet.owned.includes(item.id))) return wallet;
  if (slot === 'theme' || slot === 'companion') return { ...wallet, [slot]: item.id };
  const { [slot]: _tolto, ...altri } = wallet.worn;
  return { ...wallet, worn: item.id === '' ? altri : { ...altri, [slot]: item.id } };
}

/** Cosa si indossa in quel posto; vuoto vuol dire com'era di serie */
export function wornIn(wallet: Wallet, slot: Slot): string {
  if (slot === 'theme' || slot === 'companion') return wallet[slot];
  return wallet.worn[slot] ?? '';
}

/** Il prossimo sblocco: come si sceglie sta scritto in next_unlock.ts */
export const nextUnlock = (wallet: Wallet): NextUnlock | null => nextGoal(CATALOG, wallet);

/**
 * La classe del tema indossato, da mettere accanto a `px`.
 *
 * La traduzione da identificativo (`theme:gameboy`) a classe (`theme-gameboy`)
 * sta in themes.ts: l'anteprima della vetrina passa di li' senza portafoglio,
 * e due copie della stessa regola prima o poi divergono.
 */
export function themeClass(wallet: Wallet): string {
  return themeClassById(wallet.theme);
}


export { type NextUnlock, freshWallet };
