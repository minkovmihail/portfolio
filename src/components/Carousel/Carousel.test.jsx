import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fireEvent } from '@testing-library/react';
import Carousel from './Carousel.jsx';

const items = [
  { title: 'Alpha', description: 'First card', figure: 'spark' },
  { title: 'Beta', description: 'Second card', figure: 'orbit' },
  { title: 'Gamma', description: 'Third card', figure: 'layers' },
  { title: 'Delta', description: 'Fourth card', figure: 'wave' },
];

function renderCarousel() {
  return render(<Carousel items={items} />);
}

// jsdom's PointerEvent lacks clientX; build real MouseEvent objects and
// attach the coordinates so the hook's handlers read them.
function pointerEvent(type, { clientX }) {
  const event = new window.MouseEvent(type, {
    bubbles: true,
    cancelable: true,
  });
  Object.defineProperty(event, 'clientX', { value: clientX });
  return event;
}

function activeCard() {
  return document.querySelector('.deck__card--active');
}

describe('Carousel', () => {
  it('renders as an accessible carousel region', () => {
    renderCarousel();

    expect(
      screen.getByRole('region', { name: 'Key achievements' })
    ).toBeInTheDocument();
    expect(screen.getByRole('region')).toHaveAttribute(
      'aria-roledescription',
      'carousel'
    );
  });

  it('renders one card per item', () => {
    renderCarousel();

    for (const { title } of items) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
  });

  it('marks only the first card as current initially', () => {
    renderCarousel();

    const currents = screen
      .getAllByRole('listitem')
      .filter((li) => li.getAttribute('aria-current') === 'true');
    expect(currents).toHaveLength(1);
    expect(currents[0]).toHaveTextContent('Alpha');
  });

  it('activates a card when its dot is clicked', async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(
      screen.getByRole('button', { name: 'Show achievement 3: Gamma' })
    );

    expect(activeCard()).toHaveTextContent('Gamma');
    expect(
      screen.getByRole('button', { name: 'Show achievement 3: Gamma' })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('navigates with the arrow keys', async () => {
    const user = userEvent.setup();
    renderCarousel();

    const region = screen.getByRole('region', { name: 'Key achievements' });
    region.focus();

    await user.keyboard('{ArrowRight}');
    expect(activeCard()).toHaveTextContent('Beta');

    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    // Beta -> Alpha -> Delta (wrap-around).
    expect(activeCard()).toHaveTextContent('Delta');
  });

  it('advances on a left swipe past the threshold', () => {
    renderCarousel();

    const stage = document.querySelector('.deck__stage');
    // Swipe left: negative deltaX.
    fireEvent(stage, pointerEvent('pointerdown', { clientX: 200 }));
    fireEvent(stage, pointerEvent('pointermove', { clientX: 100 }));
    fireEvent.pointerUp(window);

    expect(activeCard()).toHaveTextContent('Beta');
  });

  it('ignores short drags below the swipe threshold', () => {
    renderCarousel();

    const stage = document.querySelector('.deck__stage');
    fireEvent(stage, pointerEvent('pointerdown', { clientX: 200 }));
    fireEvent(stage, pointerEvent('pointermove', { clientX: 180 })); // only 20px
    fireEvent.pointerUp(window);

    expect(activeCard()).toHaveTextContent('Alpha');
  });

  it('translates the active card while dragging', () => {
    renderCarousel();

    const stage = document.querySelector('.deck__stage');
    fireEvent(stage, pointerEvent('pointerdown', { clientX: 200 }));
    fireEvent(stage, pointerEvent('pointermove', { clientX: 140 }));

    expect(stage).toHaveClass('deck__stage--dragging');
    expect(activeCard()).toHaveStyle({ transform: 'translateX(-60px)' });
  });
});
