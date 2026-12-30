/**
 * Minuteria ripetuta dei boss di stagione: sonagli, lucine, acini, foglie.
 *
 * Un solo tracciato raccoglie tutti i pezzi uguali, cosi' la figura resta
 * leggera anche con decine di particolari.
 */

type Point = readonly [x: number, y: number];

const short = (n: number): number => Math.round(n * 10) / 10;
const path = (points: readonly Point[]): string =>
  `M${points.map(([x, y]) => `${short(x)} ${short(y)}`).join('L')}Z`;

/** Dischetti a otto lati, spigolosi come il resto; relativi perche' pesano la meta' */
export function discs(r: number, ...centres: readonly Point[]): string {
  const flat = short(r * 0.84);
  const cut = short(r * 0.58);
  const ring = `h${flat}l${cut} ${cut}v${flat}l-${cut} ${cut}h-${flat}l-${cut} -${cut}v-${flat}z`;
  return centres.map(([x, y]) => `M${short(x - flat / 2)} ${short(y - flat / 2 - cut)}${ring}`).join('');
}

/** Losanghe tutte uguali: stoffa di Arlecchino, gemme, borchie */
export const lozenges = (w: number, h: number, ...centres: readonly Point[]): string =>
  centres.map(([x, y]) => path([[x, y - h], [x + w, y], [x, y + h], [x - w, y]])).join('');

/** Foglie a punta: base, lunghezza e direzione in gradi (0 = destra, 90 = giu') */
export const leaves = (
  size: number,
  ...stems: readonly (readonly [x: number, y: number, angle: number])[]
): string =>
  stems
    .map(([x, y, angle]) => {
      const a = (angle * Math.PI) / 180;
      const at = (along: number, side: number): Point => [
        x + size * (along * Math.cos(a) - side * Math.sin(a)),
        y + size * (along * Math.sin(a) + side * Math.cos(a)),
      ];
      return path([at(0, 0), at(0.3, -0.36), at(0.6, -0.26), at(1, 0), at(0.6, 0.26), at(0.3, 0.36)]);
    })
    .join('');
