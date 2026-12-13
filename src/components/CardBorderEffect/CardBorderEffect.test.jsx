import { render } from '@testing-library/react';
import { useRef } from 'react';
import CardBorderEffect from './CardBorderEffect.jsx';
import { glowBlobs } from '../../styles/colors.js';

function Host() {
  const cardRef = useRef(null);
  return (
    <div ref={cardRef}>
      <CardBorderEffect cardRef={cardRef} />
    </div>
  );
}

describe('CardBorderEffect', () => {
  it('renders a glow layer with one blob per color', () => {
    render(<Host />);

    const blobs = document.querySelectorAll('.card-glow__blob');
    expect(blobs).toHaveLength(glowBlobs.length);
  });

  it('is hidden from assistive tech', () => {
    render(<Host />);

    expect(document.querySelector('.card-glow')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('applies a conic mask and pointer angle', () => {
    render(<Host />);

    const glow = document.querySelector('.card-glow');
    expect(glow.style.maskImage).toContain('conic-gradient');
    expect(glow.style.getPropertyValue('--pointer-distance')).toBeTruthy();
  });
});
