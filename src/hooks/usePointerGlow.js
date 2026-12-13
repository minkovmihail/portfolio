import { useEffect, useRef, useState } from 'react';

/**
 * Tracks the pointer relative to `anchorRef` and exposes:
 *
 * - `ref`: attach to the glow layer itself
 * - `pointerStyle`: CSS custom properties describing pointer angle (deg,
 *   0 = up) and normalized distance (0..1)
 *
 * `anchorRef` is the element whose bounds are measured (usually the card);
 * defaults to the glow element itself.
 */
export default function usePointerGlow(anchorRef) {
  const ref = useRef(null);
  const [pointerStyle, setPointerStyle] = useState({});

  useEffect(() => {
    const node = anchorRef?.current ?? ref.current;
    if (!node) return undefined;

    let frame = 0;

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const { left, top, width, height } = node.getBoundingClientRect();
      const x = event.clientX - left - width / 2;
      const y = event.clientY - top - height / 2;
      const angle = (Math.atan2(x, -y) * 180) / Math.PI; // 0deg = up
      const distance = Math.hypot(x, y);
      const maxDistance = Math.hypot(width, height) / 2;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPointerStyle({
          '--pointer-angle': `${angle + 180}deg`,
          '--pointer-distance': Math.min(distance / maxDistance, 1),
        });
      });
    };

    const onPointerLeave = () => {
      cancelAnimationFrame(frame);
      setPointerStyle({});
    };

    node.addEventListener('pointermove', onPointerMove);
    node.addEventListener('pointerleave', onPointerLeave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', onPointerMove);
      node.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [anchorRef]);

  return { ref, pointerStyle };
}
