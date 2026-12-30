/**
 * Il premio delle missioni — logica pura.
 *
 * Si guarda lo stato della giornata e si paga quello che e' completo e non
 * ancora pagato. Prima si confrontava "prima e dopo" ogni card, e tutto cio' che
 * si scrive in un altro momento sfuggiva: la serie di colpi, la coda svuotata,
 * gli XP di un'altra missione. Quattro missioni su diciotto non pagavano mai.
 */

import type { DayState } from './day_state';
import { MISSIONS_PER_DAY, type Mission, missionReward, missionsForDay } from './missions';
import { missionCoins } from './wallet';

export interface Settlement {
  /** La giornata con i premi dentro; la stessa di prima se non c'era niente */
  day: DayState;
  completed: Mission[];
  xp: number;
  coins: number;
}

/** Le missioni complete di una giornata, pagate o no */
export function completedMissions(day: DayState): Mission[] {
  return missionsForDay(day.dayKey, day.usualCards).filter((m) => m.progress(day) >= m.target);
}

export function settleMissions(day: DayState): Settlement {
  const esito: Settlement = { day, completed: [], xp: 0, coins: 0 };

  // Un giro alla volta, finche' non cade piu' niente: gli XP di una missione
  // possono completare quella che chiede XP.
  for (;;) {
    const nuove = completedMissions(esito.day).filter((m) => !esito.day.missionsPaid.includes(m.id));
    if (nuove.length === 0) return esito;

    const missionsPaid = [...esito.day.missionsPaid, ...nuove.map((m) => m.id)];
    const xp = missionReward(nuove.length, missionsPaid.length);
    esito.day = { ...esito.day, missionsPaid, totalXp: esito.day.totalXp + xp };
    esito.completed.push(...nuove);
    esito.xp += xp;
    esito.coins += missionCoins(nuove.length, missionsPaid.length, MISSIONS_PER_DAY);
  }
}
