/** La stanza: fondo, arredi, trofei, compagno, luce. Riceve solo dati. */

import type { CSSProperties, ReactNode } from 'react';
import type { Phase, Stay } from '../lib/refuge';
import type { Spot } from '../lib/goods/index';
import type { Mood } from '../lib/mood';
import { wornIn } from '../lib/shop';
import type { Wallet } from '../lib/wallet';
import type { Art, Shape } from './art/art';
import { ArtSprite } from './art/art_sprite';
import { DECOR_ITEM_ART } from './art/goods_decor';
import { DOOR_SHAPES, FIRE_SHAPES, HEARTH_SHAPES, LOG_SHAPES } from './art/refuge_hearth';
import { GARLAND, HERBS, LIGHT, MANTEL_THINGS, STUMP, TROPHY_SHELF } from './art/refuge_props';
import { ROOM_SHAPES } from './art/refuge_room';
import { windowAt } from './art/refuge_skies';
import { STARTER_ART } from './art/refuge_starters';
import { Companion } from './hud';
import { BEHIND, IN_FRONT, PLACES, ROOM_H, ROOM_W, type Rest, restIn, wayToBed } from './refuge_layout';

/** L'arredo scelto per quel punto, o quello povero di partenza */
function artAt(spot: Spot, wallet: Wallet, phase: Phase): Art {
  const id = wornIn(wallet, `decor:${spot}`);
  const figure = DECOR_ITEM_ART[id] ?? STARTER_ART[spot];
  return spot === 'window' ? windowAt(figure, id, phase) : figure;
}

/** Tracciati nelle coordinate della stanza */
const Drawing = ({ shapes }: { shapes: readonly Shape[] }) => (
  <ArtSprite art={{ size: ROOM_W, shapes }} size={ROOM_W} />
);

/** Un piano della scena, da un bordo all'altro */
const Layer = ({ name, children }: { name: string; children: ReactNode }) => (
  <svg className={`rq-room-layer is-${name}`} viewBox={`0 0 ${ROOM_W} ${ROOM_H}`} aria-hidden="true" focusable="false">
    {children}
  </svg>
);

function Furniture({ spots, wallet, phase }: { spots: readonly Spot[]; wallet: Wallet; phase: Phase }) {
  return (
    <>
      {spots.map((spot) => {
        const { x, y, size } = PLACES[spot];
        return (
          <g key={spot} transform={`translate(${x} ${y})`}>
            <ArtSprite art={artAt(spot, wallet, phase)} size={size} />
          </g>
        );
      })}
    </>
  );
}

/** La sponda, i cuscini o le tende che passano davanti a chi dorme */
function BedFront({ wallet, front }: { wallet: Wallet; front: string }) {
  const { x, y, size } = PLACES.bed;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id="rq-bed-front">
        <path d={front} clipRule="evenodd" transform={`scale(${size / 64})`} />
      </clipPath>
      <g clipPath="url(#rq-bed-front)">
        <ArtSprite art={DECOR_ITEM_ART[wornIn(wallet, 'decor:bed')] ?? STARTER_ART.bed} size={size} />
      </g>
    </g>
  );
}

function RoomPet({ wallet, stay, mood, rest }: { wallet: Wallet; stay: Stay; mood: Mood; rest: Rest }) {
  const bed = wayToBed(rest);
  // Il CSS sa come si cammina, qui si dice solo dov'e' il letto
  const way = { '--bed-x': bed.x, '--bed-y': bed.y, '--nap': rest.scale } as CSSProperties;
  return (
    <div className={`rq-room-pet is-${stay}`} style={way} aria-hidden="true">
      <div className="rq-room-turn">
        <Companion id={wallet.companion} hat={wornIn(wallet, 'hat')} hitSeq={0} mood={mood} scale={3.5} />
      </div>
    </div>
  );
}

export function RefugeRoom({ wallet, phase, stay, mood, label, children }: {
  wallet: Wallet;
  phase: Phase;
  stay: Stay;
  mood: Mood;
  /** Cosa si vede, per chi non la vede */
  label: string;
  /** I trofei: si toccano, quindi stanno fuori dal disegno */
  children: ReactNode;
}) {
  const rest = restIn(wornIn(wallet, 'decor:bed'), wornIn(wallet, 'hat'));
  return (
    <div className={`rq-room is-${phase}`} role="group" aria-label={label}>
      <Layer name="back">
        <Drawing shapes={ROOM_SHAPES} />
        <Drawing shapes={DOOR_SHAPES} />
        <Drawing shapes={HEARTH_SHAPES} />
        <g className="rq-room-fire">
          <Drawing shapes={FIRE_SHAPES} />
        </g>
        <Drawing shapes={LOG_SHAPES} />
        <Drawing shapes={MANTEL_THINGS} />
        <Drawing shapes={HERBS} />
        {stay === 'party' && <Drawing shapes={GARLAND} />}
        <Furniture spots={BEHIND} wallet={wallet} phase={phase} />
        <Drawing shapes={TROPHY_SHELF} />
      </Layer>

      {children}

      {wallet.companion !== '' && <RoomPet wallet={wallet} stay={stay} mood={mood} rest={rest} />}

      <Layer name="front">
        {rest.front && <BedFront wallet={wallet} front={rest.front} />}
        <Drawing shapes={STUMP} />
        <Furniture spots={IN_FRONT} wallet={wallet} phase={phase} />
      </Layer>
      <Layer name="shade">
        <Drawing shapes={LIGHT[phase].shade} />
      </Layer>
      <Layer name="glow">
        <Drawing shapes={LIGHT[phase].glow} />
      </Layer>
    </div>
  );
}
