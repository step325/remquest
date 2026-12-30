/** Un arredo in una casella piccola. */

import type { Spot } from '../lib/goods/index';
import type { Art } from './art/art';
import { ArtSprite } from './art/art_sprite';

/**
 * I tappeti sono disegnati di scorcio in fondo alla tela: interi, in casella
 * diventano una striscia. Si tiene solo la loro fascia e la si raddrizza un
 * po', come guardandoli da piu' in alto.
 */
export function DecorThumb({ art, spot, size }: { art: Art; spot?: Spot; size: number }) {
  if (spot !== 'rug') return <ArtSprite art={art} size={size} />;
  return (
    <svg
      viewBox="0 38 64 26"
      width={size}
      height={size * 0.62}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <ArtSprite art={art} size={64} />
    </svg>
  );
}
