/**
 * Il formato delle figure del gioco.
 *
 * Una figura e' un elenco di tracciati SVG, dal piu' lontano al piu' vicino,
 * con i colori scelti per nome da una tavolozza sola. Resta un dato e non un
 * componente: lo stesso disegno finisce nei widget, nell'icona della barra
 * (che vuole un URL) e nella scheda di prova di scripts/art_sheet.ts.
 */

/** Tavolozza: ogni tinta ha i suoi toni, dal piu' scuro al piu' chiaro */
export const COLORS = {
  void: '#0b0f1a', night: '#17203a',
  steelDark: '#232f52', steelMid: '#3d4d7a', steel: '#8794b8', steelLight: '#c3cbe0',
  ink: '#e8ecf5', white: '#ffffff',
  goldDark: '#8a5a12', goldMid: '#c98c1e', gold: '#ffcc44', goldLight: '#ffe89a',
  bloodDark: '#5a1020', bloodMid: '#8a1c30', blood: '#d1344a', bloodLight: '#f2808c',
  leafDark: '#17532a', leafMid: '#2a8f45', leaf: '#4ad66d', leafLight: '#a8f2b4',
  skyDark: '#1b5a86', skyMid: '#2f8fc4', sky: '#4fc3f7', skyLight: '#b5e8ff',
  flameDark: '#a8441a', flame: '#ff8a3d', flameLight: '#ffc08a',
  manaDark: '#4a2480', manaMid: '#7a42c4', mana: '#b06bff', manaLight: '#dcbcff',
  woodDark: '#3d2417', woodMid: '#6b4226', wood: '#a06a3c', woodLight: '#d4a06a',
  boneDark: '#8c8266', bone: '#d8cfae', boneLight: '#f6f0d8',
} as const;

export type ColorName = keyof typeof COLORS;

export interface Shape {
  /** Il tracciato, nelle coordinate della figura */
  readonly d: string;
  readonly fill?: ColorName;
  readonly stroke?: ColorName;
  /** Spessore del tratto; estremi e angoli sono sempre arrotondati */
  readonly width?: number;
  readonly opacity?: number;
}

export interface Art {
  /** Lato del quadrato su cui e' disegnata */
  readonly size: number;
  readonly shapes: readonly Shape[];
}

/** Lato di tutte le figure: una misura sola, cosi' le proporzioni si parlano */
export const ART_SIZE = 64;

export const art = (shapes: readonly Shape[]): Art => ({ size: ART_SIZE, shapes });

/** La variabile CSS con cui un tema puo' ridipingere un colore */
export const colorVar = (name: ColorName): string =>
  `--art-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

/** La figura come testo SVG, con i colori scritti per esteso */
export function artSvg(figure: Art, paint: (name: ColorName) => string = (n) => COLORS[n]): string {
  const paths = figure.shapes.map((s) => {
    const fill = s.fill ? paint(s.fill) : 'none';
    const stroke = s.stroke
      ? ` stroke="${paint(s.stroke)}" stroke-width="${s.width ?? 2}" stroke-linecap="round" stroke-linejoin="round"`
      : '';
    const opacity = s.opacity === undefined ? '' : ` opacity="${s.opacity}"`;
    return `<path d="${s.d}" fill="${fill}"${stroke}${opacity}/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${figure.size} ${figure.size}">${paths.join('')}</svg>`;
}

/** La figura come `data:` URL, per il CSS iniettato nell'applicazione */
export const artDataUrl = (figure: Art): string =>
  `data:image/svg+xml,${encodeURIComponent(artSvg(figure))}`;
