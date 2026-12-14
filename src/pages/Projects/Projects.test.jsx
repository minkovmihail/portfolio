import { render, screen } from '@testing-library/react';
import Projects from './Projects.jsx';
import { projects } from '../../content.js';

describe('Projects', () => {
  it('renders a visually hidden page heading', () => {
    render(<Projects />);

    const heading = screen.getByRole('heading', {
      level: 1,
      name: 'Projects',
    });
    expect(heading).toHaveClass('visually-hidden');
  });

  it('renders one card per project with title, year and description', () => {
    const { container } = render(<Projects />);

    const cards = container.querySelectorAll('.project-grid__card');
    expect(cards).toHaveLength(projects.length);

    projects.forEach(({ title, year, description }, i) => {
      expect(cards[i]).toHaveTextContent(title);
      expect(cards[i]).toHaveTextContent(year);
      expect(cards[i]).toHaveTextContent(description);
    });
  });

  it('hides the screenshot placeholder blocks from assistive tech', () => {
    const { container } = render(<Projects />);

    const screenshots = container.querySelectorAll(
      '.project-grid__screenshot'
    );
    expect(screenshots).toHaveLength(projects.length);
    for (const shot of screenshots) {
      expect(shot).toHaveAttribute('aria-hidden', 'true');
    }
  });
});
