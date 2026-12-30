/** Le insegne di Compagno e Battaglia: si leggono a 40 pixel, si guardano a 64. */

import { type Art, art } from './art';
import { disc, fill, line, outline } from './props_base';

const NEST = 'M4 45L12 40H52L60 45L57 54L48 60H16L7 54Z';
const SHELL = 'M15.5 35L20 40L25 35L30.5 41L36 35.5L41 40.5L46 35L48.5 36Q50 48 43 55H21Q14 48 15.5 35Z';
const CAP = 'M14.6 23Q17 4.6 32 3Q46 3.4 49.6 19L44.4 17.4L40 23L34.6 18.6L29 24.6L24 20L19 26Z';
const HEAD = 'M18.6 25Q22 15 33 15Q45 15 45.6 25L46.4 36L41 42H23L17.4 36Z';

/** Compagno: l'uovo che si schiude, e chi c'e' dentro ha gia' trovato un cappello */
const HATCH: Art = art([
  outline(NEST + SHELL + CAP + HEAD + 'M9 42L3 37M55 42L61 38M12 58L6 61'),
  // Il fondo del nido, dietro all'uovo
  fill('M12 40H52L56 45H8Z', 'woodDark'),
  fill(HEAD, 'leafMid'),
  fill('M18.6 25Q22 15 33 15Q37 15 40 16.6L28 26L22 40L17.4 36Z', 'leaf'),
  fill('M45.6 25L46.4 36L41 42H33L42 34L43 22Z', 'leafDark'),
  // Squame sulle guance e narici
  line('M19.6 33.4L21.4 34.6L20.4 36.4M43.4 32.6L41.8 34.2L43 36M22.6 37L24.2 38', 'leafDark', 1),
  line('M19.4 27.4L20.4 24.6L22 23.4', 'leafLight', 1.2),
  fill('M30.8 32.6H31.8V33.6H30.8ZM33.6 32.6H34.6V33.6H33.6Z', 'void'),
  line('M29.8 36L32.6 37.6L35.6 36', 'void', 1.3),
  fill('M19 34.4H22V36H19ZM43 34.4H45.6V36H43Z', 'bloodLight'),
  // L'ombra del guscio cade sulla fronte
  fill('M18.6 25L19 26L24 20L29 24.6L34.6 18.6L40 23L44.4 17.4L45.4 24L40 27L34.6 22.4L29 28.4L24 24L19 29.6L18 29Z', 'leafDark', 0.75),
  // Occhi: uno guarda te, l'altro anche
  fill('M22 28.4L25 26H28.4L30.4 28.4V32.4L28 34.6H24.6L22 32.4ZM35 28.4L37.4 26H40.6L43 28.4V32.4L40.6 34.6H37.2L35 32.4Z', 'void'),
  fill('M23 28.8L25.4 27H28L29.4 28.8V32L27.6 33.6H25L23 32ZM36 28.8L37.8 27H40.2L42 28.8V32L40.2 33.6H37.6L36 32Z', 'goldLight'),
  fill('M25.6 27H28.2L29 29V32L27.8 33.6H26.2L25.2 32V29ZM37.8 27H40.2L41 29V32L40 33.6H38.4L37.2 32V29Z', 'void'),
  fill('M26 28H27.6V29.6H26ZM38.2 28H39.8V29.6H38.2Z', 'white'),
  // Il guscio di sopra, portato come un elmo
  fill(CAP, 'bone'),
  fill('M14.6 23Q17 4.6 32 3Q36 3 39 4.4Q26 7 22 21.6L19 26Z', 'boneLight'),
  fill('M42 5.6Q48 10 49.6 19L44.4 17.4L40 23L38.4 21.6Q44.4 14 42 5.6Z', 'boneDark'),
  line('M17.6 18Q20 8 28.6 5.2', 'white', 1.4),
  fill('M27 9L31.4 8L33 11.6L29.6 14.4L26 12.6ZM38 11.4L41 12L41.4 15.2L38.8 16L36.8 14ZM20.4 15.4L22.8 15L23 17.8L20.6 18.6Z', 'skyMid'),
  fill('M27 9L31.4 8L32 9.6L27.4 12L26.2 12ZM38 11.4L40 11.8L37.6 14.4L36.8 14ZM20.4 15.4L22.4 15L20.6 17.4Z', 'sky'),
  line('M33 3.4L34.4 6.4L32.8 8M44.4 17.4L43 14.6L44.6 12.4', 'boneDark', 1),
  line('M19 26L24 20L29 24.6L34.6 18.6L40 23L44.4 17.4L49.4 19', 'boneLight', 1),
  // Il guscio di sotto
  fill(SHELL, 'bone'),
  fill('M15.5 35L20 40L25 35L28 38.4Q22 45 24 55H21Q14 48 15.5 35Z', 'boneLight'),
  fill('M46 35L48.5 36Q50 48 43 55H35Q45 49 44 37.2Z', 'boneDark'),
  line('M16 36L20 40.4L25 35.6L30.5 41.4L36 36L41 41L46 35.6L48 36.4', 'white', 1.2),
  line('M30.5 41.4L29.4 44.6L31.4 46.6L30.6 49M41 41L42 43.6L40.6 45M20 40.4L20.6 42.6', 'boneDark', 1.2),
  fill('M33.4 44L37 43L39.4 46L37 49L33.6 48ZM22 46L24.6 45.4L25.6 48.4L23 49.4ZM18 41.4L19.6 42.6L19 45L17.2 44.6Z', 'skyMid'),
  fill('M33.4 44L37 43L38 44.2L34.2 47L33.6 47ZM22 46L24.4 45.4L22.6 48Z', 'sky'),
  // Le zampette aggrappate al bordo
  fill('M22.4 38.6L25 37L27.6 38.6V42L26.4 43.4L25 42.2L23.6 43.4L22.4 42ZM37.4 39L40 37.4L42.4 39V42.4L41.2 43.6L40 42.4L38.6 43.6L37.4 42.4Z', 'void'),
  fill('M23.4 39L25 38L26.6 39V41.4H23.4ZM38.4 39.4L40 38.4L41.4 39.4V41.8H38.4Z', 'leaf'),
  // La paglia davanti
  fill('M4 45L12 48L22 50.4H42L52 48L60 45L57 54L48 60H16L7 54Z', 'wood'),
  fill('M4 45L12 48L22 50.4H30L18 60H16L7 54Z', 'woodLight'),
  fill('M60 45L57 54L48 60H38L50 53Z', 'woodMid'),
  line('M6 48L20 53L34 52M10 55L26 56.6L44 54M20 59L34 56L50 57M30 53.4L46 51.4L57 48.6', 'woodDark', 1.3),
  line('M8 50.4L18 54.6L29 54.4M15 57.4L24 58.4M35 54.6L47 53L54 51', 'goldLight', 1.2),
  line('M12 58L6 61M9 42L3 37M55 42L61 38M9 47L4 50.6', 'woodLight', 1.6),
  // Una piuma lasciata da chi c'era prima
  fill('M49 57L51 49L57 42.6L60.6 41L59.6 46L55 52.6L50.6 57.4Z', 'void'),
  fill('M50.6 55L52.4 49.6L57.4 44L59.2 43L58.4 46L54.4 51.6Z', 'bloodLight'),
  fill('M50.6 55L54.4 51.6L58.4 46L59.2 43L55 48.6Z', 'blood'),
  line('M49.4 57L52.6 51.6L58.4 44', 'white', 0.8),
]);

const BLADE = 'M6 2L14 4.6L45 40L40.4 44.6L4.6 11Z';
const HILT = 'M36 47.6L48.6 36L52 39.4L48.8 43L58 52.4L60 53V59L55 60.6L52.4 57.4L43.6 48L39.6 51.4Z';
const mirror = (d: string): string => {
  // I tracciati delle spade sono in coordinate assolute e solo M, L, H, V, Z
  const tokens = d.match(/[MLHVZ]|-?[\d.]+/g) ?? [];
  let command = '';
  let isX = true;
  return tokens
    .map((token) => {
      if (/[A-Z]/.test(token)) {
        command = token;
        isX = true;
        return token;
      }
      const flips = command === 'H' || (command !== 'V' && isX);
      isX = !isX;
      return ` ${flips ? Math.round((64 - Number(token)) * 10) / 10 : token}`;
    })
    .join('');
};
const both = (d: string): string => d + mirror(d);

/** Battaglia: lo scudo di chi e' gia' stato la', con la freccia ancora dentro */
const SHIELD: Art = art([
  outline(both(BLADE + HILT) + disc(32, 34, 21), 3.6),
  // Le due spade: la luce viene da sinistra, quindi non sono speculari nei toni
  fill(BLADE, 'steelLight'),
  fill('M6 2L45 40L40.4 44.6L4.6 11Z', 'steel'),
  line('M7.6 5L42 39.4', 'steelMid', 1.2),
  line('M9 3.6L30 27', 'white', 1.2),
  fill('M19 9.6L22 13.4L18.6 12.6ZM9.6 15L13 18.8L10 17.4Z', 'void'),
  fill(mirror(BLADE), 'steel'),
  fill(mirror('M6 2L45 40L40.4 44.6L4.6 11Z'), 'steelLight'),
  line(mirror('M7.6 5L42 39.4'), 'steelMid', 1.2),
  line('M59 9.6L38 30', 'white', 1),
  fill('M48 7.4L45.4 13L49.6 11.4Z', 'void'),
  // Else, manici e pomoli
  fill(both('M36 47.6L48.6 36L52 39.4L39.6 51.4Z'), 'goldMid'),
  fill('M36 47.6L48.6 36L49.8 37.2L37.4 49ZM28 47.6L15.4 36L12 39.4L13.2 40.6L15.6 38.2L26.8 48.8Z', 'gold'),
  fill(both('M46 45.4L48.8 43L57 51.4L54 54.4Z'), 'woodMid'),
  line(both('M47.4 47.8L50.6 45M50 50.4L53 47.4M52.4 53L55.4 50'), 'woodDark', 1.4),
  line(both('M48.4 44.4L56 52'), 'wood', 1),
  fill(both('M53 55.4L57.4 51.4L60 53V59L55 60.6Z'), 'goldMid'),
  fill('M55 55.4L57.6 53L59 54V56ZM6.6 53L4 54V57.4Z', 'goldLight'),
  // Il cerchione di ferro
  fill(disc(32, 34, 20.4), 'steelMid'),
  fill('M12 38A20.4 20.4 0 0 1 46 19L42 24A14.6 14.6 0 0 0 18 38Z', 'steel'),
  fill('M52.4 34A20.4 20.4 0 0 1 20 50.6L23 45.6A15 15 0 0 0 47 35Z', 'steelDark'),
  line('M14 30.4A18.6 18.6 0 0 1 34 15.4', 'steelLight', 1.6),
  // Il campo di legno dipinto a quarti
  fill(disc(32, 34, 15.8), 'void'),
  fill(disc(32, 34, 14.8), 'blood'),
  fill('M32 19.2A14.8 14.8 0 0 0 17.2 34H32ZM32 48.8A14.8 14.8 0 0 0 46.8 34H32Z', 'bone'),
  fill('M32 19.2A14.8 14.8 0 0 1 46.8 34H32Z', 'bloodMid'),
  fill('M32 48.8A14.8 14.8 0 0 0 46.8 34L43 34.6Q41 43 32 45Z', 'boneDark'),
  line('M18.8 32.4A13.6 13.6 0 0 1 30.6 20.6', 'boneLight', 1.6),
  line('M18.6 36Q20.4 44.6 30 47.2', 'bloodLight', 1.2),
  line('M24.4 22V33M39.6 22.4V33M24.4 35V46M39.6 35V45.6', 'woodDark', 0.9),
  line('M27 23.6V28M22 27V31M36.4 24V27.6M42.6 28V31.4M27.4 40V44.6M36.6 40.4V45', 'woodMid', 0.8),
  // Le bande in croce
  fill('M29.8 19H34.2V49H29.8ZM17 31.8H47V36.2H17Z', 'steelMid'),
  fill('M29.8 19H31.4V49H29.8ZM17 31.8H47V33.2H17Z', 'steelLight'),
  // Rivetti
  fill([disc(32, 16.6, 1.6), disc(32, 51.4, 1.6), disc(14.6, 34, 1.6), disc(49.4, 34, 1.6), disc(19.6, 21.6, 1.6), disc(44.4, 21.6, 1.6), disc(19.6, 46.4, 1.6), disc(44.4, 46.4, 1.6)].join(''), 'void'),
  fill([disc(31.7, 16.2, 1), disc(31.7, 51, 1), disc(14.3, 33.6, 1), disc(49, 33.6, 1), disc(19.3, 21.2, 1), disc(44, 21.2, 1), disc(19.3, 46, 1), disc(44, 46, 1)].join(''), 'steelLight'),
  // L'umbone d'oro
  fill(disc(32, 34, 7), 'void'),
  fill(disc(32, 34, 6), 'goldMid'),
  fill('M26 34A6 6 0 0 1 36 29.6L28 38.4A6 6 0 0 1 26 34Z', 'gold'),
  fill('M38 34A6 6 0 0 1 28.4 38.8Q35.6 38.6 38 34Z', 'goldDark'),
  fill('M28.6 31.4L31.6 29.6L30.6 32.4L28.4 34Z', 'white'),
  // Lo squarcio, e la freccia che nessuno ha ancora tolto
  fill('M19.4 39L28.6 46.4L27 46.6L19 40.6Z', 'void'),
  line('M20.6 41.6L26.8 46.6', 'woodLight', 0.8),
  line('M41 40L52.4 27.4', 'void', 4),
  line('M41 40L52.4 27.4', 'woodLight', 1.8),
  fill('M38.6 42.6L40 38.4L43 41.2Z', 'steelLight'),
  fill('M50 27.6L55 19.6L57.6 21L56.4 24.6L60 24L60.6 26.8L52.6 30.4Z', 'void'),
  fill('M51.4 27.4L55.4 21.4L55 26Z', 'bloodLight'),
  fill('M52.4 28.6L55.8 26L59.2 25.8L53.4 29Z', 'blood'),
]);

export const SIGNS_A = { compagno: HATCH, battaglia: SHIELD } as const;
