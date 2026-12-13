import { useRef } from 'react';
import CardBorderEffect from '../CardBorderEffect/CardBorderEffect.jsx';
import { figures } from './figures.jsx';
import './AchievementCard.scss';

/**
 * Dark gradient card with a grid pattern, glowing corner dot, a placeholder
 * figure and a pointer-following rainbow glow border.
 *
 * - `figure`: key of a placeholder SVG from ./figures
 */
export default function AchievementCard({ title, description, figure = 'spark' }) {
  const cardRef = useRef(null);
  const Figure = figures[figure] ?? figures.spark;

  return (
    <article ref={cardRef} className="achievement-card">
      <CardBorderEffect cardRef={cardRef} />
      <div className="achievement-card__figure" aria-hidden="true">
        <Figure />
      </div>
      <h3 className="achievement-card__title">{title}</h3>
      <p className="achievement-card__text">{description}</p>
    </article>
  );
}
