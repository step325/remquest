/** Quali schede ha il pannello — senza disegno, cosi' si prova senza browser. */

export const TABS = [
  { id: 'diario', key: 'tab.diario' },
  { id: 'rifugio', key: 'refuge.tab' },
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
