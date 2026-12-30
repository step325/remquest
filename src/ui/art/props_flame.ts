import { type Art, art, type Shape } from './art';
import { disc, fill, line, outline } from './props_base';

/*
 * La fiamma della serie di giorni. I ceppi non cambiano mai e le lingue si':
 * animata a scatti, e' il fuoco a muoversi e non la figura a saltare.
 */

interface Tongues {
  readonly outer: string;
  readonly mid: string;
  readonly inner: string;
  readonly core: string;
  /** Il lato in ombra della fiamma grande */
  readonly shade: string;
  readonly embers: string;
}

const LOG_BACK = 'M7 51L10 47.4L57 54.4L56 60H52L7 55.4Z';
const LOG_FRONT = 'M57 51L54 47.4L7 54.4L8 60H12L57 55.4Z';

const logs: readonly Shape[] = [
  outline(LOG_BACK + LOG_FRONT, 3.6),
  fill(LOG_BACK, 'woodDark'),
  line('M11 48.8L24 50.8', 'woodMid', 1.4),
  // La riga scura stacca il ceppo davanti da quello dietro
  line('M55 47.8L8 54.8', 'void', 2.4),
  fill(LOG_FRONT, 'woodMid'),
  line('M53.4 49L14 55', 'woodLight', 1.4),
  line('M50 53L40 54.4M33 55.4L22 56.8', 'woodDark', 1.2),
  fill('M7 54.4L11 53.8L13.6 56.6L13 60H8L6.4 57.6Z', 'woodLight'),
  fill('M8.6 56.2L10.4 55.8L11.8 57.2L11.4 58.6H9.2Z', 'wood'),
];

const flame = (t: Tongues): Art =>
  art([
    outline(t.outer),
    outline(t.embers, 2.4),
    fill(t.outer, 'flame'),
    fill(t.shade, 'flameDark'),
    fill(t.mid, 'flameLight'),
    fill(t.inner, 'gold'),
    fill(t.core, 'boneLight'),
    fill(t.embers, 'gold'),
    ...logs,
  ]);

export const FLAME_ART: readonly Art[] = [
  flame({
    outer: 'M17 54C7 47 6 36 13 28C15 25 15 21 13 16C20 19 23 24 24 30C28 22 26 13 34 4C35 14 45 20 45 31C48 28 49 24 48 18C56 27 60 44 47 54Z',
    shade: 'M48 18C56 27 60 44 47 54H38C48 48 50 40 48 31C48 28 49 24 48 18ZM34 4C35 14 45 20 45 31L42 36C41 25 33 19 34 4Z',
    mid: 'M20 54C12 47 13 39 18 33C21 35 23 38 24 41C29 34 27 27 32 18C33 27 40 31 39 41C42 40 43 37 43 34C49 42 47 50 42 54Z',
    inner: 'M23 53.4C18 46.1 20 40 23 36.3C26 38.8 26 41.2 27 43.6C31 37.5 30 31.4 32 24.1C35 32.7 38 37.5 37 43.6L40 40C42 46.1 40 51 38 53.4Z',
    core: 'M27 53.4C25 48 27 45.3 28 43.3L30 45.3C32 41.2 31 38.5 32 34.5C35 41.2 37 46.6 34 53.4Z',
    embers: disc(21, 9, 1.6),
  }),
  flame({
    outer: 'M17 54C6 48 7 38 11 31C13 27 12 25 9 21C17 22 22 26 24 32C27 25 23 15 28 6C32 14 44 18 44 31C48 27 51 20 53 13C58 26 60 45 47 54Z',
    shade: 'M53 13C58 26 60 45 47 54H38C49 47 50 38 49 29C51 25 52 19 53 13ZM28 6C32 14 44 18 44 31L41 36C40 24 28 20 28 6Z',
    mid: 'M20 54C12 48 12 41 16 35C20 36 22 39 24 42C28 35 25 28 28 20C31 28 39 31 39 41C43 38 45 34 46 29C50 40 48 50 42 54Z',
    inner: 'M23 53.4C17 47.3 19 41.2 21 37.5C25 38.8 26 42.4 27 43.6C31 37.5 28 32.7 29 25.3C34 32.7 38 36.3 37 43.6C39 41.2 40 38.8 41 36.3C43 44.9 41 51 38 53.4Z',
    core: 'M27 53.4C24 48 26 45.3 27 42.6L30 45.3C32 41.2 30 38.5 30 34.5C35 39.9 37 46.6 34 53.4Z',
    embers: disc(40, 9, 1.8),
  }),
  flame({
    outer: 'M17 54C8 47 7 37 14 29C17 25 18 18 16 11C23 16 26 23 25 30C30 26 33 19 39 9C39 18 46 23 45 33C49 31 51 28 53 24C57 34 57 47 47 54Z',
    shade: 'M53 24C57 34 57 47 47 54H38C47 49 50 42 49 32C51 30 52 27 53 24ZM39 9C39 18 46 23 45 33L42 37C42 27 36 21 39 9Z',
    mid: 'M20 54C13 47 14 39 19 33C21 30 21 27 21 24C25 30 26 36 25 41C31 37 32 30 36 23C36 30 41 34 40 42C43 41 45 39 46 37C48 44 47 50 42 54Z',
    inner: 'M23 53.4C18 46.1 21 40 23 35.1C26 38.8 27 41.2 27 44.9C32 40 32 35.1 35 29C35 35.1 38 38.8 37 44.9L41 41.2C42 47.3 40 51 38 53.4Z',
    core: 'M27 53.4C25 48 26 45.3 27 42.6L29 46C32 42.6 32 39.9 34 35.8C35 41.2 37 46.6 34 53.4Z',
    embers: `${disc(29, 8, 1.8)}${disc(50, 13, 1.4)}`,
  }),
  flame({
    outer: 'M17 54C6 47 8 36 12 30C13 27 12 23 10 18C18 20 23 26 23 32C28 26 31 15 37 5C41 15 47 21 46 32C49 29 50 26 50 22C57 31 58 46 47 54Z',
    shade: 'M50 22C57 31 58 46 47 54H38C48 48 50 41 48.5 30C49.5 27 50 25 50 22ZM37 5C41 15 47 21 46 32L42 37C43 25 36 19 37 5Z',
    mid: 'M20 54C11 47 13 40 16 34C20 35 22 39 23 42C29 36 30 28 35 19C37 28 41 32 40 42C43 41 44 38 45 35C49 43 48 50 42 54Z',
    inner: 'M23 53.4C18 46.1 19 41.2 21 37.5C24 38.8 26 42.4 26 44.9C31 38.8 31 32.7 34 25.3C35 33.9 39 38.8 37 44.9L41 40C43 46.1 41 51 38 53.4Z',
    core: 'M27 53.4C24 48 26 45.3 27 43.3L29 46C32 42.6 32 38.5 33 34.5C35 41.2 37 46.6 34 53.4Z',
    embers: disc(24, 13, 1.6),
  }),
];
