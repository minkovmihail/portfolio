import { render, screen } from '@testing-library/react';
import Hero from './Hero.jsx';

describe('Hero', () => {
  it('renders the title and intro', () => {
    render(<Hero />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Frontend Engineer' })
    ).toBeInTheDocument();
    expect(screen.getByText(/Your Name/)).toBeInTheDocument();
  });

  it('shows the availability status', () => {
    render(<Hero />);

    expect(
      screen.getByText('Available for new opportunities')
    ).toBeInTheDocument();
  });

  it('renders contact CTAs that open in a new tab', () => {
    render(<Hero />);

    const linkedin = screen.getByRole('link', { name: /Connect/ });
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/');
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');

    const message = screen.getByRole('link', { name: /Send a message/ });
    expect(message).toHaveAttribute('target', '_blank');
    expect(message).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('hides the atmosphere from assistive tech', () => {
    const { container } = render(<Hero />);

    expect(
      container.querySelector('.hero__atmosphere')
    ).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders children after the main content', () => {
    render(
      <Hero>
        <div data-testid="slot" />
      </Hero>
    );

    expect(screen.getByTestId('slot')).toBeInTheDocument();
  });
});
