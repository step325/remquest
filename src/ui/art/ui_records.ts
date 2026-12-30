/** Le icone di due imprese: i giorni di ripasso e il primo volume del bestiario. */

import { type Art, art } from './art';
import { fill, line, outline } from './props_base';

const SHEET = 'M6 11H58V59H6Z';
const RINGS = 'M18 5V16M46 5V16';

/** Giorni di ripasso: contano anche sparsi, quindi un mese con qualche spunta */
export const CALENDAR_ART: Art = art([
  outline(SHEET),
  line(RINGS, 'void', 9),
  fill(SHEET, 'boneLight'),
  fill('M52 24H58V59H6V54H52Z', 'bone'),
  fill('M6 11H58V25H6Z', 'blood'),
  fill('M6 21H58V25H6Z', 'bloodMid'),
  line('M7.4 20V12.4H56', 'bloodLight', 1.8),
  line(RINGS, 'steelLight', 4.4),
  fill('M12 30H21V38H12ZM39 30H48V38H39ZM25.5 43H34.5V51H25.5Z', 'leafMid'),
  fill('M12 30H21L12 38ZM39 30H48L39 38ZM25.5 43H34.5L25.5 51Z', 'leaf'),
  fill('M25.5 30H34.5V38H25.5ZM12 43H21V51H12ZM39 43H48V51H39Z', 'boneDark'),
]);

const TOME = 'M10 9L16 4H54V55L49 60H16L10 55Z';

/** Primo volume del bestiario: un tomo verde col teschio in copertina */
export const VOLUME_ART: Art = art([
  outline(TOME),
  fill('M13 48H52V58H16L13 55Z', 'bone'),
  line('M18 53H50', 'boneDark', 2),
  fill('M16 4H54V49H18Q13 49 10 53V9Z', 'leafMid'),
  fill('M54 24V49H28Z', 'leafDark'),
  fill('M16 4H21V49H18Q13 49 10 53V9Z', 'leafDark'),
  line('M11.6 47V9.8L16.8 5.4H52', 'leafLight', 1.8),
  outline('M28 17L33 12H43L48 17V28L44 32V38H32V32L28 28Z', 3),
  fill('M28 17L33 12H43L48 17V28L44 32V38H32V32L28 28Z', 'boneLight'),
  fill('M43 12L48 17V28L44 32V38H39L43 29Z', 'bone'),
  fill('M31 20H36.4V26L32 27ZM45 20H39.6V26L44 27Z', 'void'),
  line('M36 34V38M40 34V38', 'void', 1.8),
  fill('M46 4H54V12ZM54 41V49H46Z', 'gold'),
]);
