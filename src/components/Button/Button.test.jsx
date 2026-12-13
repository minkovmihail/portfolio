import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Button from './Button.jsx';

function renderButton(props) {
  return render(
    <MemoryRouter>
      <Button {...props} />
    </MemoryRouter>
  );
}

describe('Button', () => {
  it('renders a <button> by default with type=button', () => {
    renderButton({ children: 'Click me' });

    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('applies variant and small classes', () => {
    renderButton({ children: 'Go', variant: 'outline', small: true });

    const button = screen.getByRole('button', { name: 'Go' });
    expect(button).toHaveClass('btn', 'btn--outline', 'btn--small');
  });

  it('defaults to the solid variant', () => {
    renderButton({ children: 'Go' });

    expect(screen.getByRole('button')).toHaveClass('btn--solid');
  });

  it('renders an anchor with href when given one', () => {
    renderButton({ children: 'Email me', href: 'mailto:hi@example.com' });

    const link = screen.getByRole('link', { name: /Email me/ });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', 'mailto:hi@example.com');
    expect(link).toHaveClass('btn');
  });

  it('renders a router link with an arrow icon when given to', () => {
    const { container } = renderButton({ children: 'About me', to: '/about' });

    const link = screen.getByRole('link', { name: /About me/ });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveClass('btn');
    // The chevron icon is rendered alongside the label.
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('spreads extra props onto the element', async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    renderButton({ children: 'Go', onClick });

    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
