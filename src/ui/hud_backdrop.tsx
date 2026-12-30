/**
 * Il fondale della striscia: rovine lontane e un pavimento di pietra.
 *
 * Solo colori del tema, e tutti vicini al fondo: chi studia deve sentire che
 * c'e' un posto, non guardarlo. E' largo quanto lo schermo piu' largo e resta
 * centrato, cosi' a ogni misura si vede la stessa scena con piu' o meno bordi.
 */

import { COLORS, type ColorName, type Shape, colorVar } from './art/art';
import type { Scene } from './art/scene_kit';
import { sceneArt } from './art/scenes';

const TILE = 400;
const SIDES = [-2, -1, 0, 1] as const;

/** Torri e colonnato lontani */
const FAR =
  'M0 136V84H10V74H18V84H26V74H34V84H42V74H50V84H58V136ZM96 136V104L112 92L128 104V136ZM150 136V96H146V90H262V96H258V136H246V112Q246 104 238 104H232Q224 104 224 112V136H212V112Q212 104 204 104H198Q190 104 190 112V136H178V112Q178 104 170 104H166Q160 104 160 112V136ZM306 136V68H302V60H310V66H316V60H324V66H330V60H338V68H334V136ZM366 136V110H372V102H390V110H400V136Z';

/** Colonne spezzate, piu' vicine */
const NEAR =
  'M70 138V130H74V100L80 104L86 96V130H90V138ZM274 138V130H278V116L284 112L292 118V130H296V138ZM346 138V130H350V80H346V74H366V80H362V130H366V138Z';

/** Finestre accese: tre in tutto, per dire che la' in fondo c'e' vita */
const LIGHTS = 'M27 98H31V106H27ZM318 82H322V90H318ZM110 112H114V118H110Z';

/** Fughe fra le lastre, e qualche sasso */
const JOINTS =
  'M0 146H400M40 138V146M112 138V146M190 138V146M262 138V146M340 138V146M16 146V160M84 146V160M152 146V160M232 146V160M300 146V160M374 146V160';
const PEBBLES = 'M58 138V134H66V138ZM214 138V135H220V138ZM222 138V133H230V138ZM380 138V134H386V138Z';
const GRASS = 'M98 138L95 130M101 138V128M104 138L108 131M322 138L319 132M325 138L327 130';

/** Una campata si' e una no e' specchiata, e la ripetizione non si nota */
const flip = (side: number) =>
  `translate(${side * TILE + (side % 2 ? TILE : 0)} 0) scale(${side % 2 ? -1 : 1} 1)`;

function Shapes({ shapes }: { shapes: readonly Shape[] }) {
  const paint = (name?: ColorName) =>
    name ? `var(${colorVar(name)}, ${COLORS[name]})` : 'none';
  return (
    <>
      {shapes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          opacity={s.opacity}
          strokeWidth={s.stroke ? (s.width ?? 2) : undefined}
          strokeLinejoin="round"
          style={{ fill: paint(s.fill), stroke: paint(s.stroke) }}
        />
      ))}
    </>
  );
}

/** Un campo di battaglia comprato: colori suoi, uguali in ogni tema */
function PaintedScene({ scene }: { scene: Scene }) {
  return (
    <svg className="rq-backdrop is-painted" viewBox="-800 0 1600 160" width="1600" height="160" aria-hidden="true">
      {SIDES.map((side) => (
        <g key={side} transform={flip(side)}>
          <Shapes shapes={scene.tile} />
        </g>
      ))}
      {scene.center && <Shapes shapes={scene.center} />}
      {scene.live?.()}
    </svg>
  );
}

/** `scene` e' il campo di battaglia scelto; vuoto, le rovine di sempre */
export function HudBackdrop({ scene = '' }: { scene?: string }) {
  const painted = sceneArt(scene);
  if (painted) return <PaintedScene scene={painted} />;
  return (
    <svg className="rq-backdrop" viewBox="-800 0 1600 160" width="1600" height="160" aria-hidden="true">
      {/* La luce a gradini dell'emporio: qui dice dove si combatte */}
      <path
        className="rq-back-glow"
        d="M-70 0H70V34H112V68H154V102H196V138H-196V102H-154V68H-112V34H-70Z"
      />
      {SIDES.map((side) => (
        <g key={side} transform={flip(side)}>
          <path className="rq-back-far" d={FAR} />
          <path className="rq-back-light" d={LIGHTS} />
          <path className="rq-back-near" d={NEAR} />
          <path className="rq-back-floor" d="M0 138H400V160H0Z" />
          <path className="rq-back-joints" d={JOINTS} />
          <path className="rq-back-near" d={PEBBLES} />
          <path className="rq-back-grass" d={GRASS} />
        </g>
      ))}
      <path className="rq-back-edge" d="M-800 138H800" />
    </svg>
  );
}
