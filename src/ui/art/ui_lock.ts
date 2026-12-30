/** Il lucchetto delle pagine ancora chiuse. */

import { type Art, art } from './art';

export const LOCK_ART: Art = art([
  { d: 'M16 31V21C16 10 23 3 32 3S48 10 48 21V31H54V60H10V31Z', fill: 'void' },
  // Arco: ferro tondo, luce a sinistra e ombra dentro
  { d: 'M18 32V21C18 12 24 5 32 5S46 12 46 21V32H39V21C39 16 36 12 32 12S25 16 25 21V32Z', fill: 'steel' },
  { d: 'M41 32V21C41 14 37 9 32 9L32 5C40 5 46 12 46 21V32Z', fill: 'steelMid' },
  { d: 'M20 31V21C20 14 25 8 31 7', stroke: 'steelLight', width: 2 },
  { d: 'M25 31V28H18V31ZM46 31V28H39V31Z', fill: 'steelDark' },
  // Corpo in ottone
  { d: 'M12 33H52V58H12Z', fill: 'goldMid' },
  { d: 'M12 33H45L38 58H12Z', fill: 'gold' },
  { d: 'M12 52H52V58H12ZM48 33H52V58H48Z', fill: 'goldDark' },
  { d: 'M12 33H52V36H12ZM12 33H15V54H12Z', fill: 'goldLight' },
  { d: 'M12 39.5H52M12 50H52', stroke: 'goldDark', width: 1.4 },
  // Borchie agli angoli
  { d: 'M16 36.5H19V39H16ZM45 36.5H48V39H45ZM16 53H19V55.5H16ZM45 53H48V55.5H45Z', fill: 'woodDark' },
  { d: 'M16 36.5H17.5V37.8H16ZM45 36.5H46.5V37.8H45Z', fill: 'white' },
  // Toppa, con il segno delle chiavi sbagliate
  { d: 'M32 37L39 41V49L35.5 54H28.5L25 49V41Z', fill: 'goldDark' },
  { d: 'M32 39L37 42V48.5L34.5 52H29.5L27 48.5V42Z', fill: 'goldMid' },
  { d: 'M32 40.5C34.2 40.5 35.8 42 35.8 44C35.8 45.4 35 46.5 34 47L35 51.5H29L30 47C29 46.5 28.2 45.4 28.2 44C28.2 42 29.8 40.5 32 40.5Z', fill: 'void' },
  { d: 'M38 43L42 41M38.5 46.5L42.5 47.5M21 44L18.5 46.5', stroke: 'woodMid', width: 1 },
]);
