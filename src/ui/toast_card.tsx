/** Un avviso: la figura nella sua nicchia, il titolo, la notizia. */

import type { FxKind } from '../lib/fx';
import { ArtSprite } from './art/art_sprite';
import type { Art } from './art/art';
import { companionArt } from './art/companions';
import { CHEST_OPEN_ART, SPARK_ART } from './art/props';
import { FEAT_ART, HALF_ART, LEVEL_ART, MISSION_ART, SWORDS_ART } from './art/toast_art';
import { Flame } from './hud_badges';

/** Lato della figura */
const SIZE = 48;

const FIGURES: Partial<Record<FxKind, Art>> = {
  levelup: LEVEL_ART,
  mission: MISSION_ART,
  bossdown: CHEST_OPEN_ART,
  halfway: HALF_ART,
  feat: FEAT_ART,
  recap: SWORDS_ART,
};

function Figure({ kind, companion }: { kind: FxKind; companion: string }) {
  if (kind === 'streak') return <Flame size={SIZE} />;
  // Il riepilogo di chiusura parla della giornata passata insieme: se un
  // compagno c'e', la figura e' lui, non un oggetto.
  const pet = kind === 'recap' ? companionArt(companion, 'happy') : null;
  return <ArtSprite art={pet ?? FIGURES[kind] ?? SPARK_ART} size={SIZE} />;
}

export function ToastCard({
  kind,
  title,
  text,
  companion,
}: {
  kind: FxKind;
  title: string;
  text: string;
  /** Il compagno indossato, stringa vuota se non c'e' */
  companion: string;
}) {
  return (
    <div className={`rq-toast is-${kind}`}>
      <span className="rq-toast-niche">
        <span className="rq-toast-figure">
          <Figure kind={kind} companion={companion} />
        </span>
        <ArtSprite className="rq-toast-spark" art={SPARK_ART} size={16} />
      </span>
      <span className="rq-toast-body">
        <span className="rq-toast-title">{title}</span>
        <span className="rq-toast-text">{text}</span>
      </span>
    </div>
  );
}
