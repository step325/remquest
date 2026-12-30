/** Come si scrive un brano: dati, non audio. A suonarli ci pensa render.ts. */

export type VoiceId =
  | 'rhodes' | 'piano' | 'guitar' | 'jazz' | 'lute' | 'harp' | 'koto' | 'organ' | 'vibes'
  | 'flute' | 'recorder' | 'panflute' | 'kalimba' | 'musicbox' | 'chip';
export type CompId = 'hold' | 'half' | 'lazy' | 'push' | 'arp' | 'waltz' | 'jig'
  | 'travis' | 'cascade' | 'bloom' | 'pond' | 'koto' | 'sway' | 'lull' | 'bossa';
export type BassId = 'long' | 'root' | 'walk' | 'drone';
export type DrumsId = 'boom' | 'lazy' | 'brush' | 'rim' | 'heart' | 'hush' | 'waltz' | 'frame' | 'tavern';
/** I suoni che appartengono a un luogo preciso (air_places.ts) */
export type PlaceId =
  | 'purr' | 'flame' | 'steps' | 'arcade' | 'cups' | 'clock' | 'roof' | 'quill' | 'bamboo';
export type AirId =
  | PlaceId
  | 'vinyl' | 'rain' | 'drops' | 'thunder' | 'waves' | 'stream' | 'fire' | 'wind'
  | 'birds' | 'crickets' | 'train' | 'pink' | 'brown';

/**
 * La parte «per concentrarsi», se c'e'.
 *
 * `pulse` fa tremolare piano il volume; `binaural` manda due note appena diverse
 * alle due orecchie, e senza cuffie non esiste. Quanto ci si puo' credere e'
 * scritto in docs/music.md.
 */
export interface Focus {
  kind: 'pulse' | 'binaural';
  hz: number;
}

export interface Track {
  genre: 'lofi' | 'medieval' | 'flute' | 'nature';
  /** Battiti al minuto */
  bpm: number;
  /** La tonalita', per la melodia: «C», «Am», «Ddor» */
  tonic: string;
  /** I giri di accordi, uno per battuta: strofa e ponte */
  verse: string;
  bridge: string;
  /** Chi suona gli accordi; niente per i paesaggi di soli rumori */
  hand: VoiceId | null;
  comp: CompId;
  lead: VoiceId | null;
  /** `song` canta e poi tace; `breath` tiene note lunghe dall'inizio alla fine */
  tune?: 'song' | 'breath';
  /** Fra che note si muove la melodia, se non va bene il solito registro */
  range?: readonly [low: number, high: number];
  /** Ritocchi al volume di una parte sola: 1 e' com'e' */
  mix?: Partial<Record<'hand' | 'lead' | 'pad' | 'bass', number>>;
  bass: BassId | null;
  drums: DrumsId | null;
  /** Volume del tappeto d'archi sintetici, da 0 a 1 */
  pad: number;
  /** Quanto zoppica: 0 dritto, 0.35 molto pigro */
  swing: number;
  /** Fin dove arrivano gli acuti degli strumenti, in hertz: basso vuol dire ovattato */
  tone: number;
  /** I rumori d'ambiente e il loro volume, da 0 a 1 */
  air: Partial<Record<AirId, number>>;
  focus?: Focus;
  /** Il la di riferimento; 440 se non detto */
  tuning?: number;
}
