/**
 * Le misure di faccia che ai cappelli non servono, ma a occhiali, cuffie e
 * sciarpe si': quanto distano gli occhi, dove finisce la testa di lato, quanto
 * e' largo il collo. Chi non e' in elenco le ricava dalla larghezza.
 */

import type { Anchor } from './anchors';
import type { Mood } from './companions_kit';

export interface Face {
  /** Distanza fra i centri dei due occhi */
  readonly span: number;
  /** I due fianchi della testa, all'altezza degli occhi */
  readonly left: number;
  readonly right: number;
  readonly neckWidth: number;
  /** Quanto scendono gli occhiali rispetto agli occhi */
  readonly slip?: number;
  /** Pendenza della linea degli occhi, in gradi, quando non e' quella della testa */
  readonly cant?: number;
}

const face = (span: number, left: number, right: number, neckWidth: number, more: Pick<Face, 'slip' | 'cant'> = {}): Face => ({
  span, left, right, neckWidth, ...more,
});

const FACES: Readonly<Record<string, Readonly<Record<Mood, Face>>>> = {
  'pet:tome': { idle: face(21, 7.5, 56.5, 48), asleep: face(16.5, 6, 57, 50), happy: face(23, 5, 59.5, 44) },
  'pet:cat': { idle: face(17.4, 19, 54, 26), asleep: face(16.4, 22, 55, 36), happy: face(16.7, 19.5, 54, 25) },
  'pet:owl': { idle: face(17.4, 13, 52.5, 33), asleep: face(18.6, 12, 54, 36), happy: face(15.6, 14.5, 51, 34) },
  'pet:dragonling': { idle: face(11.7, 18, 52, 27), asleep: face(12.1, 23, 58, 36), happy: face(11.3, 17, 50, 27) },
  /* Dorme con i suoi occhialini scivolati sul naso: i nostri li seguono */
  'pet:ghostling': { idle: face(17.6, 12, 53, 42), asleep: face(16.8, 12, 53, 42, { slip: 9.6 }), happy: face(15.4, 14, 49, 37) },
  'pet:golem': { idle: face(16.4, 12.5, 52.5, 30), asleep: face(16.5, 12.5, 52, 38), happy: face(14.8, 14.5, 50.5, 28) },
  'pet:fire': { idle: face(13.2, 12.5, 52.5, 34), asleep: face(13.6, 12.5, 53, 36), happy: face(12.4, 15, 50, 32) },
  'pet:slime': { idle: face(16.2, 13, 52.5, 46), asleep: face(17.1, 12, 52, 46), happy: face(13.8, 16.5, 49, 38) },
  'pet:fox': { idle: face(15, 20, 55, 28), asleep: face(14.8, 21, 50, 40), happy: face(13.3, 21, 51, 25) },
  'pet:frog': { idle: face(21.6, 12.5, 53.5, 36), asleep: face(18.3, 17, 54, 40), happy: face(19.5, 13.5, 49, 30) },
  /* Di tre quarti, col becco in mezzo: l'occhio lontano sta piu' in alto */
  'pet:raven': { idle: face(15, 18, 50, 28, { cant: -13 }), asleep: face(13, 26, 53, 36), happy: face(13.5, 17, 43, 26, { cant: -18 }) },
  'pet:phoenix': { idle: face(12.8, 21, 47, 24, { cant: -5 }), asleep: face(13.4, 27, 52, 28), happy: face(12.6, 20, 45, 23, { cant: -9 }) },
  'pet:axolotl': { idle: face(17, 16.5, 54.5, 30), asleep: face(15.2, 21, 54.5, 44), happy: face(17, 16.5, 53.5, 29) },
  'pet:octopus': { idle: face(13.3, 16.5, 50, 34), asleep: face(14.5, 9, 47.5, 40), happy: face(12.5, 17, 49, 30, { cant: 0 }) },
  'pet:hedgehog': { idle: face(11.2, 25, 58, 26), asleep: face(9.4, 25, 52, 28), happy: face(10.1, 26, 54, 25) },
  'pet:mimic': { idle: face(14.3, 13, 54, 40), asleep: face(14.4, 13.5, 54.5, 42), happy: face(15.2, 12, 51, 40, { cant: -19 }) },
};

export const faceOf = (id: string, mood: Mood, { eyes, width }: Anchor): Face =>
  Object.hasOwn(FACES, id)
    ? FACES[id][mood]
    : face(width * 0.48, eyes[0] - width * 0.55, eyes[0] + width * 0.55, width * 0.85);
