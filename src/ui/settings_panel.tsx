/**
 * La scheda delle impostazioni.
 *
 * Sta nel pannello e non fra le impostazioni di RemNote per una ragione
 * pratica: quelle accettano interruttori e menu a tendina, non un pulsante che
 * chiede conferma. E l'azzeramento dei progressi (src/ui/danger_zone.tsx) una
 * conferma la deve chiedere.
 */

import type { ReactNode } from 'react';
import { AUTO_LANG, LANGS, type Lang, type Translate } from '../lib/i18n/index';
import { DAY_START_HOURS } from '../lib/dates';
import type { Art } from './art/art';
import { ArtSprite } from './art/art_sprite';
import { COFFEE_ART, SUNRISE_ART, TALK_ART } from './art/ui_home';
import { Section } from './components';
import { DangerZone } from './danger_zone';

/** Dove si offre il caffe'. Un indirizzo solo, scritto una volta */
const COFFEE_URL = 'https://www.buymeacoffee.com/step325';

/** Il nome di una lingua, scritto in quella lingua */
const LANG_NAMES: Record<Lang, string> = { it: 'Italiano', en: 'English' };

/** Una casella: la figura a sinistra, tutto il resto a destra */
function Setting({ art, name, children }: { art: Art; name: string; children: ReactNode }) {
  return (
    <div className="rq-setting">
      <span className="rq-setting-art">
        <ArtSprite art={art} size={40} />
      </span>
      <div className="rq-setting-body">
        <h3 className="rq-setting-name">{name}</h3>
        {children}
      </div>
    </div>
  );
}

/** Una fila di pulsanti dove uno solo e' quello scelto */
function Choice<T extends string | number>({
  label,
  options,
  chosen,
  onPick,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  chosen: T;
  onPick: (value: T) => void;
}) {
  return (
    <div className="rq-choices" role="group" aria-label={label}>
      {options.map((option) => (
        // Quello scelto non e' `disabled`: spegnendosi sotto le dita farebbe
        // perdere il segno a chi si muove con la tastiera.
        <button
          key={option.value}
          className="rq-button"
          type="button"
          aria-pressed={option.value === chosen}
          onClick={() => option.value !== chosen && onPick(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * La scelta della lingua, con «Automatica» in testa.
 *
 * Il pulsante acceso e' quello *scelto*, non quello in uso: chi ha lasciato
 * fare all'applicazione deve vedere che sta lasciando fare, non credere di
 * aver scelto l'italiano.
 */
function LanguagePicker({
  lang,
  chosen,
  onPick,
  t,
}: {
  /** La lingua che si sta usando davvero */
  lang: Lang;
  /** Quella scelta a mano, o AUTO_LANG se si segue l'applicazione */
  chosen: string;
  onPick: (value: string) => void;
  t: Translate;
}) {
  const options: { value: string; label: string }[] = [
    { value: AUTO_LANG, label: t('settings.langAuto', { n: LANG_NAMES[lang] }) },
    ...LANGS.map((code) => ({ value: code as string, label: LANG_NAMES[code] })),
  ];

  return (
    <Setting art={TALK_ART} name={t('settings.language')}>
      <Choice label={t('settings.language')} options={options} chosen={chosen} onPick={onPick} />
    </Setting>
  );
}

/** L'ora a cui comincia la giornata, per chi ripassa dopo mezzanotte */
function DayStartPicker({
  chosen,
  onPick,
  t,
}: {
  chosen: number;
  onPick: (hour: number) => void;
  t: Translate;
}) {
  const options = DAY_START_HOURS.map((hour) => ({ value: hour as number, label: `${hour}:00` }));
  return (
    <Setting art={SUNRISE_ART} name={t('settings.dayStart')}>
      <Choice label={t('settings.dayStart')} options={options} chosen={chosen} onPick={onPick} />
      <p className="rq-setting-note">{t('settings.dayStartNote')}</p>
    </Setting>
  );
}

/**
 * L'offerta del caffe'.
 *
 * Un collegamento di testo e non il bottone ufficiale: quello e' un'immagine
 * presa da un CDN esterno, e dentro l'iframe di un widget non e' detto che
 * arrivi. Il testo si vede sempre.
 *
 * `noreferrer` oltre a `noopener`: la pagina che si apre non ha motivo di
 * sapere da dove arriva.
 */
function Coffee({ t }: { t: Translate }) {
  return (
    <Setting art={COFFEE_ART} name={t('settings.coffeeNote')}>
      <a className="rq-button" href={COFFEE_URL} target="_blank" rel="noopener noreferrer">
        {t('settings.coffee')}
      </a>
    </Setting>
  );
}

export function SettingsPanel({
  lang,
  chosen,
  onLang,
  dayStart,
  onDayStart,
  lifetimeXp,
  coins,
  monsters,
  onReset,
  t,
}: {
  lang: Lang;
  chosen: string;
  onLang: (value: string) => void;
  dayStart: number;
  onDayStart: (hour: number) => void;
  lifetimeXp: number;
  coins: number;
  monsters: number;
  onReset: () => void;
  t: Translate;
}) {
  return (
    <Section title={t('settings.section')}>
      <LanguagePicker lang={lang} chosen={chosen} onPick={onLang} t={t} />
      <DayStartPicker chosen={dayStart} onPick={onDayStart} t={t} />
      <Coffee t={t} />
      <DangerZone
        lifetimeXp={lifetimeXp}
        coins={coins}
        monsters={monsters}
        onReset={onReset}
        t={t}
      />
    </Section>
  );
}
