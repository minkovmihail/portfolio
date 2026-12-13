import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Starfield from './Starfield.jsx';

describe('Starfield', () => {
  it('is hidden from assistive tech', () => {
    const { container } = render(<Starfield />);

    expect(container.querySelector('.stars')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('renders a randomized set of stars', () => {
    const { container } = render(<Starfield />);

    const stars = container.querySelectorAll('.stars__star');
    expect(stars.length).toBeGreaterThan(0);
    // Each star gets a random size and color.
    for (const star of stars) {
      expect(star.style.width).toMatch(/px$/);
      expect(star.style.background).toBeTruthy();
    }
  });

  it('duplicates each star for a seamless loop', () => {
    const { container } = render(<Starfield />);

    const stars = [...container.querySelectorAll('.stars__star')];
    const tops = stars.map((s) => parseFloat(s.style.top));
    // The track is 200vh; every star in the first 100vh band has a twin
    // exactly 100vh below it.
    const firstBand = tops.filter((t) => t < 100);
    expect(firstBand.length).toBe(stars.length / 2);
    for (const top of firstBand) {
      expect(tops).toContain(top + 100);
    }
  });

  it('assigns each star a distinct twinkle cycle', () => {
    const { container } = render(<Starfield />);

    const durations = [
      ...new Set(
        [...container.querySelectorAll('.stars__star')].map(
          (s) => s.style.getPropertyValue('--twinkle-duration') || s.style.animationDuration
        )
      ),
    ];
    // With ~110 stars, random durations should produce variety.
    expect(durations.length).toBeGreaterThan(1);
  });
});
