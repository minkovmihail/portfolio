import { render, screen } from '@testing-library/react';
import AchievementCard from './AchievementCard.jsx';

describe('AchievementCard', () => {
  it('renders title and description', () => {
    render(
      <AchievementCard
        title="Shipped the design system"
        description="Adopted across four product teams."
      />
    );

    expect(
      screen.getByRole('heading', { level: 3, name: 'Shipped the design system' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Adopted across four product teams.')
    ).toBeInTheDocument();
  });

  it('hides decorative corners, glow and figure from assistive tech', () => {
    const { container } = render(
      <AchievementCard title="T" description="D" />
    );

    const decorative = container.querySelectorAll('[aria-hidden="true"]');
    // 4 corners + glow layer + figure container.
    expect(decorative.length).toBeGreaterThanOrEqual(6);
    expect(container.querySelector('.card-glow')).toBeInTheDocument();
  });

  it('falls back to the default spark figure for unknown keys', () => {
    const { container } = render(
      <AchievementCard title="T" description="D" figure="does-not-exist" />
    );

    // The figure still renders something (the fallback SVG).
    expect(container.querySelector('.achievement-card__figure svg')).toBeInTheDocument();
  });

  it('renders a figure for known keys', () => {
    const { container } = render(
      <AchievementCard title="T" description="D" figure="orbit" />
    );

    expect(container.querySelector('.achievement-card__figure svg')).toBeInTheDocument();
  });
});
