import { useCallback, useEffect, useRef, useState } from 'react';

const SWIPE_THRESHOLD = 48; // px of horizontal travel to count as a swipe

/**
 * Deck-style carousel state: the active card index, next/prev actions,
 * drag/swipe handling and arrow-key navigation.
 *
 * `getDepth(index)` returns how far a card sits from the active one,
 * accounting for wrap-around.
 */
export default function useCarousel(count, { loop = true } = {}) {
  const [active, setActive] = useState(0);
  const dragState = useRef({ startX: 0, deltaX: 0, dragging: false });
  const [dragX, setDragX] = useState(0);

  const goTo = useCallback(
    (index) => setActive(((index % count) + count) % count),
    [count]
  );
  const next = useCallback(() => setActive((a) => (a + 1) % count), [count]);
  const prev = useCallback(
    () => setActive((a) => (a - 1 + count) % count),
    [count]
  );

  const getDepth = useCallback(
    (index) => {
      let depth = index - active;
      if (loop) {
        if (depth > count / 2) depth -= count;
        if (depth < -count / 2) depth += count;
      }
      return depth;
    },
    [active, count, loop]
  );

  // Arrow-key navigation when the deck region has focus.
  const onKeyDown = useCallback(
    (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        next();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prev();
      }
    },
    [next, prev]
  );

  // Pointer drag / touch swipe.
  const onPointerDown = useCallback((event) => {
    dragState.current = {
      startX: event.clientX,
      deltaX: 0,
      dragging: true,
    };
  }, []);

  const onPointerMove = useCallback((event) => {
    if (!dragState.current.dragging) return;
    const deltaX = event.clientX - dragState.current.startX;
    dragState.current.deltaX = deltaX;
    setDragX(deltaX);
  }, []);

  const endDrag = useCallback(() => {
    if (!dragState.current.dragging) return;
    const { deltaX } = dragState.current;
    dragState.current = { ...dragState.current, dragging: false };
    setDragX(0);
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      if (deltaX < 0) next();
      else prev();
    }
  }, [next, prev]);

  useEffect(() => {
    const onUp = () => endDrag();
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [endDrag]);

  return {
    active,
    goTo,
    next,
    prev,
    getDepth,
    dragX,
    onKeyDown,
    onPointerDown,
    onPointerMove,
  };
}
