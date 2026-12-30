/** Quello che la vetrina legge da sola, senza passare dal pannello. */

import { useLocalStorageState, useSyncedStorageState } from '@remnote/plugin-sdk';
import { type StreakState, freshStreakState } from '../lib/gamification';
import { levelProgress } from '../lib/levels';
import { type Prestige, prestigeFor } from '../lib/prestige';
import { normalizeStreakState } from '../lib/state';
import { KEY_STREAK } from '../lib/storage';
import { type DepartmentId, validDepartment } from './shop_departments';

const KEY_DEPARTMENT = 'rq_shop_department';

/**
 * Il reparto lasciato aperto. La memoria di RemNote risponde un attimo dopo:
 * nel frattempo vale l'ultimo visto, cosi' la pagina non cambia sotto gli occhi.
 */
let last = validDepartment(null);

/** Lo usa anche il Rifugio, per mandare dritti agli arredi */
export function useDepartment(): [DepartmentId, (id: DepartmentId) => void] {
  const [saved, save] = useLocalStorageState<DepartmentId>(KEY_DEPARTMENT, last);
  last = validDepartment(saved);
  return [last, save];
}

/** Livello e grado dello stemma, per provarci attorno le cornici */
export function useCrest(): { level: number; prestige: Prestige } {
  const [raw] = useSyncedStorageState<StreakState>(KEY_STREAK, freshStreakState());
  const { level } = levelProgress(normalizeStreakState(raw).lifetimeXp);
  return { level, prestige: prestigeFor(level) };
}
