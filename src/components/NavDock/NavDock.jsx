import { NavLink } from 'react-router-dom';
import './NavDock.scss';

const icons = {
  home: (
    <path d="M3 9.5 10.5 3 18 9.5M5.5 8v10.5h10V8" />
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.75" />
      <path d="M4.5 20c1.4-3.6 4.1-5.25 7.5-5.25S18.1 16.4 19.5 20" />
    </>
  ),
  folder: (
    <path d="M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18Z" />
  ),
  pencil: (
    <path d="m4 20 .8-3.2L15.6 6a1.7 1.7 0 0 1 2.4 0l.4.4a1.7 1.7 0 0 1 0 2.4L7.6 19.6ZM13.8 7.8l2.4 2.4" />
  ),
};

export const navItems = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'user' },
  { to: '/projects', label: 'Projects', icon: 'folder' },
  { to: '/blog', label: 'Blog', icon: 'pencil' },
];

/**
 * Fixed glass navigation dock: vertical on the left edge, moving to a
 * horizontal bottom-center bar on small screens.
 */
export default function NavDock() {
  return (
    <nav className="nav-dock" aria-label="Primary">
      <ul className="nav-dock__list">
        {navItems.map(({ to, label, icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className="nav-dock__link"
              aria-label={label}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icons[icon]}
              </svg>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
