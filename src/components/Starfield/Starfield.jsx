import { useMemo } from 'react';
import './Starfield.scss';

const STAR_COLORS = ['#a9c9ff', '#5d82bd', '#d3e3ff', '#ffffff'];
const STAR_COUNT = 110;

/**
 * Randomized star field that drifts slowly downward. Rendered once at the
 * app level as a fixed, full-viewport background behind every page.
 *
 * Stars are generated once with random positions/sizes/colors. The track is
 * 200vh tall and each star is duplicated 100vh lower, so translating the
 * track down by exactly 100vh loops seamlessly — stars appear to fall
 * endlessly without any visible reset.
 */
export default function Starfield() {
  const stars = useMemo(() => {
    const generated = Array.from({ length: STAR_COUNT }, (_, id) => ({
      id,
      left: Math.random() * 100,
      top: Math.random() * 100, // vh, within the first viewport-height band
      size: 0.8 + Math.random() * 1.5, // px
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      opacity: 0.25 + Math.random() * 0.65,
      twinkleDuration: 2.5 + Math.random() * 4.5, // s
      twinkleDelay: -Math.random() * 7, // s, negative = starts mid-cycle
    }));
    // Duplicate each star one viewport lower for the seamless loop.
    // Keys stay unique: twins get an offset in a separate range.
    const offset = generated.length;
    return [
      ...generated,
      ...generated.map((star, i) => ({
        ...star,
        id: offset + i,
        top: star.top + 100,
      })),
    ];
  }, []);

  return (
    <div className="stars" aria-hidden="true">
      <div className="stars__track">
        {stars.map(({ id, left, top, size, color, opacity, twinkleDuration, twinkleDelay }) => (
          <span
            key={id}
            className="stars__star"
            style={{
              left: `${left}%`,
              top: `${top}vh`,
              width: `${size}px`,
              height: `${size}px`,
              background: color,
              color, // drives the glow via currentcolor in box-shadow
              '--star-opacity': opacity,
              '--twinkle-duration': `${twinkleDuration}s`,
              '--twinkle-delay': `${twinkleDelay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
