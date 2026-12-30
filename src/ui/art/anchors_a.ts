import type { Anchors } from './anchors';

/*
 * Misurati sulle figure ingrandite, una posa alla volta. Chi non ha una testa
 * vera ne ha una di comodo: il libro porta il cappello a cavallo della piega,
 * il fuoco lo calza a meta' fiamma, cosi' la punta ci finisce dentro invece di
 * reggerlo in bilico.
 */
export const ANCHORS_A: Readonly<Record<string, Anchors>> = {
  'pet:tome': {
    idle: { head: [33, 8.5], eyes: [34.6, 22.8], neck: [33, 44], width: 36, tilt: 0 },
    asleep: { head: [38, 27.5], eyes: [36, 45], neck: [34, 55.5], width: 34, tilt: -1 },
    happy: { head: [33.5, 8.5], eyes: [33.8, 23.5], neck: [33, 46.5], width: 37, tilt: 0 },
  },
  'pet:cat': {
    idle: { head: [36.8, 13.5], eyes: [39.6, 27], neck: [38, 42.5], width: 27, tilt: 0 },
    asleep: { head: [38.4, 30.5], eyes: [41.3, 44.3], neck: [36, 56], width: 27, tilt: 6 },
    happy: { head: [37.4, 14.5], eyes: [39.7, 27], neck: [38, 43], width: 27, tilt: -5 },
  },
  'pet:owl': {
    idle: { head: [32.5, 12.5], eyes: [34.6, 26.6], neck: [32.5, 40], width: 35, tilt: 0 },
    /* Dorme gia' col berretto da notte: gli altri cappelli ci vanno sopra */
    asleep: { head: [34, 18.5], eyes: [34.2, 32.5], neck: [33.5, 45], width: 37, tilt: 0 },
    happy: { head: [32.5, 12.5], eyes: [33.7, 26.3], neck: [32.5, 42], width: 33, tilt: 0 },
  },
  'pet:dragonling': {
    idle: { head: [32.5, 15], eyes: [37.7, 24.5], neck: [31, 39.5], width: 28, tilt: 0 },
    asleep: { head: [38.4, 31], eyes: [42.8, 42.8], neck: [38, 56], width: 28, tilt: 5 },
    happy: { head: [30, 16.5], eyes: [36, 25.5], neck: [31, 40], width: 27, tilt: -7 },
  },
  'pet:ghostling': {
    idle: { head: [32.5, 7], eyes: [35, 25.2], neck: [32.5, 46], width: 32, tilt: 0 },
    /* Col libro a tetto sulla testa: si sta in cima al colmo */
    asleep: { head: [34, 10.5], eyes: [35, 34.5], neck: [33.5, 52], width: 28, tilt: 0 },
    happy: { head: [31.6, 7], eyes: [34.6, 25.8], neck: [31.5, 43], width: 31, tilt: 0 },
  },
  'pet:golem': {
    /* In festa ha un fiore in testa: il cappello scende quanto basta a coprirlo */
    idle: { head: [32.8, 7.5], eyes: [34, 27.5], neck: [32.8, 42.5], width: 34, tilt: 0 },
    asleep: { head: [32, 18], eyes: [34, 38], neck: [32.5, 54], width: 32, tilt: 1 },
    happy: { head: [32.6, 11], eyes: [33.7, 28.3], neck: [32.6, 43], width: 32, tilt: 0 },
  },
  'pet:fire': {
    idle: { head: [32.5, 18.5], eyes: [34, 41.3], neck: [33.5, 54.5], width: 31, tilt: 0 },
    asleep: { head: [34.5, 29], eyes: [34, 44.5], neck: [34, 53.5], width: 30, tilt: 3 },
    happy: { head: [32.5, 18], eyes: [33.4, 38], neck: [33, 54.5], width: 30, tilt: 0 },
  },
  'pet:slime': {
    idle: { head: [37, 13.5], eyes: [36.4, 34.6], neck: [33.5, 48], width: 29, tilt: 2 },
    asleep: { head: [37, 32.5], eyes: [35.7, 45], neck: [32, 56.5], width: 30, tilt: 3 },
    happy: { head: [35.5, 11], eyes: [34.2, 30.3], neck: [32.5, 48.5], width: 27, tilt: 2 },
  },
};
