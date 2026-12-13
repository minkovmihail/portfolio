import useCarousel from '../../hooks/useCarousel.js';
import AchievementCard from '../AchievementCard/AchievementCard.jsx';
import './Carousel.scss';

const MAX_VISIBLE_DEPTH = 3;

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
    getDepth,
    dragX,
    onKeyDown,
    onPointerDown,
    onPointerMove,
  } = useCarousel(items.length);

  const isDragging = dragX !== 0;

  return (
    <div
      className="deck"
      role="region"
      aria-roledescription="carousel"
      aria-label="Key achievements"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <ol
        className={`deck__stage${isDragging ? ' deck__stage--dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
      >
        {items.map((item, index) => {
          const depth = getDepth(index);
          const depthAttr =
            Math.abs(depth) > MAX_VISIBLE_DEPTH
              ? { 'data-deep': '' }
              : { 'data-depth': depth };

          return (
            <li
              key={item.title}
              className={`deck__card${depth === 0 ? ' deck__card--active' : ''}`}
              aria-current={depth === 0 ? 'true' : undefined}
              style={
                isDragging && depth === 0
                  ? { transform: `translateX(${dragX}px)`, transition: 'none' }
                  : undefined
              }
              {...depthAttr}
            >
              <AchievementCard {...item} />
            </li>
          );
        })}
      </ol>

      <div className="deck__dots">
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`deck__dot${index === active ? ' deck__dot--active' : ''}`}
            aria-label={`Show achievement ${index + 1}: ${item.title}`}
            aria-pressed={index === active}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}