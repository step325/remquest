import type { Anchors } from './anchors';

/*
 * Misurati sulle figure finite, a creste e orecchie escluse: il cappello poggia
 * sul cranio e il ciuffo ci finisce dentro. Alla rana poggia sulle cupole degli
 * occhi, che sono il suo punto piu' alto.
 */
export const ANCHORS_B: Readonly<Record<string, Anchors>> = {
  'pet:fox': {
    idle: { head: [38.2, 14.9], eyes: [40.8, 28], neck: [36.7, 42.4], width: 28, tilt: 0 },
    asleep: { head: [37.2, 27.6], eyes: [37.9, 41.4], neck: [31.8, 54.4], width: 27, tilt: 9 },
    happy: { head: [36.6, 15.3], eyes: [40.5, 27], neck: [38.4, 41.8], width: 26, tilt: -7 },
  },
  'pet:frog': {
    idle: { head: [33.4, 7.8], eyes: [34.1, 18.4], neck: [33.5, 41.2], width: 37, tilt: 0 },
    asleep: { head: [36.9, 25.6], eyes: [37.2, 33.8], neck: [35.7, 52.5], width: 34, tilt: 3 },
    happy: { head: [30.9, 5], eyes: [32.2, 14.8], neck: [33.4, 37.6], width: 33, tilt: -5 },
  },
  'pet:raven': {
    idle: { head: [32.9, 10.8], eyes: [36, 21.1], neck: [33.9, 38.5], width: 28, tilt: 0 },
    asleep: { head: [40.2, 22.3], eyes: [41.1, 31.5], neck: [36.4, 46.1], width: 24, tilt: 11 },
    happy: { head: [29.3, 13.5], eyes: [31.8, 21.9], neck: [30.1, 36.1], width: 23, tilt: 0 },
  },
  'pet:phoenix': {
    idle: { head: [33.1, 14.8], eyes: [36, 25.8], neck: [33.1, 36.5], width: 23, tilt: 0 },
    asleep: { head: [39.8, 21.6], eyes: [40.7, 33], neck: [36, 43], width: 23, tilt: 10 },
    happy: { head: [31.8, 17.7], eyes: [35.3, 27.8], neck: [33.2, 37.9], width: 21, tilt: -4 },
  },
};
