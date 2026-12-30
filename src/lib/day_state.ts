/** Lo stato di una giornata, che si azzera all'inizio di quella dopo. */

export interface DayState {
  /** Chiave giorno YYYY-MM-DD in ora locale */
  dayKey: string;
  totalXp: number;
  cardsDone: number;
  /** Quante volte la coda e' stata svuotata oggi (basta >=1 per la missione) */
  queueCleared: number;
  /** Set di card-id gia' premiate con il bonus "prima vittoria" */
  firstWinIds: string[];
  /** XP accumulati dall'editing oggi (per tetto) */
  editingXpToday: number;
  /** Serie di colpi piu' lunga raggiunta oggi */
  bestCombo: number;
  /** Colpi critici messi a segno oggi */
  crits: number;
  /** Card risposte con "Easily recalled" */
  easyCards: number;
  /**
   * La meta' dei punti vita del boss e' gia' stata superata oggi.
   *
   * Serve a non ripetere l'annuncio: senza, ogni colpo dopo la meta' lo
   * rifarebbe partire, e un traguardo che scatta venti volte non e' piu' un
   * traguardo.
   */
  halfwayDone: number;
  /**
   * Danno inflitto al boss oggi.
   *
   * Va tenuto da parte perche' non e' piu' ricavabile: quando ogni colpo
   * valeva una card bastava contare le card fatte, ora dipende da come hai
   * risposto e dai critici, che non si possono ricalcolare a posteriori.
   */
  bossDamage: number;
  /**
   * Quante card fai in una giornata tipo, fissato all'inizio di oggi.
   *
   * Le missioni si misurano su questo numero, e deve stare fermo tutto il
   * giorno: ricalcolarlo sposterebbe il traguardo mentre lo si insegue. Zero
   * vuol dire "non lo so ancora", e valgono gli obiettivi fissi.
   */
  usualCards: number;
  /** Le missioni di oggi il cui premio e' gia' stato versato */
  missionsPaid: string[];
}

export function freshDayState(day: string): DayState {
  return {
    dayKey: day,
    totalXp: 0,
    cardsDone: 0,
    queueCleared: 0,
    firstWinIds: [],
    editingXpToday: 0,
    bossDamage: 0,
    bestCombo: 0,
    crits: 0,
    easyCards: 0,
    halfwayDone: 0,
    usualCards: 0,
    missionsPaid: [],
  };
}
