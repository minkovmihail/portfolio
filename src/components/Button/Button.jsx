import { Link } from 'react-router-dom';
import './Button.scss';

/**
 * Pill-shaped action element.
 *
 * - `variant`: 'solid' | 'outline' | 'ghost'
 * - Renders an <a> when `to`/`href` is given, otherwise a <button>.
 */
export default function Button({
  children,
  variant = 'solid',
  to,
  href,
  type = 'button',
  small = false,
  className = '',
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    small ? 'btn--small' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  let content = children;
  if (to) {
    content = (
      <>
        <span>{children}</span>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M6 3.5 10.5 8 6 12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </>
    );
  }

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...rest}>
      {content}
    </button>
  );
}