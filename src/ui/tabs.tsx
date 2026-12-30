import type { Translate } from '../lib/i18n/index';
import { ArtSprite } from './art/art_sprite';
import { TAB_ART } from './art/ui_tabs';

/**
 * Le schede del pannello.
 *
 * Tutto su una colonna sola era diventato un rotolo: per arrivare al negozio
 * bisognava scorrere oltre missioni, storico e imprese. Divise per scheda, ogni
 * sezione sta in una schermata e si raggiunge con un clic.
 *
 * La scheda scelta si ricorda fra un'apertura e l'altra: chi sta guardando il
 * bestiario di solito ci torna.
 */

export const TABS = [
  { id: 'diario', key: 'tab.diario' },
  { id: 'cronache', key: 'tab.cronache' },
  { id: 'bestiario', key: 'tab.bestiario' },
  { id: 'emporio', key: 'tab.emporio' },
  { id: 'impostazioni', key: 'tab.impostazioni' },
] as const;

export type TabId = (typeof TABS)[number]['id'];

/** La scheda da mostrare: quella salvata, se esiste ancora */
export function validTab(value: unknown): TabId {
  return TABS.some((t) => t.id === value) ? (value as TabId) : 'diario';
}

export function TabBar({
  active,
  onPick,
  t,
}: {
  active: TabId;
  onPick: (id: TabId) => void;
  t: Translate;
}) {
  return (
    <nav className="rq-tabs" aria-label={t('tab.aria')}>
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        const name = t(tab.key);
        return (
          <button
            key={tab.id}
            type="button"
            className={`rq-tab${isActive ? ' is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            // Cinque nomi in una riga non ci stanno: si legge quello aperto,
            // gli altri li dicono l'icona, il suggerimento e questo nome.
            aria-label={name}
            title={isActive ? undefined : name}
            onClick={() => onPick(tab.id)}
          >
            <ArtSprite art={TAB_ART[tab.id]} size={28} />
            {isActive && <span className="rq-tab-name">{name}</span>}
          </button>
        );
      })}
    </nav>
  );
}
