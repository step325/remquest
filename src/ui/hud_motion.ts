/** Regole di movimento della scena: chi vola, dove schizzano i frammenti. */

import type { CSSProperties } from 'react';
import { TIER_BOSS, TIER_COMMON, TIER_UNCOMMON, type Foe } from '../lib/bestiary';
import { monsterId } from '../lib/collection';

/** Chi non tocca terra. Un mostro nuovo che vola si aggiunge qui. */
const FLOATING_MONSTERS: ReadonlySet<string> = new Set([
  `${TIER_COMMON}:1`, // pipistrello
  `${TIER_COMMON}:9`, // fuoco fatuo
  `${TIER_COMMON}:16`, // calabrone
  `${TIER_COMMON}:17`, // teschio maledetto
  `${TIER_UNCOMMON}:3`, // fantasma
  `${TIER_UNCOMMON}:8`, // occhio
  `${TIER_UNCOMMON}:11`, // arpia
  `${TIER_BOSS}:7`, // fenice oscura
  `${TIER_BOSS}:10`, // mietitore
]);

const FLOATING_PETS: ReadonlySet<string> = new Set(['pet:tome', 'pet:ghostling', 'pet:phoenix']);

export const monsterFloats = (m: Foe): boolean => FLOATING_MONSTERS.has(monsterId(m));

export const petFloats = (id: string): boolean => FLOATING_PETS.has(id);

/** Le variabili che i fotogrammi in CSS leggono da ogni singolo pezzo */
export interface FlightStyle extends CSSProperties {
  '--dx': string;
  '--dy': string;
  '--spin': string;
}

/** Un volo: di quanto si sposta all'apice, e quanto gira */
export const flight = ([dx, dy, spin]: readonly [number, number, number]): FlightStyle => ({
  '--dx': `${dx}px`,
  '--dy': `${dy}px`,
  '--spin': `${spin}deg`,
});

/*
 * Traiettorie scritte e non estratte a sorte: un ventaglio casuale ogni tanto
 * esce storto, e due render dello stesso colpo devono dare lo stesso disegno.
 * I primi cinque sono il colpo normale, tutti insieme il critico.
 */
export const SHARD_FLIGHTS = [
  [-30, -26, -200],
  [24, -34, 160],
  [38, -10, 240],
  [-22, 8, -140],
  [10, -44, 90],
  [-44, -12, -260],
  [44, -28, 300],
  [-12, -52, 180],
  [30, 12, 200],
] as const;

export const HIT_SHARDS = 5;

export const COIN_FLIGHTS = [
  [-34, -30, -180],
  [-16, -44, 180],
  [8, -48, -180],
  [26, -38, 180],
  [40, -22, -180],
  [-44, -14, 180],
] as const;
