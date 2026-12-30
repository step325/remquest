import { usePlugin } from '@remnote/plugin-sdk';
import { type Box, PANEL_CLOSE, say } from '../lib/panel_link';
import type { Translate } from '../lib/i18n/index';

/**
 * I bottoni del pannello che hanno bisogno del motore.
 *
 * Il pannello gira in un iframe suo e non puo' chiudersi da solo: sa farlo solo
 * chi ha aperto il riquadro, e l'unico modo per chiederglielo e' un messaggio
 * (src/lib/panel_link.ts).
 */

/**
 * Chiude il riquadro del pannello.
 *
 * Il pannello non puo' chiudersi da solo: l'identificativo del riquadro
 * fluttuante ce l'ha chi lo ha aperto, cioe' il motore. Da qui parte solo la
 * richiesta.
 */
export function CloseButton({ t, box = 'panel' }: { t: Translate; box?: Box }) {
  const plugin = usePlugin();
  const label = t(box === 'music' ? 'music.close' : 'panel.close');
  return (
    <button
      className="rq-close"
      type="button"
      title={label}
      aria-label={label}
      onClick={() => void plugin.messaging.broadcast(say(PANEL_CLOSE, box))}
    >
      {/* Disegnata e non scritta: la × del font a pixel sta fuori centro */}
      <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true" focusable="false">
        <path d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2h2v2h2v2H8V8H6V6H4v2H2v2H0V8h2V6h2V4H2V2H0z" />
      </svg>
    </button>
  );
}
