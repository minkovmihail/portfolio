import { render, screen } from '@testing-library/react';
import Home from './Home.jsx';

describe('Home', () => {
  it('renders the hero with the achievements carousel inside', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Frontend Engineer' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: 'Key achievements' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Achievements (swipe to view)')
    ).toBeInTheDocument();
  });

  it('renders carousel dots for the achievements', () => {
    render(<Home />);

    const dots = screen.getAllByRole('button', { name: /Show achievement/ });
    expect(dots.length).toBeGreaterThan(1);
  });
});
