/**
 * La striscia disegnata, senza sapere da dove arrivano i dati: li legge
 * src/widgets/queue_hud.tsx. Separata, si puo' guardare fuori da RemNote.
 */

import { type Foe, isGolden, isSeasonal } from '../lib/bestiary';
import type { FxEvent } from '../lib/fx';
import type { Translate } from '../lib/i18n/index';
import { type Mood, moodLabel } from '../lib/mood';
import { ArtSprite } from './art/art_sprite';
import { SPEAKER_OFF_ART, SPEAKER_ON_ART } from './art/props';
import { BossFigure, ComboBadge, Companion, DamageNumber, Meter, StreakBadge } from './hud';
import type { Gear } from './gear';
import { HudBackdrop } from './hud_backdrop';
import type { StrikeKind } from './hud_effects';
import { monsterName } from './monster_name';

/** Sotto questa quota di vita il mostro e' alle corde */
const WOUNDED_BELOW = 50;

export interface HudViewProps {
  t: Translate;
  themeClass: string;
  monster: Foe;
  /** null finche' il boss non e' stato misurato */
  remaining: number | null;
  maxHp: number;
  level: { level: number; percent: number };
  xpToday: number;
  streakDays: number;
  bossesToday: number;
  combo: number;
  companion: string;
  /** Quello che si ha addosso, oltre al tema e al compagno */
  gear: Gear;
  mood: Mood;
  /** L'ultima card giocata, se e' recente */
  strike?: { seq: number; kind: StrikeKind };
  /** Il boss sta cadendo adesso */
  falling: boolean;
  /** Effetti ancora a schermo */
  live: readonly FxEvent[];
  sound: boolean;
  onToggleSound: () => void;
  /** Apre il lettore; assente finche' non si ha un brano da metterci */
  onMusic?: () => void;
}

function SoundButton({ t, sound, onToggleSound }: Pick<HudViewProps, 't' | 'sound' | 'onToggleSound'>) {
  return (
    <button
      className={`rq-hud-sound${sound ? ' is-on' : ''}`}
      type="button"
      title={sound ? t('hud.soundOn') : t('hud.soundOff')}
      aria-label={sound ? t('hud.soundTurnOff') : t('hud.soundTurnOn')}
      aria-pressed={sound}
      onClick={onToggleSound}
    >
      <ArtSprite art={sound ? SPEAKER_ON_ART : SPEAKER_OFF_ART} size={18} />
    </button>
  );
}

function MusicButton({ t, onMusic }: Pick<HudViewProps, 't' | 'onMusic'>) {
  if (!onMusic) return null;
  return (
    <button
      className="rq-hud-sound rq-hud-music"
      type="button"
      title={t('music.open')}
      aria-label={t('music.open')}
      onClick={onMusic}
    >
      <svg viewBox="0 0 12 12" width="18" height="18" aria-hidden="true" focusable="false">
        <path d="M4 1h7v8H8V7h1V4H6v6H3V8h1z" />
      </svg>
    </button>
  );
}

/** Compagno e mostro sullo stesso pavimento, uno di fronte all'altro */
function Arena(p: HudViewProps & { defeated: boolean; percent: number }) {
  const { t, strike, live, defeated, falling } = p;
  const seq = strike?.seq ?? 0;
  const kind = strike?.kind ?? 'hit';
  const classes = ['rq-arena', p.companion ? 'has-pet' : '', falling ? 'is-falling' : ''];
  return (
    <div className={classes.filter(Boolean).join(' ')}>
      {p.companion !== '' && (
        <Companion
          id={p.companion}
          hitSeq={seq}
          strike={kind}
          mood={p.mood}
          title={moodLabel(t, p.mood, p.streakDays, p.bossesToday)}
          atChest={defeated}
          hat={p.gear.hat}
        />
      )}
      <BossFigure
        hitSeq={seq}
        strike={kind}
        defeated={defeated}
        falling={falling}
        monster={p.monster}
        scale={6}
        chest={p.gear.chest}
        strikeStyle={p.gear.strike}
        wounded={p.remaining !== null && p.percent <= WOUNDED_BELOW}
        enraged={live.some((e) => e.kind === 'halfway')}
      />
      <div className="rq-fx">
        {live.map(
          (event) =>
            (event.kind === 'hit' || event.kind === 'crit' || event.kind === 'miss') && (
              <DamageNumber key={event.seq} event={event} t={t} />
            )
        )}
      </div>
    </div>
  );
}

export function HudView(props: HudViewProps) {
  const { t, remaining, maxHp, level, live } = props;
  const defeated = remaining === 0 && maxHp > 0;
  const percent = remaining === null || maxHp === 0 ? 0 : (remaining / maxHp) * 100;
  const rare = isSeasonal(props.monster) ? ' is-season' : isGolden(props.monster) ? ' is-golden' : '';
  const has = (kind: FxEvent['kind']) => live.some((e) => e.kind === kind);

  return (
    <div className={`px rq-hud-host ${props.themeClass}`.trim()}>
      <HudBackdrop scene={props.gear.scene} />
      <div className="rq-hud">
        <div className={`rq-plate rq-plate-you${has('levelup') ? ' is-levelup' : ''}`}>
          <Meter
            label={t('hud.level', { n: level.level })}
            value={t('hud.xp', { n: props.xpToday })}
            percent={level.percent}
            tone="xp"
          />
          <div className="rq-badges">
            <StreakBadge
              days={props.streakDays}
              title={t('toast.streakDays', { n: props.streakDays })}
              lit={has('streak')}
            />
            <ComboBadge combo={props.combo} />
          </div>
        </div>

        <Arena {...props} defeated={defeated} percent={percent} />

        <div className={`rq-plate rq-plate-boss${remaining === null ? '' : rare}${has('halfway') ? ' is-halfway' : ''}`}>
          {remaining === null ? (
            <Meter label={t('hud.bossUnknown')} value="—" percent={0} tone="hp" />
          ) : (
            <Meter
              label={defeated ? t('hud.bossDown') : monsterName(t, props.monster)}
              // Punti vita e non card: da quando il danno dipende da come
              // rispondi, i due numeri non coincidono piu'.
              value={t('hud.hp', { a: remaining, b: maxHp })}
              percent={defeated ? 100 : percent}
              tone={defeated ? 'done' : 'hp'}
            />
          )}
        </div>
      </div>
      <MusicButton t={t} onMusic={props.onMusic} />
      <SoundButton t={t} sound={props.sound} onToggleSound={props.onToggleSound} />
    </div>
  );
}
