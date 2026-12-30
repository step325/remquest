import type { Anchors } from './anchors';

/*
 * Misurati sulle figure finite, a branchie e aculei esclusi: ci passano di
 * lato o dentro. Il cucciolo di mimic non ha collo: la sciarpa gli gira in
 * fondo alla cassetta, sui piedi, dove non copre bocca, serratura e stellina.
 */
export const ANCHORS_C: Readonly<Record<string, Anchors>> = {
  'pet:axolotl': {
    idle: { head: [35.8, 14.1], eyes: [38.5, 25.7], neck: [35.8, 39], width: 31, tilt: 0 },
    asleep: { head: [39.7, 29.9], eyes: [41.1, 40.6], neck: [37.7, 52.3], width: 28, tilt: 5 },
    happy: { head: [34.7, 11], eyes: [38.3, 22.2], neck: [36.8, 37.6], width: 31, tilt: -5 },
  },
  'pet:octopus': {
    idle: { head: [34.4, 10.7], eyes: [36.6, 33.1], neck: [33.8, 46.2], width: 26, tilt: 0 },
    asleep: { head: [28.4, 24], eyes: [31.9, 42.8], neck: [29.4, 53.1], width: 31, tilt: -4 },
    happy: { head: [35.6, 8.6], eyes: [36.1, 30.1], neck: [32.7, 44], width: 25, tilt: 4 },
  },
  'pet:hedgehog': {
    idle: { head: [39.4, 17], eyes: [42.5, 27.1], neck: [41.4, 39.1], width: 24, tilt: 0 },
    asleep: { head: [40, 35.8], eyes: [41.1, 46], neck: [38.6, 56], width: 21, tilt: 10 },
    happy: { head: [37.7, 14.9], eyes: [42.1, 24.1], neck: [42.9, 35.7], width: 23, tilt: -9 },
  },
  'pet:mimic': {
    idle: { head: [31.5, 9], eyes: [37.6, 19.1], neck: [34.4, 55], width: 38, tilt: -7 },
    asleep: { head: [33.9, 25], eyes: [38.4, 32.8], neck: [34.4, 55], width: 38, tilt: -3 },
    happy: { head: [26.6, 6.4], eyes: [35.4, 14.9], neck: [34.4, 55], width: 38, tilt: -15 },
  },
};
