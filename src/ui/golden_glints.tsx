import { ArtSprite } from './art/art_sprite';
import { SPARK_ART } from './art/props';

/**
 * Le scintille di un mostro d'oro. Il contenitore dev'essere `position: relative`.
 *
 * Sono sempre accese e respirano appena: un luccichio che compare e scompare
 * si legge come uno sfarfallio.
 */
export function GoldenGlints() {
  return (
    <span className="rq-glints" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className="rq-glint">
          <ArtSprite art={SPARK_ART} size={16} />
        </span>
      ))}
    </span>
  );
}
