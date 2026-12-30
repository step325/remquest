/**
 * Avviso a pixel per gli eventi rari: livello, missione, serie di giorni.
 *
 * Sostituisce `plugin.app.toast`, che disegna la notifica di sistema di
 * RemNote e non si puo' toccare. Questo invece e' un widget fluttuante: e'
 * roba nostra, quindi ha la cornice, il font e i colori del resto del gioco.
 *
 * Chi lo apre e chi lo chiude e' il motore: qui si leggono soltanto
 * gli ultimi eventi degni di annuncio e li si disegna.
 */

import { renderWidget, useLocalStorageState, useSyncedStorageState } from '@remnote/plugin-sdk';
import { type FxEvent, type FxKind, announcedFx, freshFxState, normalizeFxState } from '../lib/fx';
import { KEY_FX, KEY_LANG, KEY_WALLET } from '../lib/storage';
import { themeClass } from '../lib/shop';
import { freshWallet, normalizeWallet } from '../lib/wallet';
import {
  AUTO_LANG,
  type StringKey,
  type Translate,
  appLocale,
  resolveLang,
  translator,
} from '../lib/i18n/index';
import { gearOf } from '../ui/gear';
import { ToastCard } from '../ui/toast_card';

/** Gli eventi che meritano un annuncio, con il loro titolo */
const ANNOUNCED: Partial<Record<FxKind, StringKey>> = {
  levelup: 'toast.levelup',
  mission: 'toast.mission',
  bossdown: 'toast.bossdown',
  halfway: 'toast.halfway',
  streak: 'toast.streak',
  feat: 'toast.feat',
  recap: 'toast.recap',
};

/** Il corpo dell'annuncio, che cambia con il tipo di evento */
function message(t: Translate, event: FxEvent): string {
  switch (event.kind) {
    case 'levelup':
      return event.label ? `${event.amount} — ${event.label}` : `${event.amount}`;
    case 'streak':
      return t('toast.streakDays', { n: event.amount }) + (event.label ? ` · ${event.label}` : '');
    case 'bossdown':
      return event.label ?? t('toast.goalReached');
    case 'halfway':
      return t('toast.halfwayBody', { n: event.amount });
    case 'feat':
      return event.label ?? t('toast.milestone');
    case 'recap':
      // La frase la compone il motore, che ha in mano giornata e compagno; qui
      // resta il ripiego per un evento scritto senza.
      return event.label ?? t('toast.recapAlone', { n: event.amount });
    default:
      // Il premio va detto: una missione che si completa senza dire cosa ha
      // fruttato sembra ancora una decorazione.
      return event.amount > 0
        ? t('toast.completedXp', { a: event.label ?? t('toast.completed'), b: event.amount })
        : (event.label ?? t('toast.completed'));
  }
}

function Toast() {
  const [rawFx] = useLocalStorageState(KEY_FX, freshFxState());
  const [rawLang] = useSyncedStorageState<string>(KEY_LANG, AUTO_LANG);
  const [rawWallet] = useSyncedStorageState(KEY_WALLET, freshWallet());
  const t = translator(resolveLang(rawLang, appLocale()));
  const events = announcedFx(normalizeFxState(rawFx));
  if (events.length === 0) return null;
  const wallet = normalizeWallet(rawWallet);

  return (
    <div className={`px px-frame rq-toasts ${themeClass(wallet)}`.trim()}>
      {events.map((event) => (
        <ToastCard
          key={event.seq}
          kind={event.kind}
          title={t(ANNOUNCED[event.kind]!)}
          text={message(t, event)}
          companion={wallet.companion}
          chest={gearOf(wallet).chest}
        />
      ))}
    </div>
  );
}

renderWidget(Toast);
