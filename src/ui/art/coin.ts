import { type Art, art } from './art';

/**
 * La moneta vive a 14 pixel: tre masse e una tacca, niente incisioni.
 * I particolari a quella misura diventano sporco.
 */
export const COIN_ART: Art = art([
  { d: 'M22 2H42L56 13L62 25V39L56 51L42 62H22L8 51L2 39V25L8 13Z', fill: 'void' },
  { d: 'M24 7H40L52 16L57 27V38L52 48L40 57H24L12 48L7 38V27L12 16Z', fill: 'goldMid' },
  { d: 'M24 7H40L48 13L16 50L12 48L7 38V27L12 16Z', fill: 'goldLight' },
  { d: 'M26 13H38L47 20L51 28V37L47 44L38 51H26L17 44L13 37V28L17 20Z', fill: 'gold' },
  { d: 'M26 19H39V46H26Z', fill: 'goldDark' },
  { d: 'M31 24H39V46H31Z', fill: 'goldLight' },
]);
