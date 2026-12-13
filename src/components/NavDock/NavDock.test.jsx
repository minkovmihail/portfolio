import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import NavDock, { navItems } from './NavDock.jsx';

function renderNav() {
  return render(
    <MemoryRouter>
      <NavDock />
    </MemoryRouter>
  );
}

describe('NavDock', () => {
  it('renders a labelled navigation landmark', () => {
    renderNav();

    expect(
      screen.getByRole('navigation', { name: 'Primary' })
    ).toBeInTheDocument();
  });

  it('renders one link per nav item', () => {
    renderNav();

    for (const { label } of navItems) {
      expect(
        screen.getByRole('link', { name: label })
      ).toBeInTheDocument();
    }
    expect(screen.getAllByRole('link')).toHaveLength(navItems.length);
  });

  it('links to the expected routes', () => {
    const { container } = renderNav();

    const hrefs = [...container.querySelectorAll('a')].map((a) =>
      a.getAttribute('href')
    );
    expect(hrefs).toEqual(['/', '/about', '/projects', '/blog']);
  });

  it('marks the active link', async () => {
    const user = userEvent.setup();
    renderNav();

    await user.click(screen.getByRole('link', { name: 'About' }));

    const active = screen
      .getAllByRole('link')
      .find((a) => a.className.includes('active'));
    expect(active).toHaveAttribute('href', '/about');
  });

  it('hides the icons from assistive tech', () => {
    const { container } = renderNav();

    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(navItems.length);
    for (const svg of svgs) {
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    }
  });
});
