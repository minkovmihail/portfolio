import useCarousel from '../../hooks/useCarousel.js';
import AchievementCard from '../AchievementCard/AchievementCard.jsx';
import './Carousel.scss';

const MAX_VISIBLE_DEPTH = 3;

const ArrowIcon = ({ direction }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d={direction === 'left' ? 'M10 3 5.5 8 10 13' : 'M6 3l4.5 5L6 13'}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Stacked "deck" carousel: the active card faces front while the rest are
 * offset behind it. Supports swipe/drag, arrow keys and dot indicators.
 *
 * - `items`: array of `{ title, description, figure }`
 */
export default function Carousel({ items }) {
  const {
    active,
    goTo,
    next,
    prev,
    getDepth,
    dragX,
    onKeyDown,
    onPointerDown,
    onPointerMove,
  } = useCarousel(items.length);

  return (
    <div
      className="deck"
      role="group"
      aria-roledescription="carousel"
      aria-label="Achievements"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        className="deck__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
      >
        {items.map((item, index) => {
          const depth = getDepth(index);
          const isDragging = dragX !== 0;
          const depthAttr =
            Math.abs(depth) > MAX_VISIBLE_DEPTH
              ? { 'data-deep': '' }
              : { 'data-depth': depth };

          return (
            <div
              key={item.title}
              className="deck__card"
              aria-hidden={depth !== 0}
              style={
                isDragging && depth === 0
                  ? { transform: `translateX(${dragX}px)`, transition: 'none' }
                  : undefined
              }
              {...depthAttr}
            >
              <AchievementCard {...item} />
            </div>
          );
        })}
      </div>

      <div className="deck__controls">
        <button
          type="button"
          className="deck__arrow"
          onClick={prev}
          aria-label="Previous card"
        >
          <ArrowIcon direction="left" />
        </button>

        <ul className="deck__dots">
          {items.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                className="deck__dot"
                aria-label={`Go to card ${index + 1}: ${item.title}`}
                aria-pressed={index === active}
                onClick={() => goTo(index)}
              />
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="deck__arrow"
          onClick={next}
          aria-label="Next card"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
