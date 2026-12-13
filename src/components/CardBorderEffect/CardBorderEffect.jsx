import usePointerGlow from '../../hooks/usePointerGlow.js';
import { glowBlobs } from '../../styles/colors.js';
import './CardBorderEffect.scss';

const BLOB_POSITIONS = [
  [10, 15],
  [45, 5],
  [80, 20],
  [25, 80],
  [65, 85],
  [5, 55],
  [90, 60],
];

/**
 * Decorative layer that renders a rainbow glow following the pointer,
 * revealed through an angled conic mask. Render as the first child of a
 * relatively-positioned card; the hook ref must be attached by the parent
 * (or via `wrapperRef`) so the angle is measured against the card.
 */
export default function CardBorderEffect({ cardRef }) {
  const { ref, pointerStyle } = usePointerGlow(cardRef);
  const angle = parseFloat(pointerStyle['--pointer-angle']) || 180;
  const distance = pointerStyle['--pointer-distance'] ?? 1;

  const mask = `conic-gradient(from ${
    angle
  }deg, transparent 0deg, black 55deg, black 125deg, transparent 180deg, transparent 360deg)`;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="card-glow"
      style={{
        '--pointer-distance': distance,
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    >
      {glowBlobs.map((color, i) => (
        <span
          key={color}
          className="card-glow__blob"
          style={{
            background: `radial-gradient(circle at center, ${color}, transparent 65%)`,
            left: `${BLOB_POSITIONS[i][0]}%`,
            top: `${BLOB_POSITIONS[i][1]}%`,
          }}
        />
      ))}
    </div>
  );
}
