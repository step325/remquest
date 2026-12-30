/** Quello che si ha addosso, letto dal portafoglio una volta sola per schermata. */

import { GEAR_KINDS, type GearKind } from '../lib/goods/index';
import { wornIn } from '../lib/shop';
import type { Wallet } from '../lib/wallet';

/** Reparto -> identificativo; vuoto vuol dire di serie */
export type Gear = Readonly<Record<GearKind, string>>;

export const gearOf = (wallet: Wallet): Gear =>
  Object.fromEntries(GEAR_KINDS.map((kind) => [kind, wornIn(wallet, kind)])) as Gear;
