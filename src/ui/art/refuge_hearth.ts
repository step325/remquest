/** Porta e camino: i due pezzi della stanza che restano dove sono. */

import type { Shape } from './art';
import { fill, line, outline } from './props_base';
import { stones } from './refuge_masonry';

const DOOR = 'M104 141V80L109 72L117 67.4H129L137 72L142 80V141Z';

export const DOOR_SHAPES: readonly Shape[] = [
  // Conci dell'arco
  fill('M97 142V79L103 69L114 62H132L143 69L149 79V142Z', 'void'),
  fill('M98.6 97H104V108H98.6ZM98.6 122H104V133H98.6ZM142 97H147.4V108H142ZM142 122H147.4V133H142ZM99 80L104 71L109 74L104.6 81ZM142 71L147 80L141.4 81L137 74Z', 'steelMid'),
  fill('M98.6 109.4H104V120.6H98.6ZM98.6 134.4H104V141H98.6ZM142 109.4H147.4V120.6H142ZM142 134.4H147.4V141H142ZM98.6 82.4H104V95.6H98.6ZM142 82.4H147.4V95.6H142ZM105 70L114 64L116.4 69L110 73ZM132 64L141 70L136 73L129.6 69Z', 'steel'),
  fill('M115.6 63.4H130.4L128.4 69H117.6Z', 'steelLight'),
  line('M99.4 94V83.4M99.4 119V110.4M106.4 70L113.6 65.4M100 79.6L104 72.4M142.8 94V83.4M142.8 119V110.4', 'steelLight', 0.9),
  // Assi del battente
  fill(DOOR, 'void'),
  fill('M106 141V81L110.4 73.6L117.4 69.4H122V141ZM123.4 69.4H128.6L135.6 73.6L140 81V141H123.4Z', 'woodMid'),
  fill('M106 141V81L110.4 73.6L113 72V141ZM123.4 69.4H128.6L131 70.8V141H123.4Z', 'wood'),
  line('M113.8 72V141M131.8 72V141', 'woodDark', 1.4),
  line('M107 140V81.4L111 74.6M124.4 140V70.6', 'woodLight', 0.9),
  line('M109.6 92V104M118 88V96M117 112V126M127.6 104V116M136 90V100M135.4 118V130M110 118V128', 'woodDark', 0.8),
  // Bandelle e chiodi
  fill('M105 84H121L125 87L121 90H105ZM105 122H121L125 125L121 128H105Z', 'void'),
  fill('M105 85.2H120.6L123 87L120.6 88.8H105ZM105 123.2H120.6L123 125L120.6 126.8H105Z', 'steelMid'),
  line('M106 85.8H120M106 123.8H120', 'steelLight', 0.8),
  line('M109 87.4V87.6M115 87.4V87.6M109 125.4V125.6M115 125.4V125.6', 'steelLight', 1.4),
  // Spioncino con la grata: fuori e' buio
  fill('M125.6 78H136.4V90.6H125.6Z', 'void'),
  fill('M127 79.4H135V89.2H127Z', 'skyDark'),
  line('M129.6 79V89.6M132.4 79V89.6', 'steelLight', 1),
  // Anello e serratura
  line('M134.6 106.6A3 3 0 1 1 134.5 106.6', 'void', 3.4),
  line('M134.6 106.6A3 3 0 1 1 134.5 106.6', 'gold', 1.5),
  fill('M133 103.6H136.4V106.8H133Z', 'goldMid'),
  fill('M133.6 116L135 114.6L136.4 116L136 119.6H134Z', 'void'),
  // Ferro di cavallo e zerbino
  line('M119 98.6Q117 107 122.6 107T126 98.6', 'void', 4),
  line('M119 98.6Q117 107 122.6 107T126 98.6', 'steelLight', 1.9),
  outline('M100 143H146L149 151H97Z', 2),
  fill('M100 143H146L149 151H97Z', 'leafDark'),
  fill('M100 143H146L146.6 144.6H99.4Z', 'leafMid'),
  line('M104 146.4H142M102.4 148.8H143.6', 'leafMid', 0.9),
];

const FRAME = 'M160 148V98L166 90L176 86H200L210 90L216 98V148Z';

/** La canna sale dietro i trofei: sulla cappa ci sta la mensola */
export const HEARTH_SHAPES: readonly Shape[] = [
  outline('M164 12H212V74H164Z', 3),
  ...stones({
    box: [164, 12, 48, 62], row: 9, wide: [10, 18], seed: 23,
    tones: ['steelMid', 'steelDark', 'steelMid'], joint: 'void', light: 'steel', shade: 'night',
  }),
  outline('M152 78H224V150H152Z', 3),
  ...stones({
    box: [152, 80, 72, 70], row: 10, wide: [10, 16], seed: 91,
    tones: ['steelMid', 'steel', 'steelMid'], joint: 'void', light: 'steelLight', shade: 'steelDark',
  }),
  // Bocca: nero, mattoni in fondo scaldati dal fuoco
  fill(FRAME, 'void'),
  fill('M164 148V99L169 93L178 90H198L207 93L212 99V148Z', 'bloodDark'),
  line('M165 104H211M165 114H211M165 124H211M165 134H211M178 90V104M196 90V104M171 104V114M188 104V114M204 104V114M178 114V124M197 114V124M171 124V134M206 124V134', 'void', 1.4),
  fill('M172 148L176 116L188 106L201 116L205 148Z', 'flameDark', 0.55),
  // Fuliggine sull'architrave
  fill('M174 86L180 80L188 82L196 79L203 86Z', 'void', 0.5),
  // Paiolo appeso
  line('M188 88V96M182 104Q182 96 188 96T194 104', 'void', 2.6),
  line('M188 88V96M182 104Q182 96 188 96T194 104', 'steel', 1.1),
  outline('M179.6 103H196.4L195 112L191 115H185L181 112Z', 2),
  fill('M179.6 103H196.4L195 112L191 115H185L181 112Z', 'steelDark'),
  fill('M179.6 103H196.4V105H179.6Z', 'steelMid'),
  line('M182.4 107V111', 'steel', 1.2),
  // Mensola
  fill('M146 71H230V82H227L224 86H152L149 82H146Z', 'void'),
  fill('M147.6 72.6H228.4V79H147.6Z', 'wood'),
  fill('M147.6 72.6H228.4V74.4H147.6Z', 'woodLight'),
  fill('M151 80.4H225L223 84.4H153Z', 'woodMid'),
  line('M154 77H172M180 76.6H194M203 77.2H221M160 82.6H170M200 82.6H214', 'woodDark', 0.9),
  // Zoccolo del focolare
  fill('M146 146H230L234 156H142Z', 'void'),
  fill('M147.4 147.4H228.6L231.6 154.4H144.4Z', 'steelMid'),
  fill('M147.4 147.4H228.6L229.2 149H146.8Z', 'steelLight'),
  line('M168 148L166.6 154.4M190 148V154.4M212 148L213.4 154.4', 'void', 1.2),
  // Attizzatoio appoggiato
  line('M220 100L226 146', 'void', 3.4),
  line('M220 100L226 146', 'steel', 1.5),
  line('M219.4 98.6A2 2 0 1 1 219.5 98.7', 'gold', 1.4),
];

/** Alari e ceppi: stanno davanti alla fiamma */
export const LOG_SHAPES: readonly Shape[] = [
  outline('M172 138L202 143V148L172 144ZM204 137L174 143V148L204 143Z', 2),
  fill('M204 137L174 143V148L204 143Z', 'woodMid'),
  fill('M172 138L202 143V148L172 144Z', 'wood'),
  line('M174 139.6L200 144', 'woodLight', 1),
  line('M180 142.6L188 144M192 145L198 146', 'woodDark', 1),
  fill('M200 142.4L204 143.2V148.6L200 148Z', 'boneDark'),
  line('M178 146.4L184 145.6M190 141.8L195 140.6', 'flame', 1.3),
  line('M168 148H208', 'void', 2),
  line('M170 147.4H174M178 148H183M188 147.4H191M197 148H203', 'flame', 1.3),
  line('M169 149V139M207 149V139', 'void', 3.8),
  line('M169 148V139.4M207 148V139.4', 'steel', 1.6),
  line('M169 138V138.2M207 138V138.2', 'goldMid', 3),
];

/** Le lingue di fuoco, da sole: si muovono (panel_refuge_motion.css) */
export const FIRE_SHAPES: readonly Shape[] = [
  fill('M172 146L169 136L174 126L176 131L181 116L186 124L190 110L196 122L200 117L203 129L206 126L207 138L203 146Z', 'flameDark'),
  fill('M174 146L172 137L176 130L179 134L183 121L187 129L190.6 116L195 127L199 123L201 133L204 133L203 141L200 146Z', 'flame'),
  fill('M178 146L176 139L180 133L182 137L186 128L189 134L191.4 124L195 134L197.6 130L199 139L197 146Z', 'gold'),
  fill('M183 146L182 141L186 135L188 140L191 132L193.6 141L192 146Z', 'white'),
];
