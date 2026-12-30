/**
 * L'azzeramento dei progressi.
 *
 * La doppia conferma non e' un fastidio inutile: dietro quel pulsante ci sono
 * mesi di serie di giorni e un bestiario che non si ricostruisce. E «sei
 * sicuro?» non aiuta a decidere: i numeri di quello che si perde si'.
 */

import { useState } from 'react';
import type { Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { BOMB_ART } from './art/ui_home';

interface Loss {
  lifetimeXp: number;
  coins: number;
  monsters: number;
}

function Confirm({ loss, onCancel, onConfirm, t }: {
  loss: Loss;
  onCancel: () => void;
  onConfirm: () => void;
  t: Translate;
}) {
  return (
    <div role="alert">
      <p className="rq-danger-ask">
        {t('settings.resetAsk', { a: loss.lifetimeXp, b: loss.coins, n: loss.monsters })}
      </p>
      <div className="rq-choices">
        <button className="rq-button" type="button" autoFocus onClick={onCancel}>
          {t('settings.resetCancel')}
        </button>
        <button className="rq-button is-danger is-sure" type="button" onClick={onConfirm}>
          {t('settings.resetConfirm')}
        </button>
      </div>
    </div>
  );
}

export function DangerZone({ onReset, t, ...loss }: Loss & { onReset: () => void; t: Translate }) {
  const [step, setStep] = useState<'idle' | 'asking' | 'done'>('idle');

  const confirm = () => {
    onReset();
    setStep('done');
  };

  return (
    <div className="rq-setting is-danger">
      <div className="rq-danger-wrap">
        <div className="rq-danger-tape" aria-hidden="true" />
        <div>
          <span className="rq-setting-art">
            <ArtSprite art={BOMB_ART} size={40} />
          </span>
          <div className="rq-setting-body">
            <h3 className="rq-setting-name">{t('settings.danger')}</h3>
            {step === 'done' ? (
              <p className="rq-setting-note" role="status">
                {t('settings.resetDone')}
              </p>
            ) : (
              <p className="rq-setting-note">{t('settings.resetIntro')}</p>
            )}
            {step === 'idle' && (
              <button
                className="rq-button is-danger"
                type="button"
                onClick={() => setStep('asking')}
              >
                {t('settings.resetStart')}
              </button>
            )}
            {step === 'asking' && (
              <Confirm loss={loss} onCancel={() => setStep('idle')} onConfirm={confirm} t={t} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
