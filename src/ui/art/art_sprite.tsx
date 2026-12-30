import { type Art, COLORS, type ColorName, colorVar } from './art';

/**
 * Disegna una figura.
 *
 * Il colore passa da una variabile CSS con il valore vero come riserva: un tema
 * ridipinge le figure dichiarando le variabili, senza che qui si sappia niente.
 */
export function ArtSprite({
  art,
  size = 48,
  className,
  tint,
}: {
  art: Art;
  /** Lato a schermo, in pixel */
  size?: number;
  className?: string;
  /** Colore unico al posto di quelli della figura: il lampo del colpo, le sagome */
  tint?: string;
}) {
  const paint = (name: ColorName) => tint ?? `var(${colorVar(name)}, ${COLORS[name]})`;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${art.size} ${art.size}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      {art.shapes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          opacity={s.opacity}
          strokeWidth={s.stroke ? (s.width ?? 2) : undefined}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            fill: s.fill ? paint(s.fill) : 'none',
            stroke: s.stroke ? paint(s.stroke) : 'none',
          }}
        />
      ))}
    </svg>
  );
}
