import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import About from './About.jsx';
import { recommendations, experience, faqs } from '../../content.js';

describe('About', () => {
  it('renders the page heading and portrait placeholder', () => {
    render(<About />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'About me' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Portrait placeholder' })
    ).toBeInTheDocument();
  });

  it('renders all recommendations with names and roles', () => {
    render(<About />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Recommendations' })
    ).toBeInTheDocument();
    const figures = document.querySelectorAll('figure');
    expect(figures).toHaveLength(recommendations.length);
    recommendations.forEach(({ quote, name, role }, i) => {
      expect(figures[i]).toHaveTextContent(quote);
      expect(figures[i]).toHaveTextContent(name);
      expect(figures[i]).toHaveTextContent(role);
    });
  });

  it('renders the experience timeline with periods and stack lines', () => {
    render(<About />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Experience' })
    ).toBeInTheDocument();
    const items = document.querySelectorAll('.timeline__item');
    expect(items).toHaveLength(experience.length);
    experience.forEach(({ period, role, org, stack }, i) => {
      expect(items[i]).toHaveTextContent(period);
      expect(items[i]).toHaveTextContent(role);
      expect(items[i]).toHaveTextContent(org);
      expect(items[i]).toHaveTextContent(stack);
    });
  });

  it('renders the FAQ section with toggleable items', async () => {
    const user = userEvent.setup();
    render(<About />);

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Frequently asked questions',
      })
    ).toBeInTheDocument();

    for (const { question, answer } of faqs) {
      const summary = screen.getByText(question);
      expect(summary.closest('details')).not.toHaveAttribute('open');
      expect(screen.getByText(answer)).toBeInTheDocument();
    }

    const first = screen.getByText(faqs[0].question);
    await user.click(first);
    expect(first.closest('details')).toHaveAttribute('open');
  });
});
