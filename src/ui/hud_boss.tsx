/** Il mostro: respira, incassa, si para, cade e lascia lo scrigno. */

import { type Foe, isGolden } from '../lib/bestiary';
import { ArtSprite } from './art/art_sprite';
import type { Art } from './art/art';
import { POOF_FRAMES, RAGE_ART, SWEAT_ART } from './art/fx';
import { COIN_ART } from './art/coin';
import { monsterArt } from './art/monsters';
import { type ChestArt, chestArt } from './art/goods_chests';
import { SPARK_ART } from './art/props';
import { GoldenGlints } from './golden_glints';
import { Frames, StrikeEffects, type StrikeKind } from './hud_effects';
import { COIN_FLIGHTS, flight, monsterFloats } from './hud_motion';

/** Chi c'e' quando ancora non si sa chi si affronta: la melma di sempre */
const FALLBACK: Foe = { tier: 'common', index: 0 };

/** Il lampo e' la sagoma del mostro sopra il mostro: si accende solo l'opacita' */
function Body({ art, size, flash }: { art: Art; size: number; flash: boolean }) {
  return (
    <>
      <ArtSprite className="rq-figure-boss" art={art} size={size} />
      {flash && (
        <span className="rq-flash rq-over" aria-hidden="true">
          <ArtSprite art={art} tint="var(--rq-flash)" />
        </span>
      )}
    </>
  );
}

function Coins() {
  return (
    <>
      {COIN_FLIGHTS.map((path, i) => (
        <span key={i} className="rq-coin" style={flight(path)} aria-hidden="true">
          <ArtSprite art={COIN_ART} size={16} />
        </span>
      ))}
    </>
  );
}

/** Crollo, scoppio, scrigno che cade e si apre: una sola messa in scena */
function Fall({ art, chest, size, rehearsal }: {
  art: Art;
  chest: ChestArt;
  size: number;
  rehearsal: boolean;
}) {
  return (
    <span className={`rq-boss rq-fall${rehearsal ? ' is-rehearsal' : ''}`}>
      <span className="rq-fall-body">
        <Body art={art} size={size} flash />
      </span>
      <ArtSprite className="rq-fall-burst rq-over" art={SPARK_ART} />
      <Frames arts={POOF_FRAMES} className="rq-poof" />
      <span className="rq-loot rq-over">
        <span className="rq-loot-glow" />
        <ArtSprite className="rq-loot-closed rq-over" art={chest.closed} />
        <ArtSprite className="rq-loot-open rq-over" art={chest.open} />
        <Coins />
      </span>
    </span>
  );
}

/** Lo scrigno gia' aperto: i colpi in piu' della giornata lo fanno tintinnare */
function Chest({ hitSeq, chest, size }: { hitSeq: number; chest: ChestArt; size: number }) {
  return (
    <span key={hitSeq} className={`rq-boss rq-chest${hitSeq > 0 ? ' is-bumped' : ''}`}>
      <span className="rq-loot-glow" />
      <ArtSprite className="rq-figure-boss" art={chest.open} size={size} />
      {hitSeq > 0 && <Coins />}
    </span>
  );
}

/**
 * Il boss. `hitSeq` cambia a ogni card completata: e' quello che fa scattare
 * la reazione, non un timer interno.
 */
export function BossFigure({
  hitSeq,
  defeated,
  monster = FALLBACK,
  scale = 3,
  strike = 'hit',
  falling = false,
  enraged = false,
  wounded = false,
  chest = '',
  strikeStyle = '',
}: {
  hitSeq: number;
  defeated: boolean;
  /** Chi si affronta oggi; senza, resta la melma di sempre */
  monster?: Foe;
  /** Lato in multipli di 16 px */
  scale?: number;
  /** Com'e' andata l'ultima card */
  strike?: StrikeKind;
  /** Sta cadendo proprio adesso: senza, un boss a terra e' solo lo scrigno */
  falling?: boolean;
  /** Ha appena perso meta' della vita */
  enraged?: boolean;
  /** Sotto la meta': ansima e suda */
  wounded?: boolean;
  /** Scrigno e stile di colpo comprati; vuoti, quelli di sempre */
  chest?: string;
  strikeStyle?: string;
}) {
  const size = scale * 16;
  const figure = monsterArt(monster);

  if (falling) return <Fall art={figure} chest={chestArt(chest)} size={size} rehearsal={!defeated} />;
  if (defeated) return <Chest hitSeq={hitSeq} chest={chestArt(chest)} size={size} />;

  const state = [
    'rq-boss',
    monsterFloats(monster) ? 'is-floating' : '',
    wounded ? 'is-wounded' : '',
    enraged ? 'is-enraged' : '',
  ];
  return (
    <span className={state.filter(Boolean).join(' ')}>
      <span className="rq-shadow" />
      {enraged && <ArtSprite className="rq-rage rq-over" art={RAGE_ART} />}
      <span className="rq-boss-roar">
        <span className="rq-boss-idle">
          {/* La key rimonta il nodo a ogni colpo: senza, la reazione partirebbe
              una volta sola. Sta dentro il respiro, che cosi' non riparte. */}
          <span key={hitSeq} className={`rq-boss-body${hitSeq > 0 ? ` is-${strike}` : ''}`}>
            <Body art={figure} size={size} flash={hitSeq > 0 && strike !== 'miss'} />
          </span>
          {isGolden(monster) && <GoldenGlints />}
        </span>
        {wounded && (
          <span className="rq-sweat" aria-hidden="true">
            <ArtSprite art={SWEAT_ART} size={14} />
          </span>
        )}
      </span>
      {hitSeq > 0 && <StrikeEffects key={`fx-${hitSeq}`} kind={strike} style={strikeStyle} />}
    </span>
  );
}
